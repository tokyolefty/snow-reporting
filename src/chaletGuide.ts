/**
 * Curated Chalet Guide & Local Concierge data for Shiki 4 · Maison de Kuma (Snowball Family).
 * Dining entries are derived directly from DINING_CATALOG (single source of truth shared with maisondekuma.com).
 */

import {
  DINING_CATALOG,
  type DiningGroup,
  type DiningKind,
  type DiningSeason,
} from "./diningCatalog.ts";

export interface ChaletDiningSpot {
  id: string;
  group: DiningGroup;
  category: DiningKind;
  seasons: DiningSeason[];
  nameEn: string;
  nameJa: string;
  cuisineEn: string;
  cuisineJa: string;
  travelEn: string;
  travelJa: string;
  hoursEn: string;
  hoursJa: string;
  noteEn: string;
  noteJa: string;
  winterNoteEn?: string;
  winterNoteJa?: string;
  houseNoteEn?: string;
  houseNoteJa?: string;
  winterHouseNoteEn?: string;
  winterHouseNoteJa?: string;
  mapsUrl: string;
  featuredWinter?: boolean;
  featuredGreen?: boolean;
}

export interface ChaletEssentialItem {
  id: string;
  titleEn: string;
  titleJa: string;
  bodyEn: string;
  bodyJa: string;
}

// Order closest Tangram backyard spots first, then Snowball & Madarao village restaurants, then regional & Tsuruya
const GUIDE_PRIORITY_IDS = [
  "dining-tangram",
  "dining-pinchis-place",
  "dining-white-tree-lodge",
  "dining-marganta",
  "dining-kaizoku-cafe",
  "dining-nojiriko-terrace",
  "dining-snowball-dining-room",
  "dining-rudolf",
  "dining-mister-daruma",
  "dining-donguri-tei",
  "dining-jps-kitchen",
  "dining-akis-pub",
  "dining-sakura",
  "dining-annex-aburaya",
  "dining-chill-cafe",
  "dining-red-tricycle",
  "dining-greenhouse-cafe",
  "dining-pension-pure",
  "dining-village",
  "dining-drop-off-bar",
  "dining-domo",
  "dining-lodge-cafe",
  "dining-unjaune",
  "dining-jazzys",
  "dining-lake-nojiri",
  "dining-myoko-iiyama",
  "dining-obuse-togakushi",
  "dining-tsuruya",
];

export const CHALET_DINING: ChaletDiningSpot[] = [...DINING_CATALOG]
  .sort((a, b) => {
    const ai = GUIDE_PRIORITY_IDS.indexOf(a.id);
    const bi = GUIDE_PRIORITY_IDS.indexOf(b.id);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  })
  .map((d) => ({
    id: d.id,
    group: d.group,
    category: d.kind,
    seasons: d.seasons,
    nameEn: d.nameEn,
    nameJa: d.nameJa,
    cuisineEn: d.cuisineEn,
    cuisineJa: d.cuisineJa,
    travelEn: d.travelEn,
    travelJa: d.travelJa,
    hoursEn: d.noteEn,
    hoursJa: d.noteJa,
    noteEn: d.descriptionEn,
    noteJa: d.descriptionJa,
    winterNoteEn: d.winterDescriptionEn,
    winterNoteJa: d.winterDescriptionJa,
    houseNoteEn: d.houseNoteEn,
    houseNoteJa: d.houseNoteJa,
    winterHouseNoteEn: d.winterHouseNoteEn,
    winterHouseNoteJa: d.winterHouseNoteJa,
    mapsUrl: d.mapsUrl,
    featuredWinter: d.featuredWinter,
    featuredGreen: d.featuredGreen,
  }));

export const CHALET_ESSENTIALS: ChaletEssentialItem[] = [
  {
    id: "e-access",
    titleEn: "Lifts, Onsen & Shinkansen",
    titleJa: "リフト・温泉・新幹線アクセス",
    bodyEn:
      "6-min walk up the lane to Tangram Quads #3 & #5 and Hotel Tangram Onsen · 8-min drive to Madarao Kogen Village · 22-min drive to JR Iiyama Shinkansen Station.",
    bodyJa:
      "タングラム第3・第5クワッド＆ホテルタングラム温泉まで徒歩約6分 ／ 斑尾高原ビレッジまで車約8分 ／ JR飯山駅（北陸新幹線）まで車約22分。",
  },
  {
    id: "e-house",
    titleEn: "Shiki 4 · Maison de Kuma Care",
    titleJa: "ご滞在・館内設備のご案内",
    bodyEn:
      "Please store skis & boards in the dry room/entryway and remove outdoor boots inside. Enjoy the hinoki bath and wood stove responsibly; reach out to Emily anytime for local reservations or support.",
    bodyJa:
      "スキー・スノーボードは玄関のドライスペースをご利用ください。檜風呂や薪ストーブをごゆっくりお楽しみいただき、ご不明点やレストラン予約は Emily（エミリー）までお気軽にご連絡ください。",
  },
  {
    id: "e-emergency",
    titleEn: "Emergency & Ski Patrol",
    titleJa: "緊急連絡先・パトロール",
    bodyEn:
      "Police: 110 · Ambulance / Fire: 119 · English Medical Helpline (JNTO 24h): 050-3816-2787 · Tangram Ski Circus: 026-258-3511 · Madarao Kogen: 0269-64-3214.",
    bodyJa:
      "警察 110 ／ 救急・消防 119 ／ タングラム斑尾 026-258-3511 ／ 斑尾高原スキー場 0269-64-3214。",
  },
];

export function serializeChaletGuideBundle(): string {
  return JSON.stringify({
    dining: CHALET_DINING,
    essentials: CHALET_ESSENTIALS,
  }).replace(/</g, "\\u003c");
}
