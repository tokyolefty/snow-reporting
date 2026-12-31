import { fetchNearbyAmedasObservations } from "./amedas.ts";
import { getCachedCommercialModelsForResort } from "./metNorway.ts";
import {
  blendModeledSeries,
  degreesToCardinal,
  downscaleModelToElevation,
  round1,
  type SlrProfile,
} from "./model.ts";
import { fetchLiveHomeResortStatuses } from "./resortStatus.ts";
import { getResortById } from "./resorts.ts";
import { getCachedRawModelsForResort } from "./service.ts";
import type {
  AmedasObservation,
  LiveResortStatus,
  ModeledHour,
  OpenMeteoModelResponse,
  ResortDefinition,
  WeatherModelId,
} from "./types.ts";

const HISTORY_DAY_PREFIX = "snow:history:day:v1:";
const HISTORY_SEASON_PREFIX = "snow:history:season:v1:";
const MIN_WINDOW_HOURS = 20;

export interface DailyActualsSnapshot {
  capturedAt: string;
  madaraoNewSnow24hCm: number | null;
  madaraoSnowDepthCm: number | null;
  madaraoTempC: number | null;
  madaraoSnowQuality?: string;
  tangramSnowDepthCm: number | null;
  tangramTempC: number | null;
  amedasShinanoSnow24hCm: number | null;
  amedasShinanoDepthCm: number | null;
  amedasNozawaSnow24hCm: number | null;
  amedasNozawaDepthCm: number | null;
  amedasIiyamaSnow24hCm: number | null;
  amedasIiyamaDepthCm: number | null;
  amedasSekiyamaDepthCm: number | null;
}

export interface LeadForecastSnapshot {
  leadDays: 1 | 2 | 3;
  targetDate: string; // YYYY-MM-DD (JST morning 08:00 stake date)
  windowStartJst: string; // YYYY-MM-DDT08:00
  windowEndJst: string; // YYYY-MM-DDT08:00
  commercialDataSource:
    | "ecmwf_ifs_gfs_ensemble"
    | "met_norway_fallback"
    | "unavailable";
  commercialCycles?: Record<string, string>;
  commercialCoveredHours: number;
  personalCoveredHours: number;
  // Commercial @ Madarao Mid (1,130 m)
  commercialBlendCm: number | null; // 67% ECMWF / 33% GFS, settled SLR
  commercialEcmwfCm: number | null; // ECMWF Open Data, settled SLR
  commercialGfsCm: number | null; // NOAA GFS, settled SLR
  commercialEcmwfMadapowCm: number | null; // ECMWF Open Data, madapow SLR
  commercialGfsMadapowCm: number | null; // NOAA GFS, madapow SLR
  commercial5050Cm: number | null; // Shadow 50% ECMWF / 50% GFS, settled SLR
  commercial8to1Cm: number | null; // Conservative 8:1 baseline
  commercialPrecipMm: number | null;
  commercialBaseCm: number | null; // Madarao Base (910 m), settled SLR
  // Personal @ Madarao Mid (1,130 m, madapow SLR)
  personalBlendCm: number | null; // 55% JMA / 30% ECMWF / 15% GFS
  personalJmaCm: number | null;
  personalEcmwfCm: number | null;
  personalGfsCm: number | null;
  personal8to1Cm: number | null;
  personalPrecipMm: number | null;
  personalBaseCm: number | null; // Madarao Base (910 m), madapow SLR
  // Regime diagnostics @ Madarao Mid (1,130 m)
  avgTempC: number | null;
  avgWindKmh: number | null;
  windCardinal: string | null;
  avgSlrSettled: number | null;
  avgSlrMadapow: number | null;
}

export interface DailyVerificationSnapshot {
  date: string; // YYYY-MM-DD (JST)
  season: string; // e.g. "2026-27"
  createdAt: string;
  updatedAt: string;
  actuals: DailyActualsSnapshot;
  forecastsIssued: LeadForecastSnapshot[];
}

export interface SeasonHistoryEnvelope {
  season: string;
  updatedAt: string;
  days: Record<string, DailyVerificationSnapshot>;
}

export interface VerifiedDayRecord {
  date: string;
  actuals: DailyActualsSnapshot;
  lead24h: LeadForecastSnapshot | null;
  lead48h: LeadForecastSnapshot | null;
  lead72h: LeadForecastSnapshot | null;
}

export interface ModelAccuracyStats {
  daysMatched: number;
  stormDaysMatched: number; // actual >= 5 cm
  actualSumCm: number;
  forecastSumCm: number;
  maeCm: number | null;
  meanBiasCm: number | null; // avg(forecast - actual); negative = under-predicting
  ratioSum: number | null; // forecastSum / actualSum
  stormMaeCm: number | null;
  stormRatioSum: number | null;
}

export type TrackedModelKey =
  | "commercialBlendCm"
  | "commercial5050Cm"
  | "commercialEcmwfCm"
  | "commercialGfsCm"
  | "commercialEcmwfMadapowCm"
  | "commercialGfsMadapowCm"
  | "commercial8to1Cm"
  | "commercialBaseCm"
  | "personalBlendCm"
  | "personalJmaCm"
  | "personalEcmwfCm"
  | "personalGfsCm"
  | "personal8to1Cm"
  | "personalBaseCm";

export interface LeadScorecard {
  againstMadarao24h: Record<TrackedModelKey, ModelAccuracyStats>;
  againstShinanoAmedas24h: Record<TrackedModelKey, ModelAccuracyStats>;
  byWindRegimeMadarao24h: {
    nwLakeEffect: Record<"commercialBlendCm" | "commercialEcmwfCm" | "commercialGfsCm" | "personalBlendCm", ModelAccuracyStats>;
    otherWinds: Record<"commercialBlendCm" | "commercialEcmwfCm" | "commercialGfsCm" | "personalBlendCm", ModelAccuracyStats>;
  };
}

export interface VerificationReport {
  season: string;
  generatedAt: string;
  snapshotCount: number;
  verifiedDayCount: number;
  scorecards: {
    lead24h: LeadScorecard;
    lead48h: LeadScorecard;
    lead72h: LeadScorecard;
  };
  verifiedDays: VerifiedDayRecord[];
}

const TRACKED_MODEL_KEYS: readonly TrackedModelKey[] = [
  "commercialBlendCm",
  "commercial5050Cm",
  "commercialEcmwfCm",
  "commercialGfsCm",
  "commercialEcmwfMadapowCm",
  "commercialGfsMadapowCm",
  "commercial8to1Cm",
  "commercialBaseCm",
  "personalBlendCm",
  "personalJmaCm",
  "personalEcmwfCm",
  "personalGfsCm",
  "personal8to1Cm",
  "personalBaseCm",
] as const;

const NW_WIND_CARDINALS = new Set(["W", "WNW", "NW", "NNW", "N"]);

export function formatJstDate(date: Date): string {
  const jst = new Date(date.getTime() + 9 * 3600 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getJstHour(date: Date): number {
  const jst = new Date(date.getTime() + 9 * 3600 * 1000);
  return jst.getUTCHours();
}

export function addDaysToIsoDate(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function getSeasonForDate(isoDate: string): string {
  const [y, m] = isoDate.split("-").map(Number);
  if (m >= 7) {
    return `${y}-${String((y + 1) % 100).padStart(2, "0")}`;
  }
  return `${y - 1}-${String(y % 100).padStart(2, "0")}`;
}

function summarizeWindow(
  hours: ModeledHour[] | undefined,
  windowStartJst: string,
  windowEndJst: string
): {
  count: number;
  snowCm: number | null;
  snowCmConservative: number | null;
  precipMm: number | null;
  avgTempC: number | null;
  avgWindKmh: number | null;
  windCardinal: string | null;
  avgSlr: number | null;
} {
  if (!hours || hours.length === 0) {
    return {
      count: 0,
      snowCm: null,
      snowCmConservative: null,
      precipMm: null,
      avgTempC: null,
      avgWindKmh: null,
      windCardinal: null,
      avgSlr: null,
    };
  }

  const slice = hours.filter(
    (h) => h.time >= windowStartJst && h.time < windowEndJst
  );
  const count = slice.length;
  if (count < MIN_WINDOW_HOURS) {
    return {
      count,
      snowCm: null,
      snowCmConservative: null,
      precipMm: null,
      avgTempC: null,
      avgWindKmh: null,
      windCardinal: null,
      avgSlr: null,
    };
  }

  let snow = 0;
  let snowCons = 0;
  let precip = 0;
  let tempSum = 0;
  let windSum = 0;
  let slrSum = 0;
  let sinSum = 0;
  let cosSum = 0;
  // Weight wind direction slightly toward snowing hours when snow falls
  let dirWeightSum = 0;

  for (const h of slice) {
    snow += h.snowCm;
    snowCons += h.snowCmConservative;
    precip += h.precipMm;
    tempSum += h.tempC;
    windSum += h.windKmh;
    slrSum += h.slr;
    const w = h.precipMm > 0.2 ? 1 + h.precipMm : 1;
    const rad = (h.windDirectionDeg * Math.PI) / 180;
    sinSum += Math.sin(rad) * w;
    cosSum += Math.cos(rad) * w;
    dirWeightSum += w;
  }

  const windDirDeg =
    dirWeightSum > 0
      ? ((Math.atan2(sinSum, cosSum) * 180) / Math.PI + 360) % 360
      : 315;

  return {
    count,
    snowCm: round1(snow),
    snowCmConservative: round1(snowCons),
    precipMm: round1(precip),
    avgTempC: round1(tempSum / count),
    avgWindKmh: round1(windSum / count),
    windCardinal: degreesToCardinal(windDirDeg),
    avgSlr: round1(slrSum / count),
  };
}

function downscaleMap(
  models: OpenMeteoModelResponse[],
  elevationM: number,
  windExposure: number,
  slrProfile: SlrProfile
): Partial<Record<WeatherModelId, ModeledHour[]>> {
  const out: Partial<Record<WeatherModelId, ModeledHour[]>> = {};
  for (const m of models) {
    out[m.model] = downscaleModelToElevation(
      m,
      elevationM,
      windExposure,
      slrProfile
    );
  }
  return out;
}

/**
 * Extracts forward +24h, +48h, and +72h snow-stake window forecasts ([08:00 JST -> 08:00 JST))
 * for both our Commercial and Personal models, including standalone per-model breakdowns.
 */
export function extractLeadForecastSnapshots(
  resort: ResortDefinition,
  issueDateJst: string,
  personalModels: OpenMeteoModelResponse[],
  commercialModels: OpenMeteoModelResponse[],
  commercialMeta: {
    dataSource:
      | "ecmwf_ifs_gfs_ensemble"
      | "met_norway_fallback"
      | "unavailable";
    cycles?: Record<string, string>;
  }
): LeadForecastSnapshot[] {
  const midElev = resort.elevations.mid;
  const baseElev = resort.elevations.base;

  // Downscale commercial models (settled + madapow for SLR isolation + base)
  const commMidSettledMap = downscaleMap(commercialModels, midElev, 1.0, "settled");
  const commMidMadapowMap = downscaleMap(commercialModels, midElev, 1.0, "madapow");
  const commBaseSettledMap = downscaleMap(commercialModels, baseElev, 0.85, "settled");
  const commMidBlend = blendModeledSeries(commMidSettledMap);
  const commBaseBlend = blendModeledSeries(commBaseSettledMap);

  // Downscale personal models (madapow + base)
  const persMidMap = downscaleMap(personalModels, midElev, 1.0, "madapow");
  const persBaseMap = downscaleMap(personalModels, baseElev, 0.85, "madapow");
  const persMidBlend = blendModeledSeries(persMidMap);
  const persBaseBlend = blendModeledSeries(persBaseMap);

  const leads: Array<1 | 2 | 3> = [1, 2, 3];
  return leads.map((leadDays) => {
    const targetDate = addDaysToIsoDate(issueDateJst, leadDays);
    const prevDate = addDaysToIsoDate(targetDate, -1);
    const windowStartJst = `${prevDate}T08:00`;
    const windowEndJst = `${targetDate}T08:00`;

    const cBlend = summarizeWindow(commMidBlend, windowStartJst, windowEndJst);
    const cEcmwf = summarizeWindow(commMidSettledMap.ecmwf, windowStartJst, windowEndJst);
    const cGfs = summarizeWindow(commMidSettledMap.gfs, windowStartJst, windowEndJst);
    const cEcmwfMada = summarizeWindow(commMidMadapowMap.ecmwf, windowStartJst, windowEndJst);
    const cGfsMada = summarizeWindow(commMidMadapowMap.gfs, windowStartJst, windowEndJst);
    const cBase = summarizeWindow(commBaseBlend, windowStartJst, windowEndJst);

    const pBlend = summarizeWindow(persMidBlend, windowStartJst, windowEndJst);
    const pJma = summarizeWindow(persMidMap.jma_msm, windowStartJst, windowEndJst);
    const pEcmwf = summarizeWindow(persMidMap.ecmwf, windowStartJst, windowEndJst);
    const pGfs = summarizeWindow(persMidMap.gfs, windowStartJst, windowEndJst);
    const pBase = summarizeWindow(persBaseBlend, windowStartJst, windowEndJst);

    const commercial5050Cm =
      cEcmwf.snowCm !== null && cGfs.snowCm !== null
        ? round1((cEcmwf.snowCm + cGfs.snowCm) / 2)
        : cBlend.snowCm;

    // Prefer commercial ensemble diagnostics when available, else personal blend
    const diag = cBlend.count >= MIN_WINDOW_HOURS ? cBlend : pBlend;

    return {
      leadDays,
      targetDate,
      windowStartJst,
      windowEndJst,
      commercialDataSource:
        cBlend.count >= MIN_WINDOW_HOURS
          ? commercialMeta.dataSource
          : "unavailable",
      ...(commercialMeta.cycles ? { commercialCycles: commercialMeta.cycles } : {}),
      commercialCoveredHours: cBlend.count,
      personalCoveredHours: pBlend.count,
      commercialBlendCm: cBlend.snowCm,
      commercialEcmwfCm: cEcmwf.snowCm,
      commercialGfsCm: cGfs.snowCm,
      commercialEcmwfMadapowCm: cEcmwfMada.snowCm,
      commercialGfsMadapowCm: cGfsMada.snowCm,
      commercial5050Cm,
      commercial8to1Cm: cBlend.snowCmConservative,
      commercialPrecipMm: cBlend.precipMm,
      commercialBaseCm: cBase.snowCm,
      personalBlendCm: pBlend.snowCm,
      personalJmaCm: pJma.snowCm,
      personalEcmwfCm: pEcmwf.snowCm,
      personalGfsCm: pGfs.snowCm,
      personal8to1Cm: pBlend.snowCmConservative,
      personalPrecipMm: pBlend.precipMm,
      personalBaseCm: pBase.snowCm,
      avgTempC: diag.avgTempC,
      avgWindKmh: diag.avgWindKmh,
      windCardinal: diag.windCardinal,
      avgSlrSettled: cBlend.avgSlr,
      avgSlrMadapow: pBlend.avgSlr,
    };
  });
}

export function buildActualsSnapshot(
  statuses: Record<string, LiveResortStatus>,
  observations: AmedasObservation[],
  now: Date
): DailyActualsSnapshot {
  const madarao = statuses.madarao;
  const tangram = statuses.tangram;
  const byStation = new Map(observations.map((o) => [o.stationId, o]));

  const shinano = byStation.get("48061");
  const nozawa = byStation.get("48031");
  const iiyama = byStation.get("48066");
  const sekiyama = byStation.get("54816");

  return {
    capturedAt: now.toISOString(),
    madaraoNewSnow24hCm: madarao?.reportedNewSnow24hCm ?? null,
    madaraoSnowDepthCm: madarao?.reportedSnowDepthCm ?? null,
    madaraoTempC: madarao?.reportedTempC ?? null,
    ...(madarao?.snowQuality ? { madaraoSnowQuality: madarao.snowQuality } : {}),
    tangramSnowDepthCm: tangram?.reportedSnowDepthCm ?? null,
    tangramTempC: tangram?.reportedTempC ?? null,
    amedasShinanoSnow24hCm: shinano?.snow24hCm ?? null,
    amedasShinanoDepthCm: shinano?.snowDepthCm ?? null,
    amedasNozawaSnow24hCm: nozawa?.snow24hCm ?? null,
    amedasNozawaDepthCm: nozawa?.snowDepthCm ?? null,
    amedasIiyamaSnow24hCm: iiyama?.snow24hCm ?? null,
    amedasIiyamaDepthCm: iiyama?.snowDepthCm ?? null,
    amedasSekiyamaDepthCm: sekiyama?.snowDepthCm ?? null,
  };
}

function computeStats(
  pairs: Array<{ forecast: number; actual: number }>
): ModelAccuracyStats {
  const n = pairs.length;
  if (n === 0) {
    return {
      daysMatched: 0,
      stormDaysMatched: 0,
      actualSumCm: 0,
      forecastSumCm: 0,
      maeCm: null,
      meanBiasCm: null,
      ratioSum: null,
      stormMaeCm: null,
      stormRatioSum: null,
    };
  }

  let actualSum = 0;
  let forecastSum = 0;
  let absErrSum = 0;
  let signedErrSum = 0;

  let stormCount = 0;
  let stormActualSum = 0;
  let stormForecastSum = 0;
  let stormAbsErrSum = 0;

  for (const { forecast, actual } of pairs) {
    actualSum += actual;
    forecastSum += forecast;
    const err = forecast - actual;
    absErrSum += Math.abs(err);
    signedErrSum += err;

    if (actual >= 5) {
      stormCount++;
      stormActualSum += actual;
      stormForecastSum += forecast;
      stormAbsErrSum += Math.abs(err);
    }
  }

  const round2 = (v: number) => Math.round(v * 100) / 100;

  return {
    daysMatched: n,
    stormDaysMatched: stormCount,
    actualSumCm: round1(actualSum),
    forecastSumCm: round1(forecastSum),
    maeCm: round1(absErrSum / n),
    meanBiasCm: round1(signedErrSum / n),
    ratioSum: actualSum > 0 ? round2(forecastSum / actualSum) : null,
    stormMaeCm: stormCount > 0 ? round1(stormAbsErrSum / stormCount) : null,
    stormRatioSum:
      stormCount > 0 && stormActualSum > 0
        ? round2(stormForecastSum / stormActualSum)
        : null,
  };
}

function buildLeadScorecard(
  verifiedDays: VerifiedDayRecord[],
  leadKey: "lead24h" | "lead48h" | "lead72h"
): LeadScorecard {
  const againstMadarao24h = {} as Record<TrackedModelKey, ModelAccuracyStats>;
  const againstShinanoAmedas24h = {} as Record<TrackedModelKey, ModelAccuracyStats>;

  for (const key of TRACKED_MODEL_KEYS) {
    const madaraoPairs: Array<{ forecast: number; actual: number }> = [];
    const shinanoPairs: Array<{ forecast: number; actual: number }> = [];

    for (const row of verifiedDays) {
      const fc = row[leadKey];
      const fVal = fc?.[key];
      if (typeof fVal !== "number") continue;

      if (typeof row.actuals.madaraoNewSnow24hCm === "number") {
        madaraoPairs.push({ forecast: fVal, actual: row.actuals.madaraoNewSnow24hCm });
      }
      if (typeof row.actuals.amedasShinanoSnow24hCm === "number") {
        shinanoPairs.push({ forecast: fVal, actual: row.actuals.amedasShinanoSnow24hCm });
      }
    }

    againstMadarao24h[key] = computeStats(madaraoPairs);
    againstShinanoAmedas24h[key] = computeStats(shinanoPairs);
  }

  const regimeKeys = [
    "commercialBlendCm",
    "commercialEcmwfCm",
    "commercialGfsCm",
    "personalBlendCm",
  ] as const;

  const nwLakeEffect = {} as LeadScorecard["byWindRegimeMadarao24h"]["nwLakeEffect"];
  const otherWinds = {} as LeadScorecard["byWindRegimeMadarao24h"]["otherWinds"];

  for (const key of regimeKeys) {
    const nwPairs: Array<{ forecast: number; actual: number }> = [];
    const otherPairs: Array<{ forecast: number; actual: number }> = [];

    for (const row of verifiedDays) {
      const fc = row[leadKey];
      const fVal = fc?.[key];
      const actual = row.actuals.madaraoNewSnow24hCm;
      if (typeof fVal !== "number" || typeof actual !== "number") continue;

      if (fc?.windCardinal && NW_WIND_CARDINALS.has(fc.windCardinal)) {
        nwPairs.push({ forecast: fVal, actual });
      } else {
        otherPairs.push({ forecast: fVal, actual });
      }
    }

    nwLakeEffect[key] = computeStats(nwPairs);
    otherWinds[key] = computeStats(otherPairs);
  }

  return {
    againstMadarao24h,
    againstShinanoAmedas24h,
    byWindRegimeMadarao24h: {
      nwLakeEffect,
      otherWinds,
    },
  };
}

/**
 * Matches historical issued forecasts against subsequent actuals by target date
 * (zero hindsight leakage) and computes season-to-date verification scorecards.
 */
export function buildVerificationReport(
  envelope: SeasonHistoryEnvelope,
  now: Date = new Date()
): VerificationReport {
  const sortedDates = Object.keys(envelope.days).sort();

  const findLead = (
    targetDate: string,
    leadDays: 1 | 2 | 3
  ): LeadForecastSnapshot | null => {
    const issueDate = addDaysToIsoDate(targetDate, -leadDays);
    const issueSnap = envelope.days[issueDate];
    if (!issueSnap) return null;
    return (
      issueSnap.forecastsIssued.find(
        (f) => f.leadDays === leadDays && f.targetDate === targetDate
      ) ?? null
    );
  };

  const verifiedDays: VerifiedDayRecord[] = sortedDates.map((date) => ({
    date,
    actuals: envelope.days[date].actuals,
    lead24h: findLead(date, 1),
    lead48h: findLead(date, 2),
    lead72h: findLead(date, 3),
  }));

  const verifiedDayCount = verifiedDays.filter(
    (d) =>
      d.lead24h !== null &&
      (d.actuals.madaraoNewSnow24hCm !== null ||
        d.actuals.amedasShinanoSnow24hCm !== null)
  ).length;

  return {
    season: envelope.season,
    generatedAt: now.toISOString(),
    snapshotCount: sortedDates.length,
    verifiedDayCount,
    scorecards: {
      lead24h: buildLeadScorecard(verifiedDays, "lead24h"),
      lead48h: buildLeadScorecard(verifiedDays, "lead48h"),
      lead72h: buildLeadScorecard(verifiedDays, "lead72h"),
    },
    verifiedDays,
  };
}

function csvCell(val: string | number | null | undefined): string {
  if (val === null || val === undefined) return "";
  const str = String(val);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Formats the season verification table as a flat spreadsheet/Pandas-ready CSV.
 */
export function formatVerificationCsv(report: VerificationReport): string {
  const headers = [
    "date_jst",
    // Actuals recorded at 08:00 JST on date_jst
    "actual_madarao_24h_cm",
    "actual_madarao_depth_cm",
    "actual_madarao_temp_c",
    "actual_tangram_depth_cm",
    "actual_shinano_24h_cm",
    "actual_shinano_depth_cm",
    "actual_nozawa_24h_cm",
    "actual_iiyama_24h_cm",
    "actual_sekiyama_depth_cm",
    // 24h lead forecasts (issued previous morning at 08:15 JST)
    "fc24_comm_source",
    "fc24_comm_blend_cm",
    "fc24_comm_5050_cm",
    "fc24_comm_ecmwf_cm",
    "fc24_comm_gfs_cm",
    "fc24_comm_ecmwf_madapow_cm",
    "fc24_comm_gfs_madapow_cm",
    "fc24_comm_8to1_cm",
    "fc24_comm_base_cm",
    "fc24_comm_precip_mm",
    "fc24_pers_blend_cm",
    "fc24_pers_jma_cm",
    "fc24_pers_ecmwf_cm",
    "fc24_pers_gfs_cm",
    "fc24_pers_8to1_cm",
    "fc24_pers_precip_mm",
    "fc24_avg_temp_c",
    "fc24_avg_wind_kmh",
    "fc24_wind_cardinal",
    "fc24_avg_slr_settled",
    "fc24_avg_slr_madapow",
    // Signed 24h errors (forecast - actual Madarao 24h)
    "err24_comm_blend_cm",
    "err24_pers_blend_cm",
    // 48h and 72h lead headline forecasts
    "fc48_comm_blend_cm",
    "fc48_comm_ecmwf_cm",
    "fc48_comm_gfs_cm",
    "fc48_pers_blend_cm",
    "fc48_pers_jma_cm",
    "fc72_comm_blend_cm",
    "fc72_comm_ecmwf_cm",
    "fc72_comm_gfs_cm",
    "fc72_pers_blend_cm",
  ];

  const lines: string[] = [headers.join(",")];

  for (const row of report.verifiedDays) {
    const a = row.actuals;
    const f24 = row.lead24h;
    const f48 = row.lead48h;
    const f72 = row.lead72h;

    const errComm =
      a.madaraoNewSnow24hCm !== null && f24?.commercialBlendCm !== null && f24?.commercialBlendCm !== undefined
        ? round1(f24.commercialBlendCm - a.madaraoNewSnow24hCm)
        : null;
    const errPers =
      a.madaraoNewSnow24hCm !== null && f24?.personalBlendCm !== null && f24?.personalBlendCm !== undefined
        ? round1(f24.personalBlendCm - a.madaraoNewSnow24hCm)
        : null;

    const values = [
      row.date,
      a.madaraoNewSnow24hCm,
      a.madaraoSnowDepthCm,
      a.madaraoTempC,
      a.tangramSnowDepthCm,
      a.amedasShinanoSnow24hCm,
      a.amedasShinanoDepthCm,
      a.amedasNozawaSnow24hCm,
      a.amedasIiyamaSnow24hCm,
      a.amedasSekiyamaDepthCm,
      f24?.commercialDataSource ?? null,
      f24?.commercialBlendCm ?? null,
      f24?.commercial5050Cm ?? null,
      f24?.commercialEcmwfCm ?? null,
      f24?.commercialGfsCm ?? null,
      f24?.commercialEcmwfMadapowCm ?? null,
      f24?.commercialGfsMadapowCm ?? null,
      f24?.commercial8to1Cm ?? null,
      f24?.commercialBaseCm ?? null,
      f24?.commercialPrecipMm ?? null,
      f24?.personalBlendCm ?? null,
      f24?.personalJmaCm ?? null,
      f24?.personalEcmwfCm ?? null,
      f24?.personalGfsCm ?? null,
      f24?.personal8to1Cm ?? null,
      f24?.personalPrecipMm ?? null,
      f24?.avgTempC ?? null,
      f24?.avgWindKmh ?? null,
      f24?.windCardinal ?? null,
      f24?.avgSlrSettled ?? null,
      f24?.avgSlrMadapow ?? null,
      errComm,
      errPers,
      f48?.commercialBlendCm ?? null,
      f48?.commercialEcmwfCm ?? null,
      f48?.commercialGfsCm ?? null,
      f48?.personalBlendCm ?? null,
      f48?.personalJmaCm ?? null,
      f72?.commercialBlendCm ?? null,
      f72?.commercialEcmwfCm ?? null,
      f72?.commercialGfsCm ?? null,
      f72?.personalBlendCm ?? null,
    ];

    lines.push(values.map(csvCell).join(","));
  }

  return `${lines.join("\n")}\n`;
}

/**
 * Records today's daily verification snapshot into Cloudflare KV (permanent, no TTL).
 * - mode="full": writes both actuals and forward +24h/+48h/+72h forecasts (keeps existing forecasts unless force=true)
 * - mode="actuals_only": updates today's actuals (e.g., 09:15 JST catch-up if ski patrol posted late) while keeping
 *   the morning's frozen forward forecasts untouched.
 */
export async function recordDailyVerification(
  kv: KVNamespace | undefined,
  ai: Ai | undefined,
  now: Date = new Date(),
  options?: {
    mode?: "full" | "actuals_only";
    force?: boolean;
  }
): Promise<{
  recorded: boolean;
  mode: "full" | "actuals_only";
  snapshot: DailyVerificationSnapshot;
}> {
  if (!kv) {
    throw new Error("SNOW_CACHE KV binding is required to record verification history");
  }

  const madarao = getResortById("madarao");
  if (!madarao) {
    throw new Error("Madarao resort definition missing");
  }

  const dateJst = formatJstDate(now);
  const season = getSeasonForDate(dateJst);
  const dayKey = `${HISTORY_DAY_PREFIX}${dateJst}`;
  const seasonKey = `${HISTORY_SEASON_PREFIX}${season}`;

  const [existingDay, existingSeason, statuses, observations] = await Promise.all([
    kv.get<DailyVerificationSnapshot>(dayKey, "json"),
    kv.get<SeasonHistoryEnvelope>(seasonKey, "json"),
    fetchLiveHomeResortStatuses({ ai, kv, now }).catch(
      () => ({}) as Record<string, LiveResortStatus>
    ),
    fetchNearbyAmedasObservations().catch(() => [] as AmedasObservation[]),
  ]);

  const actuals = buildActualsSnapshot(statuses, observations, now);
  const requestedMode = options?.mode ?? "full";
  const effectiveMode: "full" | "actuals_only" =
    requestedMode === "actuals_only" && existingDay ? "actuals_only" : "full";

  let forecastsIssued: LeadForecastSnapshot[];
  if (
    effectiveMode === "actuals_only" ||
    (existingDay && existingDay.forecastsIssued.length > 0 && !options?.force)
  ) {
    forecastsIssued = existingDay!.forecastsIssued;
  } else {
    const [personalModels, commercialCached] = await Promise.all([
      getCachedRawModelsForResort(kv, "madarao"),
      getCachedCommercialModelsForResort(kv, "madarao", now),
    ]);

    forecastsIssued = extractLeadForecastSnapshots(
      madarao,
      dateJst,
      personalModels ?? [],
      commercialCached?.models ?? [],
      {
        dataSource: commercialCached?.dataSource ?? "unavailable",
        cycles: commercialCached?.cycles,
      }
    );
  }

  // Preserve non-null actuals from earlier today if a later scrape transiently returned null
  const mergedActuals: DailyActualsSnapshot = existingDay
    ? {
        capturedAt: actuals.capturedAt,
        madaraoNewSnow24hCm:
          actuals.madaraoNewSnow24hCm ?? existingDay.actuals.madaraoNewSnow24hCm,
        madaraoSnowDepthCm:
          actuals.madaraoSnowDepthCm ?? existingDay.actuals.madaraoSnowDepthCm,
        madaraoTempC: actuals.madaraoTempC ?? existingDay.actuals.madaraoTempC,
        ...(actuals.madaraoSnowQuality ?? existingDay.actuals.madaraoSnowQuality
          ? {
              madaraoSnowQuality:
                actuals.madaraoSnowQuality ?? existingDay.actuals.madaraoSnowQuality,
            }
          : {}),
        tangramSnowDepthCm:
          actuals.tangramSnowDepthCm ?? existingDay.actuals.tangramSnowDepthCm,
        tangramTempC: actuals.tangramTempC ?? existingDay.actuals.tangramTempC,
        amedasShinanoSnow24hCm:
          actuals.amedasShinanoSnow24hCm ?? existingDay.actuals.amedasShinanoSnow24hCm,
        amedasShinanoDepthCm:
          actuals.amedasShinanoDepthCm ?? existingDay.actuals.amedasShinanoDepthCm,
        amedasNozawaSnow24hCm:
          actuals.amedasNozawaSnow24hCm ?? existingDay.actuals.amedasNozawaSnow24hCm,
        amedasNozawaDepthCm:
          actuals.amedasNozawaDepthCm ?? existingDay.actuals.amedasNozawaDepthCm,
        amedasIiyamaSnow24hCm:
          actuals.amedasIiyamaSnow24hCm ?? existingDay.actuals.amedasIiyamaSnow24hCm,
        amedasIiyamaDepthCm:
          actuals.amedasIiyamaDepthCm ?? existingDay.actuals.amedasIiyamaDepthCm,
        amedasSekiyamaDepthCm:
          actuals.amedasSekiyamaDepthCm ?? existingDay.actuals.amedasSekiyamaDepthCm,
      }
    : actuals;

  const snapshot: DailyVerificationSnapshot = {
    date: dateJst,
    season,
    createdAt: existingDay?.createdAt ?? now.toISOString(),
    updatedAt: now.toISOString(),
    actuals: mergedActuals,
    forecastsIssued,
  };

  const seasonEnvelope: SeasonHistoryEnvelope = existingSeason ?? {
    season,
    updatedAt: now.toISOString(),
    days: {},
  };
  seasonEnvelope.updatedAt = now.toISOString();
  seasonEnvelope.days[dateJst] = snapshot;

  // Store permanently (no expirationTtl) so the entire winter stays archived
  await Promise.all([
    kv.put(dayKey, JSON.stringify(snapshot)),
    kv.put(seasonKey, JSON.stringify(seasonEnvelope)),
  ]);

  console.log(
    JSON.stringify({
      message: "recorded daily snow verification snapshot",
      date: dateJst,
      season,
      mode: effectiveMode,
      madaraoNewSnow24hCm: mergedActuals.madaraoNewSnow24hCm,
      madaraoSnowDepthCm: mergedActuals.madaraoSnowDepthCm,
      lead24CommercialCm: forecastsIssued[0]?.commercialBlendCm ?? null,
      lead24PersonalCm: forecastsIssued[0]?.personalBlendCm ?? null,
    })
  );

  return { recorded: true, mode: effectiveMode, snapshot };
}

/**
 * Called by the hourly Cloudflare Cron (at :15):
 * - 08:15 JST: capture full morning actuals + forward +24h/+48h/+72h forecasts
 * - 09:15 & 10:15 JST: refresh actuals in case Madarao patrol posted late (keeps 08:15 forecasts frozen)
 */
export async function maybeRecordScheduledVerification(
  kv: KVNamespace | undefined,
  ai: Ai | undefined,
  now: Date = new Date()
): Promise<void> {
  if (!kv) return;
  const jstHour = getJstHour(now);
  if (jstHour !== 8 && jstHour !== 9 && jstHour !== 10) {
    return;
  }

  try {
    await recordDailyVerification(kv, ai, now, {
      mode: jstHour === 8 ? "full" : "actuals_only",
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        message: "scheduled verification snapshot failed",
        jstHour,
        error: err instanceof Error ? err.message : String(err),
      })
    );
  }
}

export async function getSeasonVerificationReport(
  kv: KVNamespace | undefined,
  seasonParam?: string | null,
  now: Date = new Date()
): Promise<{
  report: VerificationReport;
  rawSnapshots: DailyVerificationSnapshot[];
}> {
  const defaultSeason = getSeasonForDate(formatJstDate(now));
  const season =
    seasonParam && /^\d{4}-\d{2}$/.test(seasonParam.trim())
      ? seasonParam.trim()
      : defaultSeason;

  const envelope =
    (kv
      ? await kv.get<SeasonHistoryEnvelope>(
          `${HISTORY_SEASON_PREFIX}${season}`,
          "json"
        )
      : null) ?? {
      season,
      updatedAt: now.toISOString(),
      days: {},
    };

  const report = buildVerificationReport(envelope, now);
  const rawSnapshots = Object.keys(envelope.days)
    .sort()
    .map((d) => envelope.days[d]);

  return { report, rawSnapshots };
}
