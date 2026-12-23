import { fetchNearbyAmedasObservations } from "./amedas.ts";
import { buildResortForecast } from "./model.ts";
import { fetchAllModelsForResorts } from "./openMeteo.ts";
import { RESORTS, getResortById } from "./resorts.ts";
import type {
  AllResortsPayload,
  OpenMeteoModelResponse,
  ResortForecast,
} from "./types.ts";

const PAYLOAD_CACHE_KEY = "snow:all-resorts:v3";
const RAW_MODELS_CACHE_KEY = "snow:raw-models:v3";

const FRESH_TTL_MS = 45 * 60 * 1000; // 45 minutes
const KV_EXPIRATION_SECONDS = 6 * 60 * 60; // Keep stale fallback for 6 hours

interface CachedPayloadEnvelope {
  cachedAt: number;
  payload: AllResortsPayload;
}

interface CachedRawModelsEnvelope {
  cachedAt: number;
  modelsByResort: Record<string, OpenMeteoModelResponse[]>;
}

/**
 * Refreshes all resort forecasts + nearby AMeDAS observations from upstream APIs
 * and stores both the computed payload and raw model responses in Workers KV.
 */
export async function refreshAllForecasts(
  kv: KVNamespace | undefined,
  now: Date = new Date()
): Promise<AllResortsPayload> {
  const [modelsMap, observations] = await Promise.all([
    fetchAllModelsForResorts(RESORTS),
    fetchNearbyAmedasObservations(),
  ]);

  const resorts: ResortForecast[] = [];
  const rawModelsRecord: Record<string, OpenMeteoModelResponse[]> = {};

  for (const resort of RESORTS) {
    const models = modelsMap.get(resort.id) ?? [];
    if (models.length === 0) continue;
    rawModelsRecord[resort.id] = models;
    resorts.push(buildResortForecast(resort, models, { now }));
  }

  const payload: AllResortsPayload = {
    generatedAt: now.toISOString(),
    stale: false,
    timezone: "Asia/Tokyo",
    source: {
      weather: "Open-Meteo (JMA MSM 5 km + ECMWF IFS + NOAA GFS)",
      observations: "Japan Meteorological Agency (JMA AMeDAS)",
      methodology:
        "Snow-Forecast-inspired lapse-rate downscaling, wet-bulb rain/snow line, and dual SLR (Madapow curve + 8:1 baseline)",
    },
    observations,
    resorts,
  };

  if (kv) {
    const cachedAt = now.getTime();
    await Promise.all([
      kv.put(
        PAYLOAD_CACHE_KEY,
        JSON.stringify({ cachedAt, payload } satisfies CachedPayloadEnvelope),
        { expirationTtl: KV_EXPIRATION_SECONDS }
      ),
      kv.put(
        RAW_MODELS_CACHE_KEY,
        JSON.stringify({
          cachedAt,
          modelsByResort: rawModelsRecord,
        } satisfies CachedRawModelsEnvelope),
        { expirationTtl: KV_EXPIRATION_SECONDS }
      ),
    ]);
  }

  console.log(
    JSON.stringify({
      message: "refreshed snow forecasts",
      resortCount: resorts.length,
      observationCount: observations.length,
      generatedAt: payload.generatedAt,
    })
  );

  return payload;
}

/**
 * Returns the cached all-resorts payload using stale-while-revalidate semantics.
 */
export async function getAllForecasts(
  kv: KVNamespace | undefined,
  ctx: ExecutionContext,
  options?: { forceRefresh?: boolean }
): Promise<AllResortsPayload> {
  if (!options?.forceRefresh && kv) {
    const cached = await kv.get<CachedPayloadEnvelope>(PAYLOAD_CACHE_KEY, "json");
    if (cached?.payload) {
      const ageMs = Date.now() - cached.cachedAt;
      if (ageMs < FRESH_TTL_MS) {
        return { ...cached.payload, stale: false };
      }

      // Stale-while-revalidate: serve immediately and refresh in background
      ctx.waitUntil(
        refreshAllForecasts(kv).catch((err) => {
          console.error(
            JSON.stringify({
              message: "background refresh failed",
              error: err instanceof Error ? err.message : String(err),
            })
          );
        })
      );
      return { ...cached.payload, stale: true };
    }
  }

  return refreshAllForecasts(kv);
}

/**
 * Returns a single resort's forecast, optionally downscaled to an extra custom elevation (meters).
 */
export async function getSingleResortForecast(
  resortId: string,
  kv: KVNamespace | undefined,
  ctx: ExecutionContext,
  options?: { customElevationM?: number; forceRefresh?: boolean }
): Promise<{
  forecast: ResortForecast;
  stale: boolean;
  observations: AllResortsPayload["observations"];
} | null> {
  const resort = getResortById(resortId);
  if (!resort) return null;

  const all = await getAllForecasts(kv, ctx, {
    forceRefresh: options?.forceRefresh,
  });

  const existing = all.resorts.find((r) => r.resort.id === resort.id);
  if (!existing) return null;

  // If no custom elevation requested, return the cached resort directly
  if (
    options?.customElevationM === undefined ||
    !Number.isFinite(options.customElevationM)
  ) {
    return {
      forecast: existing,
      stale: all.stale,
      observations: all.observations,
    };
  }

  // Re-compute with custom elevation using cached raw models when available
  let models: OpenMeteoModelResponse[] | undefined;
  if (kv && !options.forceRefresh) {
    const rawCached = await kv.get<CachedRawModelsEnvelope>(
      RAW_MODELS_CACHE_KEY,
      "json"
    );
    models = rawCached?.modelsByResort?.[resort.id];
  }

  if (!models || models.length === 0) {
    const fetched = await fetchAllModelsForResorts([resort]);
    models = fetched.get(resort.id) ?? [];
  }

  if (models.length === 0) {
    return {
      forecast: existing,
      stale: all.stale,
      observations: all.observations,
    };
  }

  const customForecast = buildResortForecast(resort, models, {
    customElevationM: options.customElevationM,
  });

  return {
    forecast: customForecast,
    stale: all.stale,
    observations: all.observations,
  };
}
