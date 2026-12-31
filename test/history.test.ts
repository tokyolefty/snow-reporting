import { describe, expect, it } from "vitest";
import {
  addDaysToIsoDate,
  buildVerificationReport,
  extractLeadForecastSnapshots,
  formatJstDate,
  formatVerificationCsv,
  getJstHour,
  getSeasonForDate,
  type DailyVerificationSnapshot,
  type SeasonHistoryEnvelope,
} from "../src/history.ts";
import { getResortById } from "../src/resorts.ts";
import type { OpenMeteoModelResponse } from "../src/types.ts";

function makeHourlySeries(
  model: "jma_msm" | "ecmwf" | "gfs",
  startUtcIso: string,
  hoursCount: number,
  precipPerHourMm: number,
  tempC = -5,
  windDirDeg = 315
): OpenMeteoModelResponse {
  const startMs = Date.parse(startUtcIso);
  const time: string[] = [];
  const temperature_2m: number[] = [];
  const relative_humidity_2m: number[] = [];
  const precipitation: number[] = [];
  const wind_speed_10m: number[] = [];
  const wind_direction_10m: number[] = [];

  for (let i = 0; i < hoursCount; i++) {
    const jst = new Date(startMs + (i + 9) * 3600 * 1000);
    const y = jst.getUTCFullYear();
    const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
    const d = String(jst.getUTCDate()).padStart(2, "0");
    const hh = String(jst.getUTCHours()).padStart(2, "0");
    time.push(`${y}-${m}-${d}T${hh}:00`);
    temperature_2m.push(tempC);
    relative_humidity_2m.push(88);
    precipitation.push(precipPerHourMm);
    wind_speed_10m.push(18);
    wind_direction_10m.push(windDirDeg);
  }

  return {
    model,
    latitude: 36.8475,
    longitude: 138.2925,
    elevation: 1130,
    hourly: {
      time,
      temperature_2m,
      relative_humidity_2m,
      precipitation,
      wind_speed_10m,
      wind_direction_10m,
    },
  };
}

describe("verification history date & season helpers", () => {
  it("converts UTC timestamps to JST date and hour across midnight", () => {
    // 2026-12-31T23:15:00Z = 2027-01-01 08:15 JST
    const dt = new Date("2026-12-31T23:15:00Z");
    expect(formatJstDate(dt)).toBe("2027-01-01");
    expect(getJstHour(dt)).toBe(8);
    expect(getSeasonForDate("2026-12-31")).toBe("2026-27");
    expect(getSeasonForDate("2027-01-01")).toBe("2026-27");
    expect(getSeasonForDate("2027-07-01")).toBe("2027-28");
    expect(addDaysToIsoDate("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDaysToIsoDate("2027-01-01", -1)).toBe("2026-12-31");
  });
});

describe("extractLeadForecastSnapshots", () => {
  it("slices exact 08:00->08:00 JST windows, separates models, and nulls truncated tails", () => {
    const madarao = getResortById("madarao")!;
    // Model starts at 2026-12-31 00:00 JST (2026-12-30T15:00Z)
    // JMA only runs 60 hours (covers lead 1 & lead 2, NOT lead 3 -> should be null on lead 3)
    const personalModels = [
      makeHourlySeries("jma_msm", "2026-12-30T15:00:00Z", 60, 1.5, -5, 315),
      makeHourlySeries("ecmwf", "2026-12-30T15:00:00Z", 120, 1.0, -5, 315),
      makeHourlySeries("gfs", "2026-12-30T15:00:00Z", 120, 2.0, -5, 315),
    ];
    const commercialModels = [
      makeHourlySeries("ecmwf", "2026-12-30T15:00:00Z", 120, 1.0, -5, 315),
      makeHourlySeries("gfs", "2026-12-30T15:00:00Z", 120, 2.0, -5, 315),
    ];

    const leads = extractLeadForecastSnapshots(
      madarao,
      "2026-12-31",
      personalModels,
      commercialModels,
      {
        dataSource: "ecmwf_ifs_gfs_ensemble",
        cycles: { ecmwf: "2026-12-31T00:00Z", gfs: "2026-12-31T00:00Z" },
      }
    );

    expect(leads).toHaveLength(3);
    expect(leads[0].targetDate).toBe("2027-01-01");
    expect(leads[0].windowStartJst).toBe("2026-12-31T08:00");
    expect(leads[0].windowEndJst).toBe("2027-01-01T08:00");
    expect(leads[0].commercialCoveredHours).toBe(24);
    expect(leads[0].windCardinal).toBe("NW");

    // GFS has 2x the liquid precip of ECMWF -> GFS snow should be ~2x ECMWF
    expect(leads[0].commercialEcmwfCm).not.toBeNull();
    expect(leads[0].commercialGfsCm).not.toBeNull();
    expect(leads[0].commercialGfsCm!).toBeGreaterThan(leads[0].commercialEcmwfCm! * 1.8);

    // 50/50 shadow blend should sit strictly above 67/33 blend when GFS > ECMWF
    expect(leads[0].commercial5050Cm!).toBeGreaterThan(leads[0].commercialBlendCm!);

    // Madapow SLR should exceed Settled SLR for the exact same model
    expect(leads[0].commercialEcmwfMadapowCm!).toBeGreaterThan(
      leads[0].commercialEcmwfCm!
    );

    // Lead 3 (Jan 2 08:00 -> Jan 3 08:00) is past JMA's 60h horizon -> must be null
    expect(leads[2].targetDate).toBe("2027-01-03");
    expect(leads[2].personalJmaCm).toBeNull();
    expect(leads[2].commercialBlendCm).not.toBeNull();
  });
});

describe("buildVerificationReport and formatVerificationCsv", () => {
  it("matches issued forecasts to subsequent days' actuals and computes bias/MAE/CSV", () => {
    const snapDec31: DailyVerificationSnapshot = {
      date: "2026-12-31",
      season: "2026-27",
      createdAt: "2026-12-30T23:15:00Z",
      updatedAt: "2026-12-30T23:15:00Z",
      actuals: {
        capturedAt: "2026-12-30T23:15:00Z",
        madaraoNewSnow24hCm: 5,
        madaraoSnowDepthCm: 90,
        madaraoTempC: -3,
        tangramSnowDepthCm: 70,
        tangramTempC: -2,
        amedasShinanoSnow24hCm: 4,
        amedasShinanoDepthCm: 50,
        amedasNozawaSnow24hCm: 6,
        amedasNozawaDepthCm: 80,
        amedasIiyamaSnow24hCm: 3,
        amedasIiyamaDepthCm: 35,
        amedasSekiyamaDepthCm: 45,
      },
      forecastsIssued: [
        {
          leadDays: 1,
          targetDate: "2027-01-01",
          windowStartJst: "2026-12-31T08:00",
          windowEndJst: "2027-01-01T08:00",
          commercialDataSource: "ecmwf_ifs_gfs_ensemble",
          commercialCoveredHours: 24,
          personalCoveredHours: 24,
          commercialBlendCm: 20,
          commercialEcmwfCm: 15,
          commercialGfsCm: 30,
          commercialEcmwfMadapowCm: 19,
          commercialGfsMadapowCm: 38,
          commercial5050Cm: 22.5,
          commercial8to1Cm: 16,
          commercialPrecipMm: 20,
          commercialBaseCm: 18,
          personalBlendCm: 28,
          personalJmaCm: 30,
          personalEcmwfCm: 20,
          personalGfsCm: 35,
          personal8to1Cm: 22,
          personalPrecipMm: 24,
          personalBaseCm: 25,
          avgTempC: -5,
          avgWindKmh: 22,
          windCardinal: "NW",
          avgSlrSettled: 9.8,
          avgSlrMadapow: 12.1,
        },
        {
          leadDays: 2,
          targetDate: "2027-01-02",
          windowStartJst: "2027-01-01T08:00",
          windowEndJst: "2027-01-02T08:00",
          commercialDataSource: "ecmwf_ifs_gfs_ensemble",
          commercialCoveredHours: 24,
          personalCoveredHours: 24,
          commercialBlendCm: 30,
          commercialEcmwfCm: 24,
          commercialGfsCm: 42,
          commercialEcmwfMadapowCm: 30,
          commercialGfsMadapowCm: 52,
          commercial5050Cm: 33,
          commercial8to1Cm: 25,
          commercialPrecipMm: 30,
          commercialBaseCm: 27,
          personalBlendCm: 40,
          personalJmaCm: 42,
          personalEcmwfCm: 30,
          personalGfsCm: 48,
          personal8to1Cm: 32,
          personalPrecipMm: 35,
          personalBaseCm: 36,
          avgTempC: -7,
          avgWindKmh: 26,
          windCardinal: "NNW",
          avgSlrSettled: 10.2,
          avgSlrMadapow: 13.0,
        },
      ],
    };

    const snapJan01: DailyVerificationSnapshot = {
      date: "2027-01-01",
      season: "2026-27",
      createdAt: "2026-12-31T23:15:00Z",
      updatedAt: "2026-12-31T23:15:00Z",
      actuals: {
        ...snapDec31.actuals,
        capturedAt: "2026-12-31T23:15:00Z",
        madaraoNewSnow24hCm: 25,
        madaraoSnowDepthCm: 110,
        amedasShinanoSnow24hCm: 20,
      },
      forecastsIssued: [],
    };

    const snapJan02: DailyVerificationSnapshot = {
      date: "2027-01-02",
      season: "2026-27",
      createdAt: "2027-01-01T23:15:00Z",
      updatedAt: "2027-01-01T23:15:00Z",
      actuals: {
        ...snapDec31.actuals,
        capturedAt: "2027-01-01T23:15:00Z",
        madaraoNewSnow24hCm: 40,
        madaraoSnowDepthCm: 145,
        amedasShinanoSnow24hCm: 32,
      },
      forecastsIssued: [],
    };

    const envelope: SeasonHistoryEnvelope = {
      season: "2026-27",
      updatedAt: "2027-01-01T23:15:00Z",
      days: {
        "2026-12-31": snapDec31,
        "2027-01-01": snapJan01,
        "2027-01-02": snapJan02,
      },
    };

    const report = buildVerificationReport(envelope);
    expect(report.snapshotCount).toBe(3);
    expect(report.verifiedDayCount).toBe(1);

    // Jan 1 matched against Dec 31 lead-1 (commercialBlend=20 vs actual=25 -> bias=-5, ratio=0.8)
    const comm24 = report.scorecards.lead24h.againstMadarao24h.commercialBlendCm;
    expect(comm24.daysMatched).toBe(1);
    expect(comm24.meanBiasCm).toBe(-5);
    expect(comm24.maeCm).toBe(5);
    expect(comm24.ratioSum).toBe(0.8);

    // NW wind regime scorecard should have that Jan 1 storm day
    expect(
      report.scorecards.lead24h.byWindRegimeMadarao24h.nwLakeEffect.commercialBlendCm
        .daysMatched
    ).toBe(1);

    // Jan 2 matched against Dec 31 lead-2 (commercialBlend=30 vs actual=40 -> bias=-10)
    const comm48 = report.scorecards.lead48h.againstMadarao24h.commercialBlendCm;
    expect(comm48.daysMatched).toBe(1);
    expect(comm48.meanBiasCm).toBe(-10);

    // CSV formatting check
    const csv = formatVerificationCsv(report);
    const lines = csv.trim().split("\n");
    expect(lines).toHaveLength(4); // header + 3 dates
    expect(lines[0]).toContain("date_jst,actual_madarao_24h_cm");
    expect(lines[2]).toContain("2027-01-01,25,110");
    expect(lines[2]).toContain(",-5,3,"); // err24_comm=-5, err24_pers=+3
  });
});
