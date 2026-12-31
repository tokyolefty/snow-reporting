import { fetchNearbyAmedasObservations } from "./amedas.ts";
import { buildResortForecast } from "./model.ts";
import { getResortById } from "./resorts.ts";
import type {
  AmedasObservation,
  OpenMeteoModelResponse,
  ResortDefinition,
  ResortForecast,
} from "./types.ts";

const MET_NO_ENDPOINT =
  "https://api.met.no/weatherapi/locationforecast/2.0/complete";
const MET_NO_USER_AGENT =
  "MaisonDeKumaSnow/1.0 (https://github.com/tokyolefty/snow-reporting)";

const COMMERCIAL_ENSEMBLE_KEY = "snow:commercial:ensemble:v1";
const COMMERCIAL_CACHE_PREFIX = "snow:commercial:metno:v1:";
const COMMERCIAL_AMEDAS_KEY = "snow:commercial:amedas:v1";
const FRESH_TTL_MS = 45 * 60 * 1000; // 45 minutes (respects MET Norway Expires header)
const ENSEMBLE_MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours before falling back to MET Norway
const ENSEMBLE_KV_TTL_SECONDS = 36 * 60 * 60; // 36 hours
const KV_TTL_SECONDS = 6 * 60 * 60; // 6 hours stale fallback

interface MetNoInstantDetails {
  air_temperature?: number;
  relative_humidity?: number;
  cloud_area_fraction?: number;
  wind_speed?: number; // m/s
  wind_from_direction?: number;
}

interface MetNoPeriodBlock {
  details?: {
    precipitation_amount?: number;
    air_temperature_min?: number;
    air_temperature_max?: number;
  };
}

export interface MetNoTimeseriesEntry {
  time: string; // UTC ISO e.g. "2026-12-24T01:00:00Z"
  data: {
    instant: {
      details: MetNoInstantDetails;
    };
    next_1_hours?: MetNoPeriodBlock;
    next_6_hours?: MetNoPeriodBlock;
  };
}

export interface MetNoApiResponse {
  geometry?: {
    coordinates?: [number, number, number];
  };
  properties: {
    meta: {
      updated_at: string;
    };
    timeseries: MetNoTimeseriesEntry[];
  };
}

interface CachedCommercialModel {
  cachedAt: number;
  updatedAt: string;
  model: OpenMeteoModelResponse;
}

interface CachedAmedas {
  cachedAt: number;
  observations: AmedasObservation[];
}

export interface CommercialEnsembleEnvelope {
  generatedAt: string;
  cycles: Record<string, string>;
  modelsByResort: Record<string, OpenMeteoModelResponse[]>;
}

export interface CommercialForecastPayload {
  generatedAt: string;
  stale: boolean;
  timezone: "Asia/Tokyo";
  commercialUseAllowed: true;
  dataSource: "ecmwf_ifs_gfs_ensemble" | "met_norway_fallback";
  cycles?: Record<string, string>;
  license: {
    weather: string;
    observations: "Japan Meteorological Agency Open Data";
    attributionText: string;
  };
  observations: AmedasObservation[];
  resorts: ResortForecast[];
}

function utcMsToJstHourIso(utcMs: number): string {
  const jst = new Date(utcMs + 9 * 3600 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  const hh = String(jst.getUTCHours()).padStart(2, "0");
  return `${y}-${m}-${d}T${hh}:00`;
}

function lerpAngle(a: number, b: number, t: number): number {
  const diff = ((((b - a) % 360) + 540) % 360) - 180;
  return (((a + diff * t) % 360) + 360) % 360;
}

/**
 * Converts a MET Norway Locationforecast 2.0 response into our standard hourly
 * OpenMeteoModelResponse structure (used as a zero-downtime fallback if the
 * GitHub Actions ECMWF+GFS ensemble has not yet been ingested or is >24h old).
 *
 * Applies conservative damping (0.72x) on coarse 6-hour precip buckets past 48h
 * to prevent single-model extended-range over-prediction.
 */
export function convertMetNoToModelResponse(
  raw: MetNoApiResponse,
  resort: ResortDefinition
): OpenMeteoModelResponse {
  const series = raw.properties?.timeseries ?? [];
  const elevation =
    raw.geometry?.coordinates?.[2] ?? resort.elevations.mid;

  const time: string[] = [];
  const temperature_2m: Array<number | null> = [];
  const relative_humidity_2m: Array<number | null> = [];
  const precipitation: Array<number | null> = [];
  const cloud_cover: Array<number | null> = [];
  const wind_speed_10m: Array<number | null> = [];
  const wind_direction_10m: Array<number | null> = [];
  const wind_gusts_10m: Array<number | null> = [];

  const seenTimes = new Set<string>();
  const startMs = series[0] ? Date.parse(series[0].time) : Date.now();

  for (let i = 0; i < series.length; i++) {
    const curr = series[i];
    const next = series[i + 1];
    const currMs = Date.parse(curr.time);
    if (!Number.isFinite(currMs)) continue;

    const d = curr.data.instant.details;
    const temp = d.air_temperature ?? null;
    const rh = d.relative_humidity ?? 80;
    const cloud = d.cloud_area_fraction ?? 50;
    const windKmh = (d.wind_speed ?? 2) * 3.6;
    const windDir = d.wind_from_direction ?? 315;

    const nextMs = next ? Date.parse(next.time) : currMs + 3600 * 1000;
    const gapHours = Math.max(
      1,
      Math.min(6, Math.round((nextMs - currMs) / (3600 * 1000)))
    );

    if (gapHours === 1 || curr.data.next_1_hours) {
      const iso = utcMsToJstHourIso(currMs);
      if (seenTimes.has(iso)) continue;
      seenTimes.add(iso);
      const p1 = curr.data.next_1_hours?.details?.precipitation_amount;
      const p6 = curr.data.next_6_hours?.details?.precipitation_amount;
      const precipMm =
        typeof p1 === "number" ? p1 : typeof p6 === "number" ? p6 / 6 : 0;

      time.push(iso);
      temperature_2m.push(temp);
      relative_humidity_2m.push(rh);
      precipitation.push(Math.max(0, precipMm));
      cloud_cover.push(cloud);
      wind_speed_10m.push(windKmh);
      wind_direction_10m.push(windDir);
      wind_gusts_10m.push(windKmh * 1.35);
    } else {
      const nextD = next?.data?.instant?.details;
      const nextTemp = nextD?.air_temperature ?? temp;
      const nextRh = nextD?.relative_humidity ?? rh;
      const nextCloud = nextD?.cloud_area_fraction ?? cloud;
      const nextWindKmh =
        nextD?.wind_speed !== undefined ? nextD.wind_speed * 3.6 : windKmh;
      const nextWindDir = nextD?.wind_from_direction ?? windDir;

      const leadHours = (currMs - startMs) / (3600 * 1000);
      const damping = leadHours >= 48 ? 0.72 : 1.0;
      const totalPrecip =
        (curr.data.next_6_hours?.details?.precipitation_amount ?? 0) * damping;
      const perHourPrecip = Math.max(0, totalPrecip / gapHours);

      for (let h = 0; h < gapHours; h++) {
        const frac = h / gapHours;
        const iso = utcMsToJstHourIso(currMs + h * 3600 * 1000);
        if (seenTimes.has(iso)) continue;
        seenTimes.add(iso);

        const interpTemp =
          temp !== null && nextTemp !== null
            ? temp + (nextTemp - temp) * frac
            : temp;
        const interpWind = windKmh + (nextWindKmh - windKmh) * frac;

        time.push(iso);
        temperature_2m.push(interpTemp);
        relative_humidity_2m.push(rh + (nextRh - rh) * frac);
        precipitation.push(perHourPrecip);
        cloud_cover.push(cloud + (nextCloud - cloud) * frac);
        wind_speed_10m.push(interpWind);
        wind_direction_10m.push(lerpAngle(windDir, nextWindDir, frac));
        wind_gusts_10m.push(interpWind * 1.35);
      }
    }
  }

  return {
    model: "ecmwf",
    latitude: resort.latitude,
    longitude: resort.longitude,
    elevation,
    hourly: {
      time,
      temperature_2m,
      relative_humidity_2m,
      precipitation,
      cloud_cover,
      wind_speed_10m,
      wind_direction_10m,
      wind_gusts_10m,
    },
  };
}

/**
 * Stores the ECMWF Open Data + NOAA GFS ensemble payload pushed from GitHub Actions into Workers KV.
 */
export async function storeCommercialEnsemble(
  kv: KVNamespace,
  payload: CommercialEnsembleEnvelope
): Promise<{ resortCount: number; cycles: Record<string, string> }> {
  await kv.put(COMMERCIAL_ENSEMBLE_KEY, JSON.stringify(payload), {
    expirationTtl: ENSEMBLE_KV_TTL_SECONDS,
  });
  const resortCount = Object.keys(payload.modelsByResort).length;
  console.log(
    JSON.stringify({
      message: "stored commercial ECMWF+GFS ensemble",
      resortCount,
      cycles: payload.cycles,
      generatedAt: payload.generatedAt,
    })
  );
  return { resortCount, cycles: payload.cycles };
}

async function fetchMetNoForResort(
  resort: ResortDefinition
): Promise<{ model: OpenMeteoModelResponse; updatedAt: string }> {
  const url = new URL(MET_NO_ENDPOINT);
  url.searchParams.set("lat", resort.latitude.toFixed(4));
  url.searchParams.set("lon", resort.longitude.toFixed(4));
  url.searchParams.set("altitude", String(resort.elevations.mid));

  const resp = await fetch(url.toString(), {
    headers: {
      "User-Agent": MET_NO_USER_AGENT,
      Accept: "application/json",
    },
  });

  if (!resp.ok) {
    throw new Error(
      `MET Norway HTTP ${resp.status} for ${resort.id}: ${(await resp.text()).slice(0, 160)}`
    );
  }

  const raw = (await resp.json()) as MetNoApiResponse;
  return {
    model: convertMetNoToModelResponse(raw, resort),
    updatedAt: raw.properties?.meta?.updated_at ?? new Date().toISOString(),
  };
}

async function getCachedMetNoModel(
  resort: ResortDefinition,
  kv: KVNamespace | undefined,
  ctx: ExecutionContext,
  forceRefresh = false
): Promise<{ model: OpenMeteoModelResponse; stale: boolean }> {
  const key = `${COMMERCIAL_CACHE_PREFIX}${resort.id}`;

  if (!forceRefresh && kv) {
    const cached = await kv.get<CachedCommercialModel>(key, "json");
    if (cached?.model) {
      const ageMs = Date.now() - cached.cachedAt;
      if (ageMs < FRESH_TTL_MS) {
        return { model: cached.model, stale: false };
      }
      ctx.waitUntil(
        fetchMetNoForResort(resort)
          .then(async ({ model, updatedAt }) => {
            await kv.put(
              key,
              JSON.stringify({
                cachedAt: Date.now(),
                updatedAt,
                model,
              } satisfies CachedCommercialModel),
              { expirationTtl: KV_TTL_SECONDS }
            );
          })
          .catch((err) => {
            console.error(
              JSON.stringify({
                message: "met.no background refresh failed",
                resort: resort.id,
                error: err instanceof Error ? err.message : String(err),
              })
            );
          })
      );
      return { model: cached.model, stale: true };
    }
  }

  const { model, updatedAt } = await fetchMetNoForResort(resort);
  if (kv) {
    await kv.put(
      key,
      JSON.stringify({
        cachedAt: Date.now(),
        updatedAt,
        model,
      } satisfies CachedCommercialModel),
      { expirationTtl: KV_TTL_SECONDS }
    );
  }
  return { model, stale: false };
}

async function getCachedCommercialAmedas(
  kv: KVNamespace | undefined,
  ctx: ExecutionContext,
  forceRefresh = false
): Promise<AmedasObservation[]> {
  if (!forceRefresh && kv) {
    const cached = await kv.get<CachedAmedas>(COMMERCIAL_AMEDAS_KEY, "json");
    if (cached?.observations) {
      const ageMs = Date.now() - cached.cachedAt;
      if (ageMs < 20 * 60 * 1000) return cached.observations;
      ctx.waitUntil(
        fetchNearbyAmedasObservations()
          .then(async (observations) => {
            if (observations.length > 0) {
              await kv.put(
                COMMERCIAL_AMEDAS_KEY,
                JSON.stringify({ cachedAt: Date.now(), observations } satisfies CachedAmedas),
                { expirationTtl: 2 * 60 * 60 }
              );
            }
          })
          .catch(() => {})
      );
      return cached.observations;
    }
  }

  const observations = await fetchNearbyAmedasObservations();
  if (kv && observations.length > 0) {
    await kv.put(
      COMMERCIAL_AMEDAS_KEY,
      JSON.stringify({ cachedAt: Date.now(), observations } satisfies CachedAmedas),
      { expirationTtl: 2 * 60 * 60 }
    );
  }
  return observations;
}

/**
 * Generates a 100% free, commercial-use-safe snow forecast using our calibrated
 * settled-snowpack SLR and:
 *   1. Primary: ECMWF Open Data IFS 0.25 (CC BY 4.0) + NOAA GFS 0.25 (Public Domain)
 *      with real 925/850 hPa upper-air lapse rates & freezing level (pushed via GitHub Actions).
 *   2. Automatic fallback: MET Norway (CC BY 4.0) if ensemble KV is missing or >24h old.
 *   + Live JMA AMeDAS open government snow depth observations.
 */
export async function getCommercialForecast(
  resortIds: string[],
  kv: KVNamespace | undefined,
  ctx: ExecutionContext,
  options?: {
    customElevationM?: number;
    forceRefresh?: boolean;
  }
): Promise<CommercialForecastPayload> {
  const uniqueIds = Array.from(
    new Set(resortIds.map((s) => s.trim().toLowerCase()).filter(Boolean))
  ).slice(0, 8);

  const resortDefs = uniqueIds
    .map((id) => getResortById(id))
    .filter((r): r is ResortDefinition => Boolean(r));

  if (resortDefs.length === 0) {
    throw new Error("No valid resorts requested.");
  }

  const [ensemble, observations] = await Promise.all([
    kv
      ? kv.get<CommercialEnsembleEnvelope>(COMMERCIAL_ENSEMBLE_KEY, "json")
      : Promise.resolve(null),
    getCachedCommercialAmedas(kv, ctx, options?.forceRefresh ?? false),
  ]);

  const now = new Date();
  const ensembleAgeMs = ensemble?.generatedAt
    ? now.getTime() - Date.parse(ensemble.generatedAt)
    : Number.POSITIVE_INFINITY;
  const ensembleUsable =
    Boolean(ensemble?.modelsByResort) &&
    Number.isFinite(ensembleAgeMs) &&
    ensembleAgeMs < ENSEMBLE_MAX_AGE_MS &&
    resortDefs.every((r) => (ensemble!.modelsByResort[r.id]?.length ?? 0) > 0);

  if (ensembleUsable && ensemble) {
    const resorts = resortDefs.map((r) =>
      buildResortForecast(r, ensemble.modelsByResort[r.id], {
        customElevationM: options?.customElevationM,
        now,
        includeHourly: false,
        slrProfile: "settled",
      })
    );

    return {
      generatedAt: ensemble.generatedAt,
      stale: ensembleAgeMs > 12 * 60 * 60 * 1000,
      timezone: "Asia/Tokyo",
      commercialUseAllowed: true,
      dataSource: "ecmwf_ifs_gfs_ensemble",
      cycles: ensemble.cycles,
      license: {
        weather: "ECMWF Open Data (CC BY 4.0) + NOAA GFS (Public Domain)",
        observations: "Japan Meteorological Agency Open Data",
        attributionText:
          "Weather forecast derived from ECMWF Open Data (CC BY 4.0) and NOAA GFS (Public Domain). Live snow observations from Japan Meteorological Agency (AMeDAS).",
      },
      observations,
      resorts,
    };
  }

  // Fallback to MET Norway (with settled SLR + extended-range damping)
  const modelResults = await Promise.all(
    resortDefs.map((r) =>
      getCachedMetNoModel(r, kv, ctx, options?.forceRefresh ?? false)
    )
  );

  let anyStale = false;
  const resorts: ResortForecast[] = [];
  for (let i = 0; i < resortDefs.length; i++) {
    if (modelResults[i].stale) anyStale = true;
    resorts.push(
      buildResortForecast(resortDefs[i], [modelResults[i].model], {
        customElevationM: options?.customElevationM,
        now,
        includeHourly: false,
        slrProfile: "settled",
      })
    );
  }

  return {
    generatedAt: now.toISOString(),
    stale: anyStale,
    timezone: "Asia/Tokyo",
    commercialUseAllowed: true,
    dataSource: "met_norway_fallback",
    license: {
      weather: "CC BY 4.0 (MET Norway)",
      observations: "Japan Meteorological Agency Open Data",
      attributionText:
        "Weather forecast data from MET Norway (CC BY 4.0). Live snow observations from Japan Meteorological Agency (AMeDAS).",
    },
    observations,
    resorts,
  };
}

/**
 * Reads cached commercial raw model series for a single resort (primary ECMWF+GFS
 * ensemble from KV if fresh within 24h, otherwise cached MET Norway fallback).
 * Used by daily historical verification snapshots.
 */
export async function getCachedCommercialModelsForResort(
  kv: KVNamespace | undefined,
  resortId: string,
  now: Date = new Date()
): Promise<{
  models: OpenMeteoModelResponse[];
  dataSource: "ecmwf_ifs_gfs_ensemble" | "met_norway_fallback";
  cycles?: Record<string, string>;
  generatedAt?: string;
} | null> {
  if (!kv) return null;

  const ensemble = await kv.get<CommercialEnsembleEnvelope>(
    COMMERCIAL_ENSEMBLE_KEY,
    "json"
  );
  const ensembleAgeMs = ensemble?.generatedAt
    ? now.getTime() - Date.parse(ensemble.generatedAt)
    : Number.POSITIVE_INFINITY;
  const ensembleModels = ensemble?.modelsByResort?.[resortId];
  if (
    ensemble &&
    ensembleModels &&
    ensembleModels.length > 0 &&
    Number.isFinite(ensembleAgeMs) &&
    ensembleAgeMs < ENSEMBLE_MAX_AGE_MS
  ) {
    return {
      models: ensembleModels,
      dataSource: "ecmwf_ifs_gfs_ensemble",
      cycles: ensemble.cycles,
      generatedAt: ensemble.generatedAt,
    };
  }

  const metNo = await kv.get<CachedCommercialModel>(
    `${COMMERCIAL_CACHE_PREFIX}${resortId}`,
    "json"
  );
  if (metNo?.model) {
    return {
      models: [metNo.model],
      dataSource: "met_norway_fallback",
      generatedAt: metNo.updatedAt,
    };
  }

  return null;
}
