import { AMEDAS_STATIONS } from "./resorts.ts";
import type { AmedasObservation } from "./types.ts";

const LATEST_TIME_URL = "https://www.jma.go.jp/bosai/amedas/data/latest_time.txt";
const MAP_DATA_BASE = "https://www.jma.go.jp/bosai/amedas/data/map";

type JmaField = [number | null, number] | undefined;

interface JmaStationReading {
  temp?: JmaField;
  snow?: JmaField;
  snow1h?: JmaField;
  snow6h?: JmaField;
  snow12h?: JmaField;
  snow24h?: JmaField;
  precipitation1h?: JmaField;
  wind?: JmaField;
  windDirection?: JmaField;
}

function readVal(field: JmaField): number | null {
  if (!Array.isArray(field) || field.length < 2) return null;
  const [value, quality] = field;
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  // JMA quality flag 0 means normal observation
  if (quality !== 0) return null;
  return value;
}

function jmaTimeToCompact(isoText: string): string | null {
  // Input example: "2026-12-23T15:50:00+09:00"
  const m = isoText.trim().match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);
  if (!m) return null;
  return `${m[1]}${m[2]}${m[3]}${m[4]}${m[5]}${m[6]}`;
}

function jmaDirectionToDegrees(dirCode: number | null): number | null {
  if (dirCode === null || dirCode <= 0 || dirCode > 16) return null;
  // 1=NNE (22.5), ..., 16=N (0)
  return Math.round(((dirCode % 16) * 22.5) % 360);
}

/**
 * Fetches live 10-minute JMA AMeDAS observations for stations around Madarao
 * (Shinano-machi, Nozawa Onsen, Iiyama, Sekiyama/Myoko).
 * Returns an empty array rather than throwing if JMA is unavailable.
 */
export async function fetchNearbyAmedasObservations(): Promise<AmedasObservation[]> {
  try {
    const timeResp = await fetch(LATEST_TIME_URL, {
      headers: {
        "User-Agent": "madarao-snow-forecast/1.0 (personal-home-display)",
      },
    });
    if (!timeResp.ok) {
      throw new Error(`JMA latest_time HTTP ${timeResp.status}`);
    }

    const latestIso = (await timeResp.text()).trim();
    const compact = jmaTimeToCompact(latestIso);
    if (!compact) {
      throw new Error(`Unexpected JMA latest_time format: ${latestIso}`);
    }

    // Snow depth is reported on the hour (:00) at many stations, while latest_time is every 10 min.
    // Fetch both the latest 10-min map and the top-of-hour map if different so snow depth is never blank.
    const topOfHourCompact = `${compact.slice(0, 10)}0000`;
    const urls =
      topOfHourCompact === compact
        ? [`${MAP_DATA_BASE}/${compact}.json`]
        : [`${MAP_DATA_BASE}/${compact}.json`, `${MAP_DATA_BASE}/${topOfHourCompact}.json`];

    const responses = await Promise.all(
      urls.map(async (u) => {
        const r = await fetch(u, {
          headers: {
            Accept: "application/json",
            "User-Agent": "madarao-snow-forecast/1.0 (personal-home-display)",
          },
        });
        if (!r.ok) return null;
        return (await r.json()) as Record<string, JmaStationReading>;
      })
    );

    const latestMap = responses[0];
    const hourlyMap = responses[1] ?? latestMap;
    if (!latestMap) return [];

    const observations: AmedasObservation[] = [];

    for (const station of AMEDAS_STATIONS) {
      const mainLatest = latestMap[station.id];
      const mainHourly = hourlyMap?.[station.id];
      const snowStationId = station.snowId ?? station.id;
      const snowLatest = latestMap[snowStationId];
      const snowHourly = hourlyMap?.[snowStationId];

      if (!mainLatest && !snowLatest && !mainHourly && !snowHourly) continue;

      const windMs = readVal(mainLatest?.wind) ?? readVal(mainHourly?.wind);
      const windDirCode =
        readVal(mainLatest?.windDirection) ?? readVal(mainHourly?.windDirection);

      observations.push({
        stationId: station.id,
        name: station.name,
        japaneseName: station.japaneseName,
        elevationM: station.elevationM,
        distanceKmFromMadarao: station.distanceKmFromMadarao,
        observedAt: latestIso,
        tempC: readVal(mainLatest?.temp) ?? readVal(mainHourly?.temp),
        snowDepthCm: readVal(snowLatest?.snow) ?? readVal(snowHourly?.snow),
        snow1hCm: readVal(snowLatest?.snow1h) ?? readVal(snowHourly?.snow1h),
        snow6hCm: readVal(snowLatest?.snow6h) ?? readVal(snowHourly?.snow6h),
        snow12hCm: readVal(snowLatest?.snow12h) ?? readVal(snowHourly?.snow12h),
        snow24hCm: readVal(snowLatest?.snow24h) ?? readVal(snowHourly?.snow24h),
        precip1hMm:
          readVal(mainLatest?.precipitation1h) ?? readVal(mainHourly?.precipitation1h),
        windKmh: windMs !== null ? Math.round(windMs * 3.6 * 10) / 10 : null,
        windDirectionDeg: jmaDirectionToDegrees(windDirCode),
      });
    }

    return observations;
  } catch (err) {
    console.error(
      JSON.stringify({
        message: "jma amedas fetch failed",
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return [];
  }
}
