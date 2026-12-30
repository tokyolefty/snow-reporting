/**
 * Curated Chalet Guide & Local Concierge data for Shiki 4 · Maison de Kuma (Snowball Family).
 * Covers dining, après-ski, groceries, house essentials, and emergency contacts.
 */

export interface ChaletDiningSpot {
  id: string;
  category: "dining" | "apres" | "grocery" | "cafe";
  nameEn: string;
  nameJa: string;
  travelEn: string;
  travelJa: string;
  hoursEn: string;
  hoursJa: string;
  noteEn: string;
  noteJa: string;
  mapsUrl: string;
}

export interface ChaletEssentialItem {
  id: string;
  titleEn: string;
  titleJa: string;
  bodyEn: string;
  bodyJa: string;
}

export const CHALET_DINING: ChaletDiningSpot[] = [
  {
    id: "d-tangram",
    category: "dining",
    nameEn: "Hotel Tangram — Restaurant Zigzag & Lounge",
    nameJa: "ホテルタングラム（レストラン ジグザグ＆ラウンジ）",
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    hoursEn: "Breakfast, Lunch & Dinner Buffet · Lounge",
    hoursJa: "朝食・ランチ・ディナーバイキング／ラウンジ",
    noteEn:
      "Closest hot meal right up the lane from Shiki 4—Japanese & Western seasonal buffet plus Bar & Lounge 'THE GLADE' for evening drinks.",
    noteJa:
      "Shiki 4 から歩いてすぐ。信州食材の和洋バイキングや、食後にゆったり寛げるバー＆ラウンジ「THE GLADE」も併設。",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
  },
  {
    id: "d-terrace",
    category: "cafe",
    nameEn: "Nojiriko Terrace Lounge (1,100 m)",
    nameJa: "野尻湖テラス ラウンジ（標高1,100m）",
    travelEn: "Tangram Quad #5",
    travelJa: "タングラム第5クワッド山頂",
    hoursEn: "Daytime · Weather permitting",
    hoursJa: "日中営業（天候により変動）",
    noteEn:
      "Panoramic mountain café perched above Lake Nojiri & Mt. Myoko—ideal for mid-morning espresso, hot cocoa, or lunch with a view.",
    noteJa:
      "野尻湖と妙高連山を見渡す絶景カフェ。滑走の合間のホットドリンクやグリーンシーズンの展望ランチに最高です。",
    mapsUrl: "https://maps.google.com/?q=Nojiriko+Terrace+Tangram",
  },
  {
    id: "d-madarao-village",
    category: "apres",
    nameEn: "Madarao Village — Aki's Pub, Rudolph & Izakayas",
    nameJa: "斑尾高原エリア（居酒屋・ラーメン・パブ）",
    travelEn: "10 min drive",
    travelJa: "車で約10分",
    hoursEn: "17:00–22:00 (Book ahead in peak winter)",
    hoursJa: "17:00〜22:00（繁忙期は事前予約推奨）",
    noteEn:
      "Cozy mountain village dining: Aki's Pub & Café for burgers & craft beer, local ramen shops, izakayas, and wine bars. Reserve dinner early during Dec–Feb!",
    noteJa:
      "斑尾高原中心部には人気のパブやラーメン店、地元居酒屋が点在。12〜2月のピーク期は夕食の事前予約がおすすめです。",
    mapsUrl: "https://maps.google.com/?q=Akis+Pub+Cafe+Madarao",
  },
  {
    id: "d-nojiri-cafes",
    category: "cafe",
    nameEn: "Lake Nojiri — Lakeside Cafés, Lamp & Soba",
    nameJa: "野尻湖畔（カフェ・ランプ・信州そば）",
    travelEn: "10 min drive",
    travelJa: "車で約10分",
    hoursEn: "11:00–16:00 (Check seasonal days)",
    hoursJa: "11:00〜16:00（季節により定休日あり）",
    noteEn:
      "Relaxed lakeside dining, specialty coffee, burgers at Guest House Lamp, and hand-cut Nagano soba overlooking Lake Nojiri.",
    noteJa:
      "ゲストハウスLAMPのレストランや湖畔カフェ、地元名物の手打ち信州そばなど、ドライブがてらのランチにぴったり。",
    mapsUrl: "https://maps.google.com/?q=Guest+House+LAMP+Nojiri",
  },
  {
    id: "d-tsuruya",
    category: "grocery",
    nameEn: "Tsuruya Supermarket (Iiyama) & 7-Eleven / Lawson",
    nameJa: "ツルヤ飯山店（スーパー）＆ コンビニ各種",
    travelEn: "18–20 min drive",
    travelJa: "車で約18〜20分",
    hoursEn: "Tsuruya 09:30–20:00 · Conbini 24h",
    hoursJa: "ツルヤ 9:30〜20:00 ／ コンビニ24時間",
    noteEn:
      "Nagano's famous gourmet supermarket for fresh sashimi, wagyu, Shinshu sake, local apple juice, and chalet breakfast supplies—plus 24h convenience stores along the Iiyama route.",
    noteJa:
      "長野県民に愛されるご当地スーパー「ツルヤ」は品揃え抜群。信州ワイン・地酒・新鮮食材の買い出しに最適です。",
    mapsUrl: "https://maps.google.com/?q=Tsuruya+Iiyama+Nagano",
  },
];

export const CHALET_ESSENTIALS: ChaletEssentialItem[] = [
  {
    id: "e-access",
    titleEn: "Lifts, Onsen & Shinkansen",
    titleJa: "リフト・温泉・新幹線アクセス",
    bodyEn:
      "6-min walk up the lane to Tangram Quads #3 & #5 and Hotel Tangram Onsen · 10-min drive to Madarao Kogen Village · 22-min drive to JR Iiyama Shinkansen Station.",
    bodyJa:
      "タングラム第3・第5クワッド＆ホテルタングラム温泉まで徒歩約6分 ／ 斑尾高原まで車約10分 ／ JR飯山駅（北陸新幹線）まで車約22分。",
  },
  {
    id: "e-house",
    titleEn: "Shiki 4 · Maison de Kuma Care",
    titleJa: "ご滞在・館内設備のご案内",
    bodyEn:
      "Please store skis & boards in the dry room/entryway and remove outdoor boots inside. Enjoy the hinoki bath and hearth responsibly; reach out to your Snowball Family host anytime for local reservations or support.",
    bodyJa:
      "スキー・スノーボードは玄関のドライスペースをご利用ください。檜風呂や暖炉をごゆっくりお楽しみいただき、ご不明点やレストラン予約は Snowball Family コンシェルジュまでお気軽にご連絡ください。",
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
