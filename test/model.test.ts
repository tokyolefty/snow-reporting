import { describe, expect, it } from "vitest";
import {
  blendModeledSeries,
  buildResortForecast,
  computeLapseRateCPerKm,
  computeMadapowSlr,
  computeSettledSlr,
  computeWetBulbC,
  downscaleModelToElevation,
} from "../src/model.ts";
import { getResortById } from "../src/resorts.ts";
import type { OpenMeteoModelResponse } from "../src/types.ts";

function makeSyntheticModel(
  model: "jma_msm" | "ecmwf" | "gfs",
  temp2m: number,
  precipMm: number,
  hours = 72
): OpenMeteoModelResponse {
  const start = new Date(Date.UTC(2026, 11, 23, 0, 0)); // 2026-12-23T09:00 JST
  const time: string[] = [];
  const temperature_2m: number[] = [];
  const relative_humidity_2m: number[] = [];
  const precipitation: number[] = [];
  const wind_speed_10m: number[] = [];
  const wind_direction_10m: number[] = [];
  const wind_gusts_10m: number[] = [];
  const cloud_cover: number[] = [];
  const temperature_925hPa: number[] = [];
  const temperature_850hPa: number[] = [];
  const geopotential_height_925hPa: number[] = [];
  const geopotential_height_850hPa: number[] = [];

  for (let i = 0; i < hours; i++) {
    const dt = new Date(start.getTime() + (i + 9) * 3600 * 1000);
    const iso = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(
      dt.getUTCDate()
    ).padStart(2, "0")}T${String(dt.getUTCHours()).padStart(2, "0")}:00`;
    time.push(iso);
    temperature_2m.push(temp2m);
    relative_humidity_2m.push(88);
    precipitation.push(precipMm);
    wind_speed_10m.push(18);
    wind_direction_10m.push(315);
    wind_gusts_10m.push(30);
    cloud_cover.push(95);
    temperature_925hPa.push(temp2m + 1.0);
    temperature_850hPa.push(temp2m - 3.6);
    geopotential_height_925hPa.push(780);
    geopotential_height_850hPa.push(1480);
  }

  return {
    model,
    latitude: 36.8526,
    longitude: 138.2929,
    elevation: 950,
    hourly: {
      time,
      temperature_2m,
      relative_humidity_2m,
      precipitation,
      wind_speed_10m,
      wind_direction_10m,
      wind_gusts_10m,
      cloud_cover,
      temperature_925hPa,
      temperature_850hPa,
      geopotential_height_925hPa,
      geopotential_height_850hPa,
    },
  };
}

describe("snow forecast physics model", () => {
  it("computes physically realistic lapse rates from 925/850 hPa levels", () => {
    const lr = computeLapseRateCPerKm(-1.0, -5.9, 780, 1480);
    expect(lr).toBeCloseTo(7.0, 1);
    // Falls back to 6.5 C/km if levels missing
    expect(computeLapseRateCPerKm(null, -5, 780, 1480)).toBe(6.5);
  });

  it("increases SLR for colder dry powder and reduces it under strong wind", () => {
    const warmSlr = computeMadapowSlr(0.0, 10);
    const coldSlr = computeMadapowSlr(-8.0, 10);
    const windyColdSlr = computeMadapowSlr(-8.0, 65);

    expect(coldSlr).toBeGreaterThan(warmSlr);
    expect(coldSlr).toBeGreaterThanOrEqual(13);
    expect(windyColdSlr).toBeLessThan(coldSlr);

    // Settled commercial SLR stays realistic (capped at 11.5:1)
    const settledCold = computeSettledSlr(-12.0, 10);
    expect(settledCold).toBeLessThanOrEqual(11.5);
    expect(settledCold).toBeLessThan(coldSlr);
  });

  it("produces cooler temperatures and more snow at Madarao Top vs Base", () => {
    const madarao = getResortById("madarao")!;
    const models = [
      makeSyntheticModel("jma_msm", -0.2, 2.0, 72),
      makeSyntheticModel("ecmwf", -0.5, 2.2, 168),
      makeSyntheticModel("gfs", -0.3, 1.8, 168),
    ];

    const forecast = buildResortForecast(madarao, models, {
      customElevationM: 1010,
      now: new Date(Date.UTC(2026, 11, 23, 0, 0)),
    });

    expect(forecast.bands.top.current.tempC).toBeLessThan(
      forecast.bands.mid.current.tempC
    );
    expect(forecast.bands.mid.current.tempC).toBeLessThan(
      forecast.bands.base.current.tempC
    );
    expect(forecast.bands.top.totals.next24hSnowCm).toBeGreaterThan(
      forecast.bands.base.totals.next24hSnowCm
    );
    expect(forecast.bands.custom?.elevationM).toBe(1010);
    expect(forecast.modelComparison.modelsUsed).toEqual([
      "jma_msm",
      "ecmwf",
      "gfs",
    ]);
    expect(forecast.powderAlert.active).toBe(true);
    // Every day includes an unlocked 3-hourly breakdown
    expect(forecast.bands.mid.days.length).toBeGreaterThanOrEqual(5);
    expect(forecast.bands.mid.days[1].threeHourly.length).toBe(8);
    expect(forecast.bands.mid.days[4].threeHourly.length).toBe(8);
  });

  it("transitions to rain when wet-bulb temperature is well above freezing", () => {
    const wet = computeWetBulbC(4.0, 90);
    expect(wet).toBeGreaterThan(2.5);

    const warmModel = makeSyntheticModel("gfs", 5.0, 3.0, 24);
    const baseHours = downscaleModelToElevation(warmModel, 800);
    expect(baseHours[0].snowCm).toBe(0);
    expect(baseHours[0].rainMm).toBeGreaterThan(2.5);
    expect(baseHours[0].precipType).toBe("rain");
  });

  it("blends multiple models smoothly across forecast horizons", () => {
    const m1 = downscaleModelToElevation(makeSyntheticModel("jma_msm", -4, 3, 24), 1130);
    const m2 = downscaleModelToElevation(makeSyntheticModel("ecmwf", -4, 1, 48), 1130);
    const blended = blendModeledSeries({ jma_msm: m1, ecmwf: m2 });

    expect(blended.length).toBe(48);
    // Hour 0 should be weighted toward JMA MSM (0.55 vs 0.30)
    expect(blended[0].precipMm).toBeGreaterThan(2.0);
    // Hour 30 only has ECMWF
    expect(blended[30].precipMm).toBe(1.0);
  });
});
