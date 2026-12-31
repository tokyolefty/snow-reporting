import type {
  DailyForecast,
  ElevationBandForecast,
  ElevationBandKey,
  ModelComparison,
  ModeledHour,
  OpenMeteoModelResponse,
  PeriodForecast,
  PeriodSlot,
  ResortDefinition,
  ResortForecast,
  SnowConditionBadge,
  ThreeHourForecast,
  ThreeHourSlot,
  WeatherModelId,
} from "./types.ts";

const STANDARD_LAPSE_RATE_C_PER_KM = 6.5;
const MIN_LAPSE_RATE_C_PER_KM = 4.5;
const MAX_LAPSE_RATE_C_PER_KM = 9.0;

const CARDINALS = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSW",
  "SW",
  "WSW",
  "W",
  "WNW",
  "NW",
  "NNW",
] as const;

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function round0(n: number): number {
  return Math.round(n);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function degreesToCardinal(deg: number): string {
  const normalized = ((deg % 360) + 360) % 360;
  return CARDINALS[Math.round(normalized / 22.5) % 16];
}

/**
 * Stull (2011) wet-bulb temperature approximation (accurate within ~0.3 C for RH 5-99%).
 * Crucial for Japan's maritime storms where rain/snow transitions depend on humidity.
 */
export function computeWetBulbC(tempC: number, humidityPct: number): number {
  const rh = clamp(humidityPct, 5, 100);
  return (
    tempC * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) +
    Math.atan(tempC + rh) -
    Math.atan(rh - 1.676331) +
    0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) -
    4.686035
  );
}

/**
 * Standard NWS / Environment Canada wind chill formula (metric: C and km/h).
 */
export function computeWindChillC(tempC: number, windKmh: number): number {
  if (tempC > 10 || windKmh < 4.8) return tempC;
  const v = Math.pow(windKmh, 0.16);
  return 13.12 + 0.6215 * tempC - 11.37 * v + 0.3965 * tempC * v;
}

/**
 * Compute dynamic lapse rate (C per km) from 925 hPa and 850 hPa pressure levels when available.
 * Falls back to standard environmental lapse rate (6.5 C/km).
 */
export function computeLapseRateCPerKm(
  temp925: number | null | undefined,
  temp850: number | null | undefined,
  height925: number | null | undefined,
  height850: number | null | undefined
): number {
  if (
    typeof temp925 === "number" &&
    typeof temp850 === "number" &&
    typeof height925 === "number" &&
    typeof height850 === "number" &&
    height850 - height925 >= 250
  ) {
    const rawRate = ((temp925 - temp850) / (height850 - height925)) * 1000;
    return clamp(rawRate, MIN_LAPSE_RATE_C_PER_KM, MAX_LAPSE_RATE_C_PER_KM);
  }
  return STANDARD_LAPSE_RATE_C_PER_KM;
}

/**
 * Temperature-dependent Snow-to-Liquid Ratio (SLR) calibrated for Sea-of-Japan / Nagano powder.
 * - Near 0 C: heavy maritime snow (~6:1 to 8:1)
 * - -3 C to -7 C: classic dry Madapow (~10:1 to 13:1)
 * - <= -12 C: blower dendritic powder (~15:1)
 * High winds (>45 km/h) fracture snow crystals and slightly compact snowpack.
 */
export function computeMadapowSlr(tempC: number, windKmh: number): number {
  let slr: number;
  if (tempC >= 0.5) {
    slr = 6.0;
  } else if (tempC >= -1.5) {
    // 0.5 -> 6.0, -1.5 -> 8.5
    slr = 6.0 + ((0.5 - tempC) / 2.0) * 2.5;
  } else if (tempC >= -4.0) {
    // -1.5 -> 8.5, -4.0 -> 11.0
    slr = 8.5 + ((-1.5 - tempC) / 2.5) * 2.5;
  } else if (tempC >= -8.0) {
    // -4.0 -> 11.0, -8.0 -> 13.5
    slr = 11.0 + ((-4.0 - tempC) / 4.0) * 2.5;
  } else if (tempC >= -12.0) {
    // -8.0 -> 13.5, -12.0 -> 15.0
    slr = 13.5 + ((-8.0 - tempC) / 4.0) * 1.5;
  } else {
    slr = 15.0;
  }

  // Wind fracturing / compaction adjustment above 40 km/h
  if (windKmh > 40) {
    const penalty = clamp((windKmh - 40) / 150, 0, 0.22);
    slr *= 1 - penalty;
  }

  return round1(slr);
}

/**
 * Compute snow fraction [0..1] based on wet-bulb temperature.
 * Wet-bulb <= 0.0 C -> 100% snow
 * Wet-bulb >= 1.5 C -> 0% snow (rain)
 */
export function computeSnowFraction(wetBulbC: number): number {
  if (wetBulbC <= 0.0) return 1.0;
  if (wetBulbC >= 1.5) return 0.0;
  return clamp((1.5 - wetBulbC) / 1.5, 0, 1);
}

export type SlrProfile = "madapow" | "settled";

/**
 * Calibrated settled snow-stake SLR for commercial resort forecasts:
 * accounts for overnight gravitational settling and avoids inflating 3-7 day totals.
 * - Near 0 C: 5.5:1 (heavy wet snow)
 * - -4 C: 9.0:1 (classic Nagano powder)
 * - <= -12 C: 11.5:1 cap (dry settled powder)
 */
export function computeSettledSlr(tempC: number, windKmh: number): number {
  let slr: number;
  if (tempC >= 0.5) {
    slr = 5.5;
  } else if (tempC >= -1.5) {
    slr = 5.5 + ((0.5 - tempC) / 2.0) * 2.0;
  } else if (tempC >= -4.0) {
    slr = 7.5 + ((-1.5 - tempC) / 2.5) * 1.5;
  } else if (tempC >= -8.0) {
    slr = 9.0 + ((-4.0 - tempC) / 4.0) * 1.5;
  } else if (tempC >= -12.0) {
    slr = 10.5 + ((-8.0 - tempC) / 4.0) * 1.0;
  } else {
    slr = 11.5;
  }

  if (windKmh > 35) {
    const penalty = clamp((windKmh - 35) / 140, 0, 0.25);
    slr *= 1 - penalty;
  }

  return round1(slr);
}

/**
 * Downscale a single model's hourly data to a specific target elevation (m)
 * using Snow-Forecast's lapse-rate downscaling + wet-bulb rain/snow line + dual SLR.
 */
export function downscaleModelToElevation(
  modelResp: OpenMeteoModelResponse,
  targetElevationM: number,
  windExposureMultiplier = 1.0,
  slrProfile: SlrProfile = "madapow"
): ModeledHour[] {
  const h = modelResp.hourly;
  const modelElev = Number.isFinite(modelResp.elevation) ? modelResp.elevation : targetElevationM;
  const result: ModeledHour[] = [];

  for (let i = 0; i < h.time.length; i++) {
    const rawTemp = h.temperature_2m[i];
    if (rawTemp === null || rawTemp === undefined) continue;

    const precipMm = Math.max(0, h.precipitation[i] ?? 0);
    const humidityPct = clamp(h.relative_humidity_2m?.[i] ?? 80, 10, 100);
    const baseWind = Math.max(0, h.wind_speed_10m?.[i] ?? 8);
    const baseGust = Math.max(baseWind, h.wind_gusts_10m?.[i] ?? baseWind * 1.35);
    const windKmh = baseWind * windExposureMultiplier;
    const windGustKmh = baseGust * windExposureMultiplier;
    const windDirectionDeg = h.wind_direction_10m?.[i] ?? 315;
    const cloudCoverPct = clamp(h.cloud_cover?.[i] ?? 50, 0, 100);
    const weatherCode = h.weather_code?.[i] ?? 0;

    const lapseRate = computeLapseRateCPerKm(
      h.temperature_925hPa?.[i],
      h.temperature_850hPa?.[i],
      h.geopotential_height_925hPa?.[i],
      h.geopotential_height_850hPa?.[i]
    );

    const deltaKm = (targetElevationM - modelElev) / 1000;
    const tempC = rawTemp - lapseRate * deltaKm;
    const wetBulbC = computeWetBulbC(tempC, humidityPct);
    const windChillC = computeWindChillC(tempC, windKmh);

    // Freezing level: prefer model's freezing_level_height when present, else derive from temp & lapse rate
    const rawFl = h.freezing_level_height?.[i];
    const freezingLevelM =
      typeof rawFl === "number" && Number.isFinite(rawFl)
        ? Math.max(0, rawFl)
        : Math.max(0, targetElevationM + (tempC / lapseRate) * 1000);

    // Snow line typically sits ~150-250m below the 0C freezing level depending on humidity
    const snowLineOffset = humidityPct > 85 ? 160 : 240;
    const snowLineM = Math.max(0, freezingLevelM - snowLineOffset);

    const snowFrac = computeSnowFraction(wetBulbC);
    const slr =
      slrProfile === "settled"
        ? computeSettledSlr(tempC, windKmh)
        : computeMadapowSlr(tempC, windKmh);

    // 1 mm SWE * SLR / 10 = cm of snow
    const snowCm = (precipMm * snowFrac * slr) / 10;

    // Conservative Snow-Forecast FAQ baseline: 8:1 when downscaled temp <= 0 C (smooth transition 0..1 C)
    const conservativeFrac = tempC <= 0 ? 1 : tempC >= 1 ? 0 : 1 - tempC;
    const snowCmConservative = (precipMm * conservativeFrac * 8.0) / 10;

    const rainMm = precipMm * (1 - snowFrac);

    let precipType: ModeledHour["precipType"] = "none";
    if (precipMm >= 0.15) {
      if (snowFrac >= 0.75) precipType = "snow";
      else if (snowFrac <= 0.25) precipType = "rain";
      else precipType = "mixed";
    }

    result.push({
      time: h.time[i],
      elevationM: targetElevationM,
      tempC: round1(tempC),
      wetBulbC: round1(wetBulbC),
      windChillC: round1(windChillC),
      humidityPct: round0(humidityPct),
      precipMm: round1(precipMm),
      rainMm: round1(rainMm),
      snowCm: round1(snowCm),
      snowCmConservative: round1(snowCmConservative),
      slr,
      freezingLevelM: round0(freezingLevelM),
      snowLineM: round0(snowLineM),
      lapseRateCPerKm: round1(lapseRate),
      windKmh: round1(windKmh),
      windGustKmh: round1(windGustKmh),
      windDirectionDeg: round0(windDirectionDeg),
      cloudCoverPct: round0(cloudCoverPct),
      weatherCode,
      precipType,
    });
  }

  return result;
}

/**
 * Blend multiple downscaled model series for the same resort elevation.
 * Days 1-3: JMA MSM (5km) carries highest weight (0.55) + ECMWF (0.30) + GFS (0.15).
 * Days 4-7: ECMWF (0.60) + GFS (0.40) once JMA MSM horizon ends.
 */
export function blendModeledSeries(
  seriesByModel: Partial<Record<WeatherModelId, ModeledHour[]>>
): ModeledHour[] {
  const weights: Record<WeatherModelId, number> = {
    jma_msm: 0.55,
    ecmwf: 0.3,
    gfs: 0.15,
  };

  const maps: Partial<Record<WeatherModelId, Map<string, ModeledHour>>> = {};
  const allTimes = new Set<string>();

  for (const model of ["jma_msm", "ecmwf", "gfs"] as const) {
    const arr = seriesByModel[model];
    if (!arr || arr.length === 0) continue;
    const m = new Map<string, ModeledHour>();
    for (const item of arr) {
      m.set(item.time, item);
      allTimes.add(item.time);
    }
    maps[model] = m;
  }

  const sortedTimes = Array.from(allTimes).sort();
  const blended: ModeledHour[] = [];

  for (const time of sortedTimes) {
    const entries: Array<{ hour: ModeledHour; weight: number }> = [];
    for (const model of ["jma_msm", "ecmwf", "gfs"] as const) {
      const hour = maps[model]?.get(time);
      if (hour) {
        entries.push({ hour, weight: weights[model] });
      }
    }
    if (entries.length === 0) continue;

    const totalWeight = entries.reduce((acc, e) => acc + e.weight, 0);
    const wAvg = (getter: (h: ModeledHour) => number) =>
      entries.reduce((acc, e) => acc + getter(e.hour) * (e.weight / totalWeight), 0);

    // Circular mean for wind direction
    let sinSum = 0;
    let cosSum = 0;
    for (const e of entries) {
      const rad = (e.hour.windDirectionDeg * Math.PI) / 180;
      const w = e.weight / totalWeight;
      sinSum += Math.sin(rad) * w;
      cosSum += Math.cos(rad) * w;
    }
    const windDir = ((Math.atan2(sinSum, cosSum) * 180) / Math.PI + 360) % 360;

    const tempC = wAvg((h) => h.tempC);
    const wetBulbC = wAvg((h) => h.wetBulbC);
    const windKmh = wAvg((h) => h.windKmh);
    const windGustKmh = wAvg((h) => h.windGustKmh);
    const precipMm = wAvg((h) => h.precipMm);
    const rainMm = wAvg((h) => h.rainMm);
    const snowCm = wAvg((h) => h.snowCm);
    const snowCmConservative = wAvg((h) => h.snowCmConservative);
    const slr = wAvg((h) => h.slr);
    const freezingLevelM = wAvg((h) => h.freezingLevelM);
    const snowLineM = wAvg((h) => h.snowLineM);
    const cloudCoverPct = wAvg((h) => h.cloudCoverPct);
    const humidityPct = wAvg((h) => h.humidityPct);
    const lapseRateCPerKm = wAvg((h) => h.lapseRateCPerKm);

    const snowFrac = computeSnowFraction(wetBulbC);
    let precipType: ModeledHour["precipType"] = "none";
    if (precipMm >= 0.15) {
      if (snowFrac >= 0.75) precipType = "snow";
      else if (snowFrac <= 0.25) precipType = "rain";
      else precipType = "mixed";
    }

    blended.push({
      time,
      elevationM: entries[0].hour.elevationM,
      tempC: round1(tempC),
      wetBulbC: round1(wetBulbC),
      windChillC: round1(computeWindChillC(tempC, windKmh)),
      humidityPct: round0(humidityPct),
      precipMm: round1(precipMm),
      rainMm: round1(rainMm),
      snowCm: round1(snowCm),
      snowCmConservative: round1(snowCmConservative),
      slr: round1(slr),
      freezingLevelM: round0(freezingLevelM),
      snowLineM: round0(snowLineM),
      lapseRateCPerKm: round1(lapseRateCPerKm),
      windKmh: round1(windKmh),
      windGustKmh: round1(windGustKmh),
      windDirectionDeg: round0(windDir),
      cloudCoverPct: round0(cloudCoverPct),
      weatherCode: entries[0].hour.weatherCode,
      precipType,
    });
  }

  return blended;
}

export function classifyCondition(
  snowCm: number,
  rainMm: number,
  avgTempC: number,
  avgSlr: number,
  cloudCoverPct: number
): SnowConditionBadge {
  if (snowCm >= 1.5 && rainMm < 1.0) {
    if (avgTempC <= -6 && avgSlr >= 12) return "Blower Powder";
    if (avgTempC <= -2 && avgSlr >= 9.5) return "Dry Powder";
    if (avgTempC <= 0.5) return "Fresh Snow";
    return "Heavy Snow";
  }
  if (snowCm >= 0.5 && rainMm >= 1.0) return "Mixed / Sleet";
  if (rainMm >= 1.0) return "Rain";
  if (snowCm >= 0.4) return "Fresh Snow";
  if (cloudCoverPct <= 25) return "Bluebird";
  if (cloudCoverPct <= 65) return "Partly Cloudy";
  return "Overcast";
}

function summarizePeriod(
  snowCm: number,
  rainMm: number,
  condition: SnowConditionBadge
): string {
  if (snowCm >= 15) return `Heavy dump (${round0(snowCm)} cm)`;
  if (snowCm >= 6) return `Mod snow (${round0(snowCm)} cm)`;
  if (snowCm >= 1.5) return `Light snow (${round1(snowCm)} cm)`;
  if (rainMm >= 2) return `Rain (${round1(rainMm)} mm)`;
  return condition;
}

/**
 * Returns the current JST hour string "YYYY-MM-DDTHH:00"
 */
export function getCurrentJstHourIso(now: Date = new Date()): string {
  const jstMs = now.getTime() + 9 * 3600 * 1000;
  const jst = new Date(jstMs);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  const hh = String(jst.getUTCHours()).padStart(2, "0");
  return `${y}-${m}-${d}T${hh}:00`;
}

function addDaysToYmd(ymd: string, deltaDays: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
}

function getDayOfWeek(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return DAY_NAMES[dt.getUTCDay()];
}

function sumRange(
  hours: ModeledHour[],
  startIdx: number,
  count: number,
  getter: (h: ModeledHour) => number
): number {
  let sum = 0;
  const end = Math.min(hours.length, startIdx + count);
  for (let i = startIdx; i < end; i++) {
    sum += getter(hours[i]);
  }
  return round1(sum);
}

const THREE_HOUR_SLOTS: readonly ThreeHourSlot[] = [
  "00h",
  "03h",
  "06h",
  "09h",
  "12h",
  "15h",
  "18h",
  "21h",
];

function aggregateHourSlice<TSlot extends string>(
  date: string,
  slot: TSlot,
  label: string,
  slice: ModeledHour[]
): PeriodForecast<TSlot> {
  const snowCm = round1(slice.reduce((s, x) => s + x.snowCm, 0));
  const snowCmConservative = round1(
    slice.reduce((s, x) => s + x.snowCmConservative, 0)
  );
  const rainMm = round1(slice.reduce((s, x) => s + x.rainMm, 0));
  const precipMm = round1(slice.reduce((s, x) => s + x.precipMm, 0));
  const tempMinC = round1(Math.min(...slice.map((x) => x.tempC)));
  const tempMaxC = round1(Math.max(...slice.map((x) => x.tempC)));
  const tempAvgC = slice.reduce((s, x) => s + x.tempC, 0) / slice.length;
  const windChillMinC = round1(Math.min(...slice.map((x) => x.windChillC)));
  const freezingLevelMinM = round0(
    Math.min(...slice.map((x) => x.freezingLevelM))
  );
  const freezingLevelMaxM = round0(
    Math.max(...slice.map((x) => x.freezingLevelM))
  );
  const snowLineMinM = round0(Math.min(...slice.map((x) => x.snowLineM)));
  const snowLineMaxM = round0(Math.max(...slice.map((x) => x.snowLineM)));
  const windAvgKmh = round1(
    slice.reduce((s, x) => s + x.windKmh, 0) / slice.length
  );
  const windMaxGustKmh = round1(Math.max(...slice.map((x) => x.windGustKmh)));
  const cloudCoverPct = round0(
    slice.reduce((s, x) => s + x.cloudCoverPct, 0) / slice.length
  );
  const avgSlr = round1(
    slice.reduce((s, x) => s + x.slr, 0) / slice.length
  );

  let sinS = 0;
  let cosS = 0;
  for (const x of slice) {
    const rad = (x.windDirectionDeg * Math.PI) / 180;
    sinS += Math.sin(rad);
    cosS += Math.cos(rad);
  }
  const windDirectionDeg = round0(
    ((Math.atan2(sinS, cosS) * 180) / Math.PI + 360) % 360
  );

  const condition = classifyCondition(
    snowCm,
    rainMm,
    tempAvgC,
    avgSlr,
    cloudCoverPct
  );

  return {
    date,
    slot,
    label,
    snowCm,
    snowCmConservative,
    rainMm,
    precipMm,
    tempMinC,
    tempMaxC,
    windChillMinC,
    freezingLevelMinM,
    freezingLevelMaxM,
    snowLineMinM,
    snowLineMaxM,
    windAvgKmh,
    windMaxGustKmh,
    windDirectionDeg,
    windCardinal: degreesToCardinal(windDirectionDeg),
    cloudCoverPct,
    avgSlr,
    condition,
    summary: summarizePeriod(snowCm, rainMm, condition),
  };
}

/**
 * Aggregate an hourly series into a complete ElevationBandForecast with
 * Snow-Forecast-style AM / PM / Night slots, expandable 3-hour blocks for all days,
 * and rolling 12h/24h/48h/72h/7d totals.
 */
export function buildElevationBandForecast(
  band: ElevationBandKey,
  label: string,
  elevationM: number,
  hours: ModeledHour[],
  now: Date = new Date(),
  includeHourly = false
): ElevationBandForecast {
  const currentHourIso = getCurrentJstHourIso(now);
  let startIdx = hours.findIndex((h) => h.time >= currentHourIso);
  if (startIdx < 0) startIdx = 0;

  const currentHour = hours[startIdx] ?? hours[0];
  const currentCondition = classifyCondition(
    currentHour.snowCm * 3,
    currentHour.rainMm * 3,
    currentHour.tempC,
    currentHour.slr,
    currentHour.cloudCoverPct
  );

  // Rolling totals from current hour forward
  const totals = {
    next12hSnowCm: sumRange(hours, startIdx, 12, (h) => h.snowCm),
    next24hSnowCm: sumRange(hours, startIdx, 24, (h) => h.snowCm),
    next48hSnowCm: sumRange(hours, startIdx, 48, (h) => h.snowCm),
    next72hSnowCm: sumRange(hours, startIdx, 72, (h) => h.snowCm),
    next7dSnowCm: sumRange(hours, startIdx, 168, (h) => h.snowCm),
    next24hSnowCmConservative: sumRange(hours, startIdx, 24, (h) => h.snowCmConservative),
    next72hSnowCmConservative: sumRange(hours, startIdx, 72, (h) => h.snowCmConservative),
    next7dSnowCmConservative: sumRange(hours, startIdx, 168, (h) => h.snowCmConservative),
    next24hRainMm: sumRange(hours, startIdx, 24, (h) => h.rainMm),
    next72hRainMm: sumRange(hours, startIdx, 72, (h) => h.rainMm),
  };

  // Group into Snow-Forecast-style AM (06-11), PM (12-17), Night (18-05 next day)
  // and 3-hour slots (00h, 03h, 06h, 09h, 12h, 15h, 18h, 21h) for every day
  const bucketMap = new Map<string, ModeledHour[]>();
  const threeHourMap = new Map<string, ModeledHour[]>();
  const todayYmd = currentHourIso.slice(0, 10);
  const currentThreeHourFloor = Math.floor(Number(currentHourIso.slice(11, 13)) / 3) * 3;

  for (const h of hours) {
    const datePart = h.time.slice(0, 10);
    const hourNum = Number(h.time.slice(11, 13));

    // 3-hour bucket (calendar JST day; skip elapsed 3h blocks on today)
    if (datePart > todayYmd || (datePart === todayYmd && hourNum >= currentThreeHourFloor)) {
      const slotIdx = Math.floor(hourNum / 3);
      const threeSlot = THREE_HOUR_SLOTS[slotIdx];
      const tKey = `${datePart}|${threeSlot}`;
      const tList = threeHourMap.get(tKey);
      if (tList) tList.push(h);
      else threeHourMap.set(tKey, [h]);
    }

    let bucketDate = datePart;
    let slot: PeriodSlot;
    if (hourNum >= 6 && hourNum <= 11) {
      slot = "AM";
    } else if (hourNum >= 12 && hourNum <= 17) {
      slot = "PM";
    } else if (hourNum >= 18) {
      slot = "Night";
    } else {
      // 00..05 belongs to previous evening's Night slot
      bucketDate = addDaysToYmd(datePart, -1);
      slot = "Night";
    }

    if (bucketDate < todayYmd) continue;
    const key = `${bucketDate}|${slot}`;
    const list = bucketMap.get(key);
    if (list) list.push(h);
    else bucketMap.set(key, [h]);
  }

  const uniqueDates = Array.from(
    new Set(Array.from(bucketMap.keys()).map((k) => k.split("|")[0]))
  )
    .sort()
    .slice(0, 7);

  const days: DailyForecast[] = uniqueDates.map((date) => {
    const periods: PeriodForecast[] = [];
    for (const slot of ["AM", "PM", "Night"] as const) {
      const slice = bucketMap.get(`${date}|${slot}`);
      if (!slice || slice.length === 0) continue;
      periods.push(aggregateHourSlice(date, slot, slot, slice));
    }

    const threeHourly: ThreeHourForecast[] = [];
    for (const slot of THREE_HOUR_SLOTS) {
      const slice = threeHourMap.get(`${date}|${slot}`);
      if (!slice || slice.length === 0) continue;
      const label3h = `${slot.slice(0, 2)}:00`;
      threeHourly.push(aggregateHourSlice(date, slot, label3h, slice));
    }

    const daySnow = round1(periods.reduce((s, p) => s + p.snowCm, 0));
    const daySnowCons = round1(
      periods.reduce((s, p) => s + p.snowCmConservative, 0)
    );
    const dayRain = round1(periods.reduce((s, p) => s + p.rainMm, 0));
    const dayTempMin =
      periods.length > 0 ? Math.min(...periods.map((p) => p.tempMinC)) : 0;
    const dayTempMax =
      periods.length > 0 ? Math.max(...periods.map((p) => p.tempMaxC)) : 0;
    const dayFlMin =
      periods.length > 0
        ? Math.min(...periods.map((p) => p.freezingLevelMinM))
        : 0;
    const dayFlMax =
      periods.length > 0
        ? Math.max(...periods.map((p) => p.freezingLevelMaxM))
        : 0;
    const dayWindMax =
      periods.length > 0 ? Math.max(...periods.map((p) => p.windAvgKmh)) : 0;
    const avgCloud =
      periods.length > 0
        ? periods.reduce((s, p) => s + p.cloudCoverPct, 0) / periods.length
        : 50;
    const avgSlr =
      periods.length > 0
        ? periods.reduce((s, p) => s + p.avgSlr, 0) / periods.length
        : 10;

    return {
      date,
      dayOfWeek: getDayOfWeek(date),
      snowCm: daySnow,
      snowCmConservative: daySnowCons,
      rainMm: dayRain,
      tempMinC: round1(dayTempMin),
      tempMaxC: round1(dayTempMax),
      freezingLevelMinM: dayFlMin,
      freezingLevelMaxM: dayFlMax,
      windMaxKmh: round1(dayWindMax),
      condition: classifyCondition(
        daySnow,
        dayRain,
        (dayTempMin + dayTempMax) / 2,
        avgSlr,
        avgCloud
      ),
      periods,
      threeHourly,
    };
  });

  return {
    band,
    label,
    elevationM,
    current: {
      time: currentHour.time,
      tempC: currentHour.tempC,
      windChillC: currentHour.windChillC,
      freezingLevelM: currentHour.freezingLevelM,
      snowLineM: currentHour.snowLineM,
      windKmh: currentHour.windKmh,
      windGustKmh: currentHour.windGustKmh,
      windCardinal: degreesToCardinal(currentHour.windDirectionDeg),
      cloudCoverPct: currentHour.cloudCoverPct,
      condition: currentCondition,
    },
    totals,
    days,
    ...(includeHourly ? { hourlyNext48h: hours.slice(startIdx, startIdx + 48) } : {}),
  };
}

function buildModelComparison(
  midSeriesByModel: Partial<Record<WeatherModelId, ModeledHour[]>>,
  now: Date
): ModelComparison {
  const currentIso = getCurrentJstHourIso(now);
  const modelsUsed: WeatherModelId[] = [];
  const byModel: ModelComparison["byModelMidElevation"] = {
    jma_msm: { available: false, next24hSnowCm: null, next72hSnowCm: null, next7dSnowCm: null },
    ecmwf: { available: false, next24hSnowCm: null, next72hSnowCm: null, next7dSnowCm: null },
    gfs: { available: false, next24hSnowCm: null, next72hSnowCm: null, next7dSnowCm: null },
  };

  const totals24: number[] = [];

  for (const model of ["jma_msm", "ecmwf", "gfs"] as const) {
    const arr = midSeriesByModel[model];
    if (!arr || arr.length === 0) continue;
    modelsUsed.push(model);
    let idx = arr.findIndex((h) => h.time >= currentIso);
    if (idx < 0) idx = 0;

    const n24 = sumRange(arr, idx, 24, (h) => h.snowCm);
    const n72 = sumRange(arr, idx, 72, (h) => h.snowCm);
    const n7d = model === "jma_msm" ? null : sumRange(arr, idx, 168, (h) => h.snowCm);

    byModel[model] = {
      available: true,
      next24hSnowCm: n24,
      next72hSnowCm: n72,
      next7dSnowCm: n7d,
    };
    totals24.push(n24);
  }

  let confidence: ModelComparison["confidence"] = "medium";
  if (totals24.length >= 2) {
    const spread = Math.max(...totals24) - Math.min(...totals24);
    const avg = totals24.reduce((a, b) => a + b, 0) / totals24.length;
    if (spread <= 5 || (avg > 0 && spread / avg <= 0.3)) {
      confidence = "high";
    } else if (spread >= 18 || (avg > 5 && spread / avg >= 0.75)) {
      confidence = "low";
    }
  } else if (totals24.length === 1) {
    confidence = "low";
  }

  return {
    modelsUsed,
    confidence,
    byModelMidElevation: byModel,
  };
}

function buildPowderAlert(
  resort: ResortDefinition,
  mid: ElevationBandForecast,
  top: ElevationBandForecast
): ResortForecast["powderAlert"] {
  const s24 = mid.totals.next24hSnowCm;
  const s72 = mid.totals.next72hSnowCm;
  const top24 = top.totals.next24hSnowCm;
  const top72 = top.totals.next72hSnowCm;

  if (s24 >= 30 || s72 >= 65) {
    return {
      active: true,
      level: "epic",
      headline:
        s24 >= 20
          ? `Deep storm incoming: ${round0(s24)} cm in 24h (${round0(s72)} cm / 72h) at ${resort.shortName} mid-mountain`
          : `Big storm on the horizon: ${round0(s72)} cm over 72h (${round0(top72)} cm up top) at ${resort.shortName}`,
      headlineJa:
        s24 >= 20
          ? `大雪予報：${resort.japaneseName}中腹で24時間 ${round0(s24)} cm（72時間 ${round0(s72)} cm）の見込み`
          : `大雪接近中：${resort.japaneseName}で今後72時間 ${round0(s72)} cm（山頂 ${round0(top72)} cm）の見込み`,
    };
  }
  if (s24 >= 15 || s72 >= 35) {
    return {
      active: true,
      level: "powder",
      headline:
        s24 >= 12
          ? `Powder day shaping up: ${round0(s24)} cm in 24h (${round0(top24)} cm up top)`
          : `Storm building over 72h: ${round0(s72)} cm expected (${round0(top72)} cm up top)`,
      headlineJa:
        s24 >= 12
          ? `パウダー予報：24時間で ${round0(s24)} cm（山頂 ${round0(top24)} cm）の降雪見込み`
          : `降雪接近中：今後72時間で ${round0(s72)} cm（山頂 ${round0(top72)} cm）の降雪見込み`,
    };
  }
  if (s24 >= 5 || s72 >= 15) {
    return {
      active: true,
      level: "fresh",
      headline:
        s24 >= 5
          ? `Fresh refill expected: ${round0(s24)} cm over the next 24h`
          : `Snow on the way: ${round0(s72)} cm expected over the next 72h`,
      headlineJa:
        s24 >= 5
          ? `新雪予報：今後24時間で ${round0(s24)} cm の降雪見込み`
          : `新雪予報：今後72時間で ${round0(s72)} cm の降雪見込み`,
    };
  }
  return {
    active: false,
    level: "none",
    headline:
      mid.current.condition === "Bluebird"
        ? "Clear skies and groomed cruisers"
        : "Quiet pattern with light flurries possible",
    headlineJa:
      mid.current.condition === "Bluebird"
        ? "晴天で視界良好なゲレンデコンディション"
        : "落ち着いた天気・軽い雪の可能性あり",
  };
}

export function buildResortForecast(
  resort: ResortDefinition,
  modelResponses: OpenMeteoModelResponse[],
  options?: {
    customElevationM?: number;
    now?: Date;
    includeHourly?: boolean;
    slrProfile?: SlrProfile;
  }
): ResortForecast {
  const now = options?.now ?? new Date();
  const includeHourly = options?.includeHourly ?? false;
  const slrProfile = options?.slrProfile ?? "madapow";

  const buildBand = (
    band: ElevationBandKey,
    label: string,
    elevationM: number,
    windExposure: number
  ): {
    forecast: ElevationBandForecast;
    byModel: Partial<Record<WeatherModelId, ModeledHour[]>>;
  } => {
    const byModel: Partial<Record<WeatherModelId, ModeledHour[]>> = {};
    for (const resp of modelResponses) {
      byModel[resp.model] = downscaleModelToElevation(
        resp,
        elevationM,
        windExposure,
        slrProfile
      );
    }
    const blended = blendModeledSeries(byModel);
    return {
      forecast: buildElevationBandForecast(
        band,
        label,
        elevationM,
        blended,
        now,
        includeHourly
      ),
      byModel,
    };
  };

  const top = buildBand("top", "Top", resort.elevations.top, 1.25);
  const mid = buildBand("mid", "Mid", resort.elevations.mid, 1.1);
  const base = buildBand("base", "Base", resort.elevations.base, 1.0);

  let custom: ElevationBandForecast | undefined;
  if (
    typeof options?.customElevationM === "number" &&
    Number.isFinite(options.customElevationM) &&
    options.customElevationM >= 0 &&
    options.customElevationM <= 4000
  ) {
    const elev = round0(options.customElevationM);
    custom = buildBand("custom", `Custom (${elev} m)`, elev, 1.05).forecast;
  }

  return {
    resort,
    generatedAt: now.toISOString(),
    timezone: "Asia/Tokyo",
    powderAlert: buildPowderAlert(resort, mid.forecast, top.forecast),
    modelComparison: buildModelComparison(mid.byModel, now),
    bands: {
      top: top.forecast,
      mid: mid.forecast,
      base: base.forecast,
      ...(custom ? { custom } : {}),
    },
  };
}
