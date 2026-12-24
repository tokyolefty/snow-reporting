export type ResortGroup = "home" | "nearby" | "honshu" | "hokkaido" | "tohoku";

export type ElevationBandKey = "base" | "mid" | "top" | "custom";

export interface ResortDefinition {
  id: string;
  name: string;
  shortName: string;
  japaneseName: string;
  region: string;
  prefecture: string;
  group: ResortGroup;
  latitude: number;
  longitude: number;
  elevations: {
    base: number;
    mid: number;
    top: number;
  };
  verticalDropM: number;
  aspect: string;
  driveMinutesFromMadarao: number | null;
  connectedTo?: string[];
  officialStatusUrl: string;
  hasLiveTrailData?: boolean;
  notes: string;
}

export type OperationalStatus = "open" | "partial" | "standby" | "closed" | "unknown";

export type TrailGrooming = "groomed" | "ungroomed" | "tree-run" | "park" | "unknown";

export interface LiftStatusItem {
  name: string;
  japaneseName: string;
  status: OperationalStatus;
  statusLabel: string;
  statusLabelJa: string;
  note?: string;
  noteEn?: string;
  noteJa?: string;
}

export interface TrailStatusItem {
  name: string;
  japaneseName: string;
  status: OperationalStatus;
  statusLabel: string;
  statusLabelJa: string;
  grooming: TrailGrooming;
  note?: string;
  noteEn?: string;
  noteJa?: string;
}

export interface LiveResortStatus {
  resortId: "madarao" | "tangram";
  resortName: string;
  resortNameJa: string;
  sourceUrl: string;
  fetchedAt: string;
  notice?: string;
  noticeEn?: string;
  noticeJa?: string;
  reportedSnowDepthCm: number | null;
  reportedNewSnow24hCm: number | null;
  reportedTempC: number | null;
  snowQuality?: string;
  snowQualityJa?: string;
  crowdForecast?: string;
  crowdForecastJa?: string;
  lifts: {
    openCount: number;
    totalCount: number;
    items: LiftStatusItem[];
  };
  trails: {
    openCount: number;
    totalCount: number;
    groomedOpenCount: number;
    ungroomedOpenCount: number;
    treeRunOpenCount: number;
    items: TrailStatusItem[];
  };
}

export interface AmedasStationDefinition {
  id: string;
  snowId?: string;
  name: string;
  japaneseName: string;
  elevationM: number;
  distanceKmFromMadarao: number;
  latitude: number;
  longitude: number;
}

export interface AmedasObservation {
  stationId: string;
  name: string;
  japaneseName: string;
  elevationM: number;
  distanceKmFromMadarao: number;
  observedAt: string;
  tempC: number | null;
  snowDepthCm: number | null;
  snow1hCm: number | null;
  snow6hCm: number | null;
  snow12hCm: number | null;
  snow24hCm: number | null;
  precip1hMm: number | null;
  windKmh: number | null;
  windDirectionDeg: number | null;
}

export type WeatherModelId = "jma_msm" | "ecmwf" | "gfs";

export interface OpenMeteoHourlyRaw {
  time: string[];
  temperature_2m: Array<number | null>;
  relative_humidity_2m?: Array<number | null>;
  precipitation: Array<number | null>;
  weather_code?: Array<number | null>;
  cloud_cover?: Array<number | null>;
  wind_speed_10m?: Array<number | null>;
  wind_direction_10m?: Array<number | null>;
  wind_gusts_10m?: Array<number | null>;
  freezing_level_height?: Array<number | null>;
  temperature_850hPa?: Array<number | null>;
  temperature_925hPa?: Array<number | null>;
  geopotential_height_850hPa?: Array<number | null>;
  geopotential_height_925hPa?: Array<number | null>;
}

export interface OpenMeteoModelResponse {
  model: WeatherModelId;
  latitude: number;
  longitude: number;
  elevation: number;
  hourly: OpenMeteoHourlyRaw;
}

export interface ModeledHour {
  time: string; // ISO local JST string e.g. "2026-12-23T09:00"
  elevationM: number;
  tempC: number;
  wetBulbC: number;
  windChillC: number;
  humidityPct: number;
  precipMm: number;
  rainMm: number;
  snowCm: number; // Temperature-adjusted "Madapow" SLR
  snowCmConservative: number; // Snow-Forecast 8:1 baseline
  slr: number;
  freezingLevelM: number;
  snowLineM: number;
  lapseRateCPerKm: number;
  windKmh: number;
  windGustKmh: number;
  windDirectionDeg: number;
  cloudCoverPct: number;
  weatherCode: number;
  precipType: "snow" | "mixed" | "rain" | "none";
}

export type PeriodSlot = "AM" | "PM" | "Night";

export type ThreeHourSlot =
  | "00h"
  | "03h"
  | "06h"
  | "09h"
  | "12h"
  | "15h"
  | "18h"
  | "21h";

export type SnowConditionBadge =
  | "Blower Powder"
  | "Dry Powder"
  | "Fresh Snow"
  | "Heavy Snow"
  | "Mixed / Sleet"
  | "Rain"
  | "Overcast"
  | "Partly Cloudy"
  | "Bluebird";

export interface PeriodForecast<TSlot extends string = PeriodSlot> {
  date: string; // YYYY-MM-DD (JST)
  slot: TSlot;
  label: string;
  snowCm: number;
  snowCmConservative: number;
  rainMm: number;
  precipMm: number;
  tempMinC: number;
  tempMaxC: number;
  windChillMinC: number;
  freezingLevelMinM: number;
  freezingLevelMaxM: number;
  snowLineMinM: number;
  snowLineMaxM: number;
  windAvgKmh: number;
  windMaxGustKmh: number;
  windDirectionDeg: number;
  windCardinal: string;
  cloudCoverPct: number;
  avgSlr: number;
  condition: SnowConditionBadge;
  summary: string;
}

export type ThreeHourForecast = PeriodForecast<ThreeHourSlot>;

export interface DailyForecast {
  date: string;
  dayOfWeek: string;
  snowCm: number;
  snowCmConservative: number;
  rainMm: number;
  tempMinC: number;
  tempMaxC: number;
  freezingLevelMinM: number;
  freezingLevelMaxM: number;
  windMaxKmh: number;
  condition: SnowConditionBadge;
  periods: PeriodForecast[];
  threeHourly: ThreeHourForecast[];
}

export interface ElevationBandForecast {
  band: ElevationBandKey;
  label: string;
  elevationM: number;
  current: {
    time: string;
    tempC: number;
    windChillC: number;
    freezingLevelM: number;
    snowLineM: number;
    windKmh: number;
    windGustKmh: number;
    windCardinal: string;
    cloudCoverPct: number;
    condition: SnowConditionBadge;
  };
  totals: {
    next12hSnowCm: number;
    next24hSnowCm: number;
    next48hSnowCm: number;
    next72hSnowCm: number;
    next7dSnowCm: number;
    next24hSnowCmConservative: number;
    next72hSnowCmConservative: number;
    next7dSnowCmConservative: number;
    next24hRainMm: number;
    next72hRainMm: number;
  };
  days: DailyForecast[];
  hourlyNext48h?: ModeledHour[];
}

export interface ResortSummary {
  resort: ResortDefinition;
  generatedAt: string;
  powderAlert: ResortForecast["powderAlert"];
  modelComparison: ModelComparison;
  bands: {
    top: {
      elevationM: number;
      current: ElevationBandForecast["current"];
      totals: ElevationBandForecast["totals"];
    };
    mid: {
      elevationM: number;
      current: ElevationBandForecast["current"];
      totals: ElevationBandForecast["totals"];
    };
    base: {
      elevationM: number;
      current: ElevationBandForecast["current"];
      totals: ElevationBandForecast["totals"];
    };
  };
}

export interface DashboardPayload {
  generatedAt: string;
  stale: boolean;
  timezone: "Asia/Tokyo";
  source: AllResortsPayload["source"];
  observations: AmedasObservation[];
  resortStatuses: Record<string, LiveResortStatus>;
  summaries: ResortSummary[];
  selectedForecast: ResortForecast;
}

export interface ModelComparison {
  modelsUsed: WeatherModelId[];
  confidence: "high" | "medium" | "low";
  byModelMidElevation: Record<
    WeatherModelId,
    {
      available: boolean;
      next24hSnowCm: number | null;
      next72hSnowCm: number | null;
      next7dSnowCm: number | null;
    }
  >;
}

export interface ResortForecast {
  resort: ResortDefinition;
  generatedAt: string;
  timezone: "Asia/Tokyo";
  powderAlert: {
    active: boolean;
    level: "epic" | "powder" | "fresh" | "none";
    headline: string;
    headlineJa: string;
  };
  modelComparison: ModelComparison;
  bands: {
    top: ElevationBandForecast;
    mid: ElevationBandForecast;
    base: ElevationBandForecast;
    custom?: ElevationBandForecast;
  };
}

export interface AllResortsPayload {
  generatedAt: string;
  stale: boolean;
  timezone: "Asia/Tokyo";
  source: {
    weather: string;
    observations: string;
    methodology: string;
  };
  observations: AmedasObservation[];
  resorts: ResortForecast[];
}
