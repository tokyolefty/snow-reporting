import { fetchNearbyAmedasObservations } from "./amedas.ts";
import { buildResortForecast } from "./model.ts";
import { fetchAllModelsForResorts } from "./openMeteo.ts";
import {
  getCachedResortStatuses,
  refreshResortStatuses,
} from "./resortStatus.ts";
import { RESORTS, getResortById } from "./resorts.ts";
import type {
  AllResortsPayload,
  DashboardPayload,
  OpenMeteoModelResponse,
  ResortForecast,
  ResortSummary,
} from "./types.ts";

const PAYLOAD_CACHE_KEY = "snow:all-resorts:v5";
const RAW_MODELS_CACHE_KEY = "snow:raw-models:v5";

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

export function toResortSummary(rf: ResortForecast): ResortSummary {
  return {
    resort: rf.resort,
    generatedAt: rf.generatedAt,
    powderAlert: rf.powderAlert,
    modelComparison: rf.modelComparison,
    bands: {
      top: {
        elevationM: rf.bands.top.elevationM,
        current: rf.bands.top.current,
        totals: rf.bands.top.totals,
      },
      mid: {
        elevationM: rf.bands.mid.elevationM,
        current: rf.bands.mid.current,
        totals: rf.bands.mid.totals,
      },
      base: {
        elevationM: rf.bands.base.elevationM,
        current: rf.bands.base.current,
        totals: rf.bands.base.totals,
      },
    },
  };
}

/**
 * Refreshes all resort forecasts + nearby AMeDAS observations + Madarao/Tangram live statuses
 * and stores compact data in Workers KV.
 */
export async function refreshAllForecasts(
  kv: KVNamespace | undefined,
  ai?: Ai,
  now: Date = new Date()
): Promise<AllResortsPayload> {
  const [modelsMap, observations] = await Promise.all([
    fetchAllModelsForResorts(RESORTS),
    fetchNearbyAmedasObservations(),
    refreshResortStatuses(kv, ai).catch(() => ({})),
  ]);

  const resorts: ResortForecast[] = [];
  const rawModelsRecord: Record<string, OpenMeteoModelResponse[]> = {};

  for (const resort of RESORTS) {
    const models = modelsMap.get(resort.id) ?? [];
    if (models.length === 0) continue;
    rawModelsRecord[resort.id] = models;
    resorts.push(
      buildResortForecast(resort, models, { now, includeHourly: false })
    );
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
  options?: { forceRefresh?: boolean; ai?: Ai }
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
        refreshAllForecasts(kv, options?.ai).catch((err) => {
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

  return refreshAllForecasts(kv, options?.ai);
}

/**
 * Returns a lean dashboard payload (~40 KB raw / ~8 KB gzipped instead of ~2.9 MB):
 * compact summaries for all 19 resorts + full 6-day/3-hour forecast for just the active resort
 * + live AMeDAS + live Madarao/Tangram lift & trail status.
 */
export async function getDashboardPayload(
  kv: KVNamespace | undefined,
  ai: Ai | undefined,
  ctx: ExecutionContext,
  options?: {
    resortId?: string;
    customElevationM?: number;
    forceRefresh?: boolean;
  }
): Promise<DashboardPayload> {
  const [all, resortStatuses] = await Promise.all([
    getAllForecasts(kv, ctx, { forceRefresh: options?.forceRefresh, ai }),
    getCachedResortStatuses(kv, ai, ctx, {
      forceRefresh: options?.forceRefresh,
    }),
  ]);

  const targetId = options?.resortId || "madarao";
  const single = await getSingleResortForecast(targetId, kv, ctx, {
    customElevationM: options?.customElevationM,
    forceRefresh: false,
  });

  const selectedForecast = single?.forecast ?? all.resorts[0];

  return {
    generatedAt: all.generatedAt,
    stale: all.stale,
    timezone: all.timezone,
    source: all.source,
    observations: all.observations,
    resortStatuses,
    summaries: all.resorts.map(toResortSummary),
    selectedForecast,
  };
}

/**
 * Returns a single resort's forecast, optionally downscaled to an extra custom elevation (meters)
 * or enriched with hourlyNext48h (?hourly=1).
 */
export async function getSingleResortForecast(
  resortId: string,
  kv: KVNamespace | undefined,
  ctx: ExecutionContext,
  options?: {
    customElevationM?: number;
    includeHourly?: boolean;
    forceRefresh?: boolean;
  }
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

  const needsRecompute =
    (options?.customElevationM !== undefined &&
      Number.isFinite(options.customElevationM)) ||
    options?.includeHourly === true;

  if (!needsRecompute) {
    return {
      forecast: existing,
      stale: all.stale,
      observations: all.observations,
    };
  }

  // Re-compute with custom elevation / hourly using cached raw models when available
  let models: OpenMeteoModelResponse[] | undefined;
  if (kv && !options?.forceRefresh) {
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

  const computed = buildResortForecast(resort, models, {
    customElevationM: options?.customElevationM,
    includeHourly: options?.includeHourly ?? false,
  });

  return {
    forecast: computed,
    stale: all.stale,
    observations: all.observations,
  };
}

/**
 * Returns the cached raw Open-Meteo model arrays for a single resort (used by
 * daily forecast-vs-actuals verification logging without extra upstream API calls).
 */
export async function getCachedRawModelsForResort(
  kv: KVNamespace | undefined,
  resortId: string
): Promise<OpenMeteoModelResponse[] | null> {
  if (!kv) return null;
  const rawCached = await kv.get<CachedRawModelsEnvelope>(
    RAW_MODELS_CACHE_KEY,
    "json"
  );
  const models = rawCached?.modelsByResort?.[resortId];
  return models && models.length > 0 ? models : null;
}
