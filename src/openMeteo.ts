import type {
  OpenMeteoHourlyRaw,
  OpenMeteoModelResponse,
  ResortDefinition,
  WeatherModelId,
} from "./types.ts";

const OPEN_METEO_ENDPOINT = "https://api.open-meteo.com/v1/forecast";

interface ModelQueryConfig {
  id: WeatherModelId;
  openMeteoModel: string;
  forecastDays: number;
  hourlyVars: string[];
  fallbackHourlyVars: string[];
}

const SURFACE_VARS = [
  "temperature_2m",
  "relative_humidity_2m",
  "precipitation",
  "weather_code",
  "cloud_cover",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
];

const MODEL_CONFIGS: readonly ModelQueryConfig[] = [
  {
    id: "jma_msm",
    openMeteoModel: "jma_msm",
    forecastDays: 4,
    hourlyVars: [
      ...SURFACE_VARS,
      "temperature_850hPa",
      "temperature_925hPa",
      "geopotential_height_850hPa",
      "geopotential_height_925hPa",
    ],
    fallbackHourlyVars: SURFACE_VARS,
  },
  {
    id: "ecmwf",
    openMeteoModel: "ecmwf_ifs025",
    forecastDays: 7,
    hourlyVars: [
      ...SURFACE_VARS,
      "temperature_850hPa",
      "temperature_925hPa",
      "geopotential_height_850hPa",
      "geopotential_height_925hPa",
    ],
    fallbackHourlyVars: SURFACE_VARS,
  },
  {
    id: "gfs",
    openMeteoModel: "gfs_seamless",
    forecastDays: 7,
    hourlyVars: [
      ...SURFACE_VARS,
      "freezing_level_height",
      "temperature_850hPa",
      "temperature_925hPa",
      "geopotential_height_850hPa",
      "geopotential_height_925hPa",
    ],
    fallbackHourlyVars: [...SURFACE_VARS, "freezing_level_height"],
  },
];

interface OpenMeteoRawLocation {
  latitude: number;
  longitude: number;
  elevation: number;
  hourly: OpenMeteoHourlyRaw;
}

async function fetchSingleModelBatch(
  resorts: readonly ResortDefinition[],
  config: ModelQueryConfig,
  useFallback = false
): Promise<Map<string, OpenMeteoModelResponse>> {
  const lats = resorts.map((r) => r.latitude.toFixed(4)).join(",");
  const lons = resorts.map((r) => r.longitude.toFixed(4)).join(",");
  const hourly = (useFallback ? config.fallbackHourlyVars : config.hourlyVars).join(",");

  const url = new URL(OPEN_METEO_ENDPOINT);
  url.searchParams.set("latitude", lats);
  url.searchParams.set("longitude", lons);
  url.searchParams.set("hourly", hourly);
  url.searchParams.set("models", config.openMeteoModel);
  url.searchParams.set("timezone", "Asia/Tokyo");
  url.searchParams.set("wind_speed_unit", "kmh");
  url.searchParams.set("forecast_days", String(config.forecastDays));

  const resp = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
      "User-Agent": "madarao-snow-forecast/1.0 (personal-home-display)",
    },
  });

  if (!resp.ok) {
    if (!useFallback && resp.status === 400) {
      return fetchSingleModelBatch(resorts, config, true);
    }
    throw new Error(
      `Open-Meteo ${config.id} HTTP ${resp.status}: ${(await resp.text()).slice(0, 180)}`
    );
  }

  const parsed = (await resp.json()) as OpenMeteoRawLocation | OpenMeteoRawLocation[];
  const list = Array.isArray(parsed) ? parsed : [parsed];

  const byResort = new Map<string, OpenMeteoModelResponse>();
  for (let i = 0; i < Math.min(resorts.length, list.length); i++) {
    const item = list[i];
    if (!item?.hourly?.time?.length) continue;
    byResort.set(resorts[i].id, {
      model: config.id,
      latitude: item.latitude,
      longitude: item.longitude,
      elevation: item.elevation,
      hourly: item.hourly,
    });
  }

  return byResort;
}

/**
 * Fetches JMA MSM (5 km), ECMWF IFS, and GFS forecasts for all resorts in just 3 batched HTTP calls.
 * Resilient to any single model temporarily failing.
 */
export async function fetchAllModelsForResorts(
  resorts: readonly ResortDefinition[]
): Promise<Map<string, OpenMeteoModelResponse[]>> {
  const results = await Promise.allSettled(
    MODEL_CONFIGS.map((cfg) => fetchSingleModelBatch(resorts, cfg))
  );

  const byResort = new Map<string, OpenMeteoModelResponse[]>();
  for (const resort of resorts) {
    byResort.set(resort.id, []);
  }

  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    if (r.status === "fulfilled") {
      for (const [resortId, modelData] of r.value.entries()) {
        byResort.get(resortId)?.push(modelData);
      }
    } else {
      console.error(
        JSON.stringify({
          message: "open-meteo model fetch failed",
          model: MODEL_CONFIGS[i].id,
          error: r.reason instanceof Error ? r.reason.message : String(r.reason),
        })
      );
    }
  }

  const totalModels = Array.from(byResort.values()).reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  if (totalModels === 0) {
    throw new Error("All upstream Open-Meteo model requests failed.");
  }

  return byResort;
}
