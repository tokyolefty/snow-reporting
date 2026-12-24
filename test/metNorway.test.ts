import { describe, expect, it } from "vitest";
import { convertMetNoToModelResponse } from "../src/metNorway.ts";
import { buildResortForecast } from "../src/model.ts";
import { getResortById } from "../src/resorts.ts";

describe("MET Norway commercial-safe weather adapter", () => {
  it("converts hourly and 6-hourly MET Norway timeseries into continuous JST hours", () => {
    const madarao = getResortById("madarao")!;
    const raw = {
      geometry: { coordinates: [138.2929, 36.8526, 1130] as [number, number, number] },
      properties: {
        meta: { updated_at: "2026-12-24T01:00:00Z" },
        timeseries: [
          {
            time: "2026-12-24T00:00:00Z", // 09:00 JST
            data: {
              instant: {
                details: {
                  air_temperature: -3.0,
                  relative_humidity: 90,
                  cloud_area_fraction: 95,
                  wind_speed: 5.0, // 18 km/h
                  wind_from_direction: 315,
                },
              },
              next_1_hours: { details: { precipitation_amount: 2.0 } },
            },
          },
          {
            time: "2026-12-24T01:00:00Z", // 10:00 JST
            data: {
              instant: {
                details: {
                  air_temperature: -3.5,
                  relative_humidity: 92,
                  cloud_area_fraction: 100,
                  wind_speed: 6.0,
                  wind_from_direction: 320,
                },
              },
              next_6_hours: { details: { precipitation_amount: 12.0 } },
            },
          },
          {
            time: "2026-12-24T07:00:00Z", // 16:00 JST (6-hour gap expanded into 6 hourly points)
            data: {
              instant: {
                details: {
                  air_temperature: -6.5,
                  relative_humidity: 88,
                  cloud_area_fraction: 90,
                  wind_speed: 4.0,
                  wind_from_direction: 300,
                },
              },
              next_6_hours: { details: { precipitation_amount: 6.0 } },
            },
          },
        ],
      },
    };

    const modelResp = convertMetNoToModelResponse(raw, madarao);
    expect(modelResp.elevation).toBe(1130);
    expect(modelResp.hourly.time[0]).toBe("2026-12-24T09:00");
    // 1 hour (09:00) + 6 expanded hours (10:00..15:00) + 1 final point (16:00) = 8 hours
    expect(modelResp.hourly.time.length).toBe(8);
    expect(modelResp.hourly.precipitation[0]).toBe(2.0);
    expect(modelResp.hourly.precipitation[1]).toBe(2.0); // 12mm / 6h
    expect(modelResp.hourly.wind_speed_10m?.[0]).toBeCloseTo(18.0, 1);

    const forecast = buildResortForecast(madarao, [modelResp], {
      now: new Date(Date.UTC(2026, 11, 24, 0, 0)),
    });
    expect(forecast.bands.mid.totals.next24hSnowCm).toBeGreaterThan(10);
    expect(forecast.bands.top.current.tempC).toBeLessThan(
      forecast.bands.base.current.tempC
    );
  });
});
