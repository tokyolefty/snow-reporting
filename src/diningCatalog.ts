/**
 * Canonical Single Source of Truth for Dining, Après-Ski, Provisions & Onsen
 * for Shiki 4 · Maison de Kuma (Snowball Family).
 *
 * Consumed directly by:
 *   1. In-chalet tablet display (Winter Activities, Green Season Activities, Chalet Guide)
 *   2. Public JSON API at /api/dining for maisondekuma.com (/dining-onsen & /ja/dining-onsen)
 */

export type DiningGroup = "tangram" | "madarao_village" | "regional";
export type DiningSeason = "winter" | "green";
export type DiningKind = "dining" | "apres" | "cafe" | "grocery";

export interface UnifiedDiningSpot {
  id: string;
  group: DiningGroup;
  seasons: DiningSeason[];
  kind: DiningKind;
  nameEn: string;
  nameJa: string;
  cuisineEn: string;
  cuisineJa: string;
  areaEn: string;
  areaJa: string;
  travelEn: string;
  travelJa: string;
  /** Website-style zone label (matches maisondekuma.com cards) */
  zoneEn: string;
  zoneJa: string;
  seasonEn: string;
  seasonJa: string;
  /** Concise note / booking tip / hours */
  noteEn: string;
  noteJa: string;
  descriptionEn: string;
  descriptionJa: string;
  /** Optional winter-specific overrides when green & winter vibes differ (e.g. Lake Nojiri LAMP) */
  winterDescriptionEn?: string;
  winterDescriptionJa?: string;
  winterSeasonEn?: string;
  winterSeasonJa?: string;
  /** Optional warm 1-line personal chalet recommendation ("Our House Pick") */
  houseNoteEn?: string;
  houseNoteJa?: string;
  winterHouseNoteEn?: string;
  winterHouseNoteJa?: string;
  /** Full Google Maps search query for maisondekuma.com links */
  mapsQuery: string;
  /** Compact Google Maps URL (<= 75 bytes) for crisp fast-scanning tablet QR codes */
  mapsUrl: string;
  websiteUrl?: string;
  websiteLabelEn?: string;
  websiteLabelJa?: string;
  featuredWinter?: boolean;
  featuredGreen?: boolean;
}

export interface UnifiedOnsenSpot {
  id: string;
  distanceEn: string;
  distanceJa: string;
  seasonEn: string;
  seasonJa: string;
  nameEn: string;
  nameJa: string;
  descriptionEn: string;
  descriptionJa: string;
  mapsQuery?: string;
  mapsUrl?: string;
  websiteUrl?: string;
}

export const DINING_CATALOG: UnifiedDiningSpot[] = [
  // =========================================================================
  // TANGRAM AREA RESTAURANTS & CAFÉS (Right in Shiki 4's Backyard — 2–6 Min!)
  // =========================================================================
  {
    id: "dining-pinchis-place",
    group: "tangram",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Pinchi's Place",
    nameJa: "ピンチズ プレイス（The Brueys Lodge）",
    cuisineEn: "Seasonal Small Plates & Craft Cocktails",
    cuisineJa: "旬の小皿料理＆クラフトカクテル",
    areaEn: "Tangram (The Brueys Lodge)",
    areaJa: "タングラムエリア",
    travelEn: "3 min drive",
    travelJa: "車で約3分",
    zoneEn: "3-Min Drive · Tangram Area",
    zoneJa: "車3分（タングラムエリア）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "GF-friendly kitchen · Reserve ahead",
    noteJa: "グルテンフリー対応・要予約推奨",
    descriptionEn:
      "Lively neighborhood favorite at The Brueys Lodge right in Tangram—bold, seasonal sharing plates crafted from local Nagano ingredients paired with creative craft cocktails.",
    descriptionJa:
      "タングラム至近の The Brueys Lodge 内にある人気ダイニング＆バー。長野の旬食材を使った創作シェアプレートと本格カクテルが楽しめます。",
    mapsQuery: "The Brueys Lodge, Tangram Madarao, Shinano, Nagano",
    mapsUrl: "https://maps.google.com/?q=The+Brueys+Lodge+Tangram",
    websiteUrl: "https://thebrueys.com/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
    featuredWinter: true,
  },
  {
    id: "dining-white-tree-lodge",
    group: "tangram",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "White Tree Lodge",
    nameJa: "ホワイトツリーロッジ",
    cuisineEn: "Japanese Hot Pots, Set Meals & Craft Beer",
    cuisineJa: "手作り和食・鍋・ピザ＆地ビール",
    areaEn: "Tangram Base",
    areaJa: "タングラム ベース周辺",
    travelEn: "5 min walk / 2 min drive",
    travelJa: "徒歩5分・車2分",
    zoneEn: "5-Min Walk · Tangram Base",
    zoneJa: "徒歩5分（タングラム）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Cozy Japanese-Kiwi lodge dining",
    noteJa: "アットホームなロッジダイニング",
    descriptionEn:
      "Warm Japanese-Kiwi family-run lodge steps from Tangram's lifts serving comforting homemade Japanese set meals, steaming hot pots, crisp pizzas, and local craft beers.",
    descriptionJa:
      "タングラムのリフト至近にある温かな家族経営ロッジ。ほっとする手作り和食定食やお鍋、ピザと地元クラフトビールが味わえます。",
    mapsQuery: "White Tree Lodge, Tangram Madarao, Shinano, Nagano",
    mapsUrl: "https://maps.google.com/?q=White+Tree+Lodge+Tangram",
    websiteUrl: "https://whitetreelodge.com/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
  },
  {
    id: "dining-marganta",
    group: "tangram",
    seasons: ["winter", "green"],
    kind: "dining",
    nameEn: "Marganta",
    nameJa: "マルガンタ（Mountain Resort Marganta）",
    cuisineEn: "Seasonal Course Dining, Rolls & Regional Wine",
    cuisineJa: "信州創作コース・ロール寿司＆ワイン",
    areaEn: "Tangram Area",
    areaJa: "タングラムエリア",
    travelEn: "3 min drive",
    travelJa: "車で約3分",
    zoneEn: "3-Min Drive · Tangram Area",
    zoneJa: "車3分（タングラムエリア）",
    seasonEn: "Winter & Select Green Dates",
    seasonJa: "冬季・グリーン期一部営業",
    noteEn: "Reservations recommended",
    noteJa: "事前予約推奨",
    descriptionEn:
      "Charming European-style alpine lodge and dining room right near Tangram, celebrated for seasonal Shinshu dishes, sushi rolls, tapas, and curated regional Nagano wines and sake.",
    descriptionJa:
      "タングラム周辺の落ち着いた欧風ロッジダイニング。信州の季節食材を活かした創作コースやロール寿司、タパスと長野ワイン・地酒が評判です。",
    mapsQuery: "Mountain Resort Marganta, Shinano, Nagano",
    mapsUrl: "https://maps.google.com/?q=Mountain+Resort+Marganta",
  },
  {
    id: "dining-kaizoku-cafe",
    group: "tangram",
    seasons: ["winter"],
    kind: "cafe",
    nameEn: "Kaizoku Cafe",
    nameJa: "カイゾク カフェ",
    cuisineEn: "Fresh-Baked Sandwiches, Coffee & Après",
    cuisineJa: "焼きたてパンのサンド＆スペシャリティコーヒー",
    areaEn: "Tangram Area",
    areaJa: "タングラムエリア",
    travelEn: "3 min drive",
    travelJa: "車で約3分",
    zoneEn: "3-Min Drive · Tangram Area",
    zoneJa: "車3分（タングラムエリア）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Great for coffee & ski-day lunches",
    noteJa: "モーニングコーヒー＆ランチに最適",
    descriptionEn:
      "Beloved local mountain café serving generous gourmet sandwiches on freshly baked bread (with gluten-free options), pastries, rich espresso, and relaxed après-ski drinks.",
    descriptionJa:
      "焼きたてパンのボリューム満点サンドイッチ（グルテンフリー対応あり）や焼き菓子、本格コーヒーが楽しめるタングラム周辺の人気カフェ。",
    mapsQuery: "Kaizoku Cafe, Tangram Madarao, Shinano, Nagano",
    mapsUrl: "https://maps.google.com/?q=Kaizoku+Cafe+Madarao+Nagano",
  },

  // =========================================================================
  // MADARAO VILLAGE RESTAURANTS & IZAKAYAS (7–8 Min Drive Over the Ridge)
  // =========================================================================
  {
    id: "dining-snowball-dining-room",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Snowball Dining Room",
    nameJa: "スノーボール ダイニングルーム",
    cuisineEn: "Euro-Japanese Fusion, Wine & Whisky",
    cuisineJa: "欧風＆和フュージョン・ワイン＆ウイスキー",
    areaEn: "Madarao Village (Snowball Chalet)",
    areaJa: "斑尾高原（スノーボールシャレー）",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Sister Snowball Family dining room · Book with Emily",
    noteJa: "Snowball Family 姉妹ダイニング・Emilyへ予約相談可",
    descriptionEn:
      "Intimate boutique dining room inside our sister property Snowball Chalet, serving refined Euro-Japanese sharing plates made with local Nagano produce alongside cocktails, wine, and Japanese whisky.",
    descriptionJa:
      "姉妹施設スノーボールシャレー内の洗練されたダイニング。信州食材を活かした欧風＆和フュージョン料理、ワイン、ジャパニーズウイスキーをゆったり堪能できます。",
    houseNoteEn:
      "Right in our Snowball Family — ask Emily to book you a table for a cozy cheese board, wine, and dinner evening.",
    houseNoteJa:
      "同じ Snowball Family のダイニング。チーズ＆ワインやディナーのお席は Emily までお気軽にご相談ください。",
    mapsQuery: "Snowball Chalet, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Snowball+Chalet+Madarao",
    websiteUrl: "https://www.snowballjapan.com/",
    websiteLabelEn: "Snowball",
    websiteLabelJa: "公式サイト",
    featuredWinter: true,
  },
  {
    id: "dining-rudolf",
    group: "madarao_village",
    seasons: ["winter", "green"],
    kind: "dining",
    nameEn: "Restaurant Rudolf",
    nameJa: "レストラン ルドルフ",
    cuisineEn: "Wood-Fired Pizza & Japanese-Italian",
    cuisineJa: "薪窯ピザ＆イタリアン",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter & Select Summer Dates",
    seasonJa: "冬季・夏期一部営業",
    noteEn: "Reservations strongly recommended",
    noteJa: "冬季は事前予約が必須",
    descriptionEn:
      "Beloved family-run trattoria celebrated for authentic wood-fired pizzas, pastas, gratins, and warm alpine hospitality.",
    descriptionJa:
      "地元ファミリーが営む斑尾屈指の人気店。香ばしい本格薪窯ピザ、パスタ、グラタンと心温まるおもてなしが魅力。",
    houseNoteEn:
      "Our #1 chalet dinner tradition — the wood-fired pizza sells out early, so ask Emily to book a few days ahead.",
    houseNoteJa:
      "わが家いちばんの定番ディナー。薪窯ピザはすぐ売り切れるので、数日前に Emily へ予約をお願いするのがおすすめ。",
    mapsQuery: "Restaurant Rudolf, Madarao Kogen, Nagano",
    mapsUrl: "https://maps.google.com/?q=Restaurant+Rudolf+Madarao",
    featuredWinter: true,
  },
  {
    id: "dining-akis-pub",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "apres",
    nameEn: "Aki's Pub & Café",
    nameJa: "アキズ パブ＆カフェ",
    cuisineEn: "Café, Wood-Oven Pizza & Après-Ski Pub",
    cuisineJa: "カフェ・薪窯ピザ＆アプレスキー",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "All-day hub near Madarao base",
    noteJa: "斑尾ベース至近の定番スポット",
    descriptionEn:
      "Espresso, pastries, and wood-oven pizzas by day; lively evening pub serving craft beer, cocktails, ramen, and wagyu bites.",
    descriptionJa:
      "昼はエスプレッソ・焼きたてパン・ピザ、夜はクラフトビール、カクテル、ラーメン、和牛おつまみで賑わいます。",
    mapsQuery: "Aki's Pub & Cafe, Madarao Kogen, Nagano",
    mapsUrl: "https://maps.google.com/?q=Akis+Pub+Cafe+Madarao",
    websiteUrl: "https://naganooutdoorsports.jp/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
    featuredWinter: true,
  },
  {
    id: "dining-mister-daruma",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "apres",
    nameEn: "Mister Daruma",
    nameJa: "ミスターだるま",
    cuisineEn: "Japanese Tapas & Craft Cocktails",
    cuisineJa: "創作和食タパス＆カクテル",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Reserve ahead on peak dates",
    noteJa: "ハイシーズンは要予約",
    descriptionEn:
      "Energetic village favorite known for inventive izakaya sharing plates and some of the best cocktails in Madarao.",
    descriptionJa:
      "洗練された居酒屋小皿料理と斑尾屈指のオリジナルカクテルが楽しめる活気あふれる人気店。",
    mapsQuery: "Mister Daruma, Madarao Kogen, Nagano",
    mapsUrl: "https://maps.google.com/?q=Mister+Daruma+Madarao",
    featuredWinter: true,
  },
  {
    id: "dining-donguri-tei",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Donguri-tei",
    nameJa: "どんぐり亭",
    cuisineEn: "Charcoal Wagyu Yakiniku & Shabu-Shabu",
    cuisineJa: "備長炭 和牛焼肉＆しゃぶしゃぶ",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Local shuttle often available",
    noteJa: "送迎サービス対応あり（要確認）",
    descriptionEn:
      "Interactive Japanese BBQ where you grill premium Wagyu beef, Nagano pork, and seasonal vegetables over binchotan charcoal.",
    descriptionJa:
      "厳選和牛や信州ポーク、旬野菜を備長炭でじっくり焼き上げる本格炭火焼肉・しゃぶしゃぶの名店。",
    houseNoteEn:
      "Unbeatable after a deep powder day — sizzling wagyu over charcoal, and they often run a local shuttle so nobody has to drive.",
    houseNoteJa:
      "パウダーを滑り倒した夜に最高。炭火和牛を囲んで、送迎シャトルを使えばみんなで乾杯できます。",
    mapsQuery: "Donguri-tei, Madarao Kogen, Nagano",
    mapsUrl: "https://maps.google.com/?q=Donguri-tei+Madarao+Nagano",
    websiteUrl: "https://donguritei.net/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
    featuredWinter: true,
  },
  {
    id: "dining-sakura",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Sakura",
    nameJa: "さくら",
    cuisineEn: "Hiroshima-Style Okonomiyaki",
    cuisineJa: "広島風お好み焼き",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Cozy log-cabin dining",
    noteJa: "温もりあふれるログハウス",
    descriptionEn:
      "Intimate timber cabin run by a longtime local couple, sizzling hearty savory pancakes on the teppan beside a roaring fire.",
    descriptionJa:
      "ベテランご夫婦が営むログハウス店で、暖炉の炎を眺めながら鉄板で焼き上げるアツアツのお好み焼きを堪能。",
    houseNoteEn:
      "Pull up a chair by the roaring fire in this tiny log cabin — pure old-school Nagano warmth.",
    houseNoteJa:
      "暖炉の火を眺めながら鉄板を囲む小さなログハウス。昔の長野そのままの温もりを感じるお気に入りです。",
    mapsQuery: "Sakura Okonomiyaki, Madarao Kogen, Nagano",
    mapsUrl: "https://maps.google.com/?q=Sakura+Okonomiyaki+Madarao",
    websiteUrl: "https://www.sakura-okonomiyaki.com/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
  },
  {
    id: "dining-lodge-cafe",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "The Lodge Cafe",
    nameJa: "ザ・ロッジカフェ",
    cuisineEn: "Traditional Japanese, Soba & Sake",
    cuisineJa: "手打ちそば・手作り餃子＆日本酒",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Near Snowball Chalet",
    noteJa: "スノーボールシャレー付近",
    descriptionEn:
      "Chef Abe-san's welcoming kitchen serving handmade gyoza, soba, sushi, agedashi tofu, and curated Nagano sake.",
    descriptionJa:
      "阿部シェフが腕を振るう和食キッチン。手作り餃子、そば、揚げ出し豆腐と厳選された長野の地酒が楽しめます。",
    mapsQuery: "The Lodge Cafe, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=The+Lodge+Cafe+Madarao+Iiyama",
  },
  {
    id: "dining-unjaune",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "apres",
    nameEn: "Unjaune",
    nameJa: "アンジョーヌ（Unjaune）",
    cuisineEn: "Gourmet Burgers, Craft Beer & Whisky",
    cuisineJa: "グルメバーガー・クラフトビール＆ウイスキー",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Casual après-ski favorite",
    noteJa: "カジュアルなアプレスキーに最適",
    descriptionEn:
      "High-energy alpine bar pouring craft beers and Japanese whisky alongside stacked gourmet burgers.",
    descriptionJa:
      "ボリューム満点の本格バーガーにクラフトビールやジャパニーズウイスキーを合わせる人気バー。",
    mapsQuery: "Unjaune, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Unjaune+Madarao+Kogen+Iiyama",
  },
  {
    id: "dining-jazzys",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "apres",
    nameEn: "Jazzy's Cafe",
    nameJa: "ジャジーズ カフェ",
    cuisineEn: "Izakaya Plates, Steaks & Jazz",
    cuisineJa: "居酒屋小皿・ステーキ＆ジャズ",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Intimate evening spot",
    noteJa: "大人の隠れ家ナイトスポット",
    descriptionEn:
      "Funky, music-filled hideaway run by Mr. Jazzy, offering relaxed Japanese sharing plates, steaks, and nightcaps.",
    descriptionJa:
      "心地よいジャズが流れるアットホームな店内で、ステーキや和風タパス、ナイトキャップをゆっくり味わえます。",
    mapsQuery: "Jazzy's Cafe, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Jazzys+Cafe+Madarao+Iiyama",
  },
  {
    id: "dining-jps-kitchen",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "JPS Kitchen",
    nameJa: "JPS キッチン（火・土のみ営業）",
    cuisineEn: "Organic Mediterranean Multi-Course Dining",
    cuisineJa: "オーガニック地中海コース料理",
    areaEn: "Madarao Village (Yamanoya)",
    areaJa: "斑尾高原（やまのや）",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter · Tue & Sat Only",
    seasonJa: "冬季（火・土曜のみ営業）",
    noteEn: "Tue & Sat only · Advance booking essential",
    noteJa: "火曜・土曜限定・要事前予約",
    descriptionEn:
      "Intimate fine-dining table hosted at Yamanoya lodge on Tuesday and Saturday evenings only—scratch-made organic Mediterranean courses crafted from local Nagano harvests with paired wines and sake.",
    descriptionJa:
      "火曜と土曜の夜だけ開く特別なダイニング。長野のオーガニック食材で一から仕立てる地中海風コース料理とワイン・日本酒ペアリングが魅力（要予約）。",
    mapsQuery: "Yamanoya Lodge, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Yamanoya+Madarao+Kogen",
    featuredWinter: true,
  },
  {
    id: "dining-annex-aburaya",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Annex Aburaya",
    nameJa: "アネックス 油屋",
    cuisineEn: "Ramen, Donburi & Japanese Comfort Food",
    cuisineJa: "ラーメン・丼もの＆和食定番",
    areaEn: "Madarao Base (Slopeside)",
    areaJa: "斑尾高原ゲレンデ前",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Slopeside classic · Great for ramen",
    noteJa: "ゲレンデ至近・熱々ラーメンが人気",
    descriptionEn:
      "Long-standing family-run slopeside lodge serving steaming bowls of Japanese ramen, hearty donburi rice bowls, and comforting bento favorites right opposite Madarao's ticket area.",
    descriptionJa:
      "スキー場目の前の老舗ロッジ。冷えた体に染みわたる本格ラーメンや丼もの、定番和食ランチ＆ディナーで親しまれています。",
    mapsQuery: "Annex Aburaya, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Annex+Aburaya+Madarao",
    websiteUrl: "https://annex-aburaya.com/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
  },
  {
    id: "dining-chill-cafe",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "cafe",
    nameEn: "Chill Cafe",
    nameJa: "チル カフェ＆バー（Chill Madarao）",
    cuisineEn: "Healthy Bowls, Japanese Tapas & Cocktails",
    cuisineJa: "ヘルシーボウル・創作タパス＆カクテル",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Bright daytime bowls & evening bar",
    noteJa: "昼はヘルシーボウル・夜はバー営業",
    descriptionEn:
      "Stylish café and bar at Chill Madarao steps from the slopes—fresh nourish bowls and coffee by day, creative Japanese share plates, local craft beer, and cocktails after dark.",
    descriptionJa:
      "ゲレンデすぐ近くのスタイリッシュなカフェ＆バー。彩り豊かなヘルシーボウルやコーヒー、夜は創作タパスとクラフトビール＆カクテルが楽しめます。",
    mapsQuery: "Chill Madarao, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Chill+Madarao+Iiyama",
    websiteUrl: "https://chillmadarao.com/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
  },
  {
    id: "dining-red-tricycle",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "apres",
    nameEn: "Red Tricycle",
    nameJa: "レッド トライシクル",
    cuisineEn: "Street Tacos, Grilled Skewers & Margaritas",
    cuisineJa: "タコス・グリル串＆マルガリータ",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Lively après-ski flavors",
    noteJa: "活気あるアプレスキーにぴったり",
    descriptionEn:
      "Vibrant Madarao favorite dishing up bold Mexican-inspired street tacos, char-grilled skewers, house-made guacamole, and cold margaritas with an upbeat mountain crowd.",
    descriptionJa:
      "スパイス香るタコスや炭火グリル串、自家製ワカモレ、冷たいマルガリータで盛り上がる斑尾の人気アプレスキー＆ダイニング。",
    mapsQuery: "Red Tricycle, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Red+Tricycle+Madarao",
  },
  {
    id: "dining-greenhouse-cafe",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Greenhouse Cafe",
    nameJa: "グリーンハウス カフェ",
    cuisineEn: "Sushi, Handmade Gyoza, Burgers & Pub",
    cuisineJa: "寿司・手作り餃子・バーガー＆パブ",
    areaEn: "Madarao Mountain Lodge",
    areaJa: "斑尾マウンテンロッジ内",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Family-friendly · Veg options available",
    noteJa: "ファミリー歓迎・ベジタリアン対応あり",
    descriptionEn:
      "Relaxed mountain pub and izakaya inside Madarao Mountain Lodge serving sushi, handmade gyoza, juicy burgers, tacos, vegetarian dishes, craft beer, sake, and Australian wines.",
    descriptionJa:
      "斑尾マウンテンロッジ内の居心地よいパブ＆カフェ。お寿司や手作り餃子、バーガー、ベジタリアン料理まで幅広いメニューとワイン・地ビールが揃います。",
    mapsQuery: "Madarao Mountain Lodge, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Madarao+Mountain+Lodge",
  },
  {
    id: "dining-pension-pure",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Pension Pure",
    nameJa: "ペンション ピュア",
    cuisineEn: "Home-Style Japanese-Western & Oden",
    cuisineJa: "家庭的な和洋コース＆おでん",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原ビレッジ",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Heartfelt traditional Japanese hospitality",
    noteJa: "心温まる老舗ペンションの手料理",
    descriptionEn:
      "Long-running family-operated Japanese pension opening its warm dining room for lovingly prepared home-style courses—slow-simmered oden, fresh sashimi, and grilled local pork.",
    descriptionJa:
      "長年地元で愛される家族経営のペンション。じっくり煮込んだおでんや刺身、地元ポークなど心のこもった家庭的和洋料理でおもてなししてくれます。",
    mapsQuery: "Pension Pure, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Pension+Pure+Madarao",
    websiteUrl: "https://madarao-pure.com/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
  },
  {
    id: "dining-village",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Village",
    nameJa: "レストラン ヴィレッジ（斑尾バカンス村）",
    cuisineEn: "Wood-Stove Bistro, Lasagna & Set Courses",
    cuisineJa: "薪ストーブのビストロ・ラザニア＆コース",
    areaEn: "Madarao Vacances Village",
    areaJa: "斑尾バカンス村",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Limited seats · Reserve ahead",
    noteJa: "席数限定・事前予約推奨",
    descriptionEn:
      "Cozy timber-walled winter restaurant warmed by a central wood stove, serving hearty Italian-Japanese bistro favorites like bubbling lasagna, grilled meats, and seasonal set courses.",
    descriptionJa:
      "薪ストーブが灯る木の温もりあふれる冬季限定ビストロ。熱々のラザニアや肉・魚のコース、旬の地元料理をゆっくり味わえます（要予約）。",
    mapsQuery: "Madarao Vacances Village, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Madarao+Vacances+Village",
    websiteUrl: "https://madarao15.jp/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
  },
  {
    id: "dining-drop-off-bar",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "apres",
    nameEn: "Drop Off Bar",
    nameJa: "ドロップオフ バー",
    cuisineEn: "Après-Ski Bar, Tapas & Craft Beer",
    cuisineJa: "アプレスキーバー・タパス＆クラフトビール",
    areaEn: "Madarao Village",
    areaJa: "斑尾高原中心部",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "Lively social après-ski hub",
    noteJa: "斑尾で人気のアプレスキー社交場",
    descriptionEn:
      "Energetic village social hub in the heart of Madarao's dining strip pouring cold Asahi & Shiga Kogen craft beers, cocktails, and eclectic international tapas, pies, and bar bites.",
    descriptionJa:
      "斑尾高原のレストラン街中心にある活気あふれる人気バー。生ビールや志賀高原クラフトビール、カクテルと一緒に多国籍タパスや軽食が楽しめます。",
    mapsQuery: "Drop Off Bar, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Drop+Off+Bar+Madarao",
  },
  {
    id: "dining-domo",
    group: "madarao_village",
    seasons: ["winter"],
    kind: "dining",
    nameEn: "Domo",
    nameJa: "ドーモ（NYスタイルピザ）",
    cuisineEn: "New York–Style 18\" Pizza & Takeaway",
    cuisineJa: "本格NYスタイル 18インチピザ＆テイクアウト",
    areaEn: "Madarao Village (Hotel Domo)",
    areaJa: "斑尾高原（ホテル ドーモ）",
    travelEn: "8 min drive",
    travelJa: "車で約8分",
    zoneEn: "7–8 Min Drive Over the Ridge",
    zoneJa: "車で7〜8分（斑尾高原）",
    seasonEn: "Winter",
    seasonJa: "冬季",
    noteEn: "By the slice, whole pies & takeaway",
    noteJa: "1カット〜ホール注文＆テイクアウトOK",
    descriptionEn:
      "Modern Madarao hangout famous for crisp New York–style big-slice pizza and whole 18-inch pies (cheese, pepperoni & daily specials), plus cold beers, wine, and house tiramisu.",
    descriptionJa:
      "ビッグサイズの本格ニューヨークスタイルピザ（1カットまたは18インチホール）と冷たいビール・ティラミスが人気のモダンなスポット。テイクアウトにも便利！",
    mapsQuery: "Domo Madarao, Madarao Kogen, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Domo+Madarao+Nagano",
    websiteUrl: "https://domomadarao.com/",
    websiteLabelEn: "Site",
    websiteLabelJa: "公式サイト",
  },

  // =========================================================================
  // TANGRAM, LAKE NOJIRI, MYOKO, OBUSE/TOGAKUSHI & IN-LODGE PROVISIONS
  // =========================================================================
  {
    id: "dining-tangram",
    group: "tangram",
    seasons: ["winter", "green"],
    kind: "dining",
    nameEn: "Tangram Slopeside Dining & Terrace",
    nameJa: "タングラム ゲレンデ＆テラスダイニング",
    cuisineEn: "Lunch, Buffet & Bar Lounge THE GLADE",
    cuisineJa: "ランチ・バイキング＆バー「THE GLADE」",
    areaEn: "Tangram (Hotel Tangram)",
    areaJa: "タングラム（ホテルタングラム館内）",
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    zoneEn: "6-Min Walk · 2-Min Drive",
    zoneJa: "徒歩6分 · 車2分",
    seasonEn: "Year-Round",
    seasonJa: "通年",
    noteEn: "Breakfast, Lunch, Dinner & Lounge",
    noteJa: "朝食・ランチ・ディナー＆ラウンジ",
    descriptionEn:
      "Inside Tangram Resort down the lane—ideal for hot katsu curry, Shinshu soba, seasonal buffet, and Bar & Lounge THE GLADE in winter, or breezy golf-clubhouse and terrace meals in green season.",
    descriptionJa:
      "すぐ先のタングラムリゾート内。冬はカツカレーや信州そば、和洋バイキング＆バー「THE GLADE」、夏はゴルフクラブハウスや爽やかなテラス席で食事が楽しめます。",
    winterDescriptionEn:
      "Right up the lane inside Hotel Tangram—ideal for steaming katsu curry and Shinshu soba between runs, seasonal Japanese-Western dinner buffet, or evening cocktails at Bar & Lounge THE GLADE.",
    winterDescriptionJa:
      "Shiki 4 から歩いてすぐのホテルタングラム内。滑走の合間のカツカレーや信州そば、夜は信州食材の和洋バイキングやバー＆ラウンジ「THE GLADE」で寛げます。",
    houseNoteEn:
      "Easiest 6-minute walk when nobody feels like driving — great for hot katsu curry lunches or an evening nightcap at THE GLADE.",
    houseNoteJa:
      "車を出したくない夜に一番近い徒歩6分。熱々カツカレーのランチにも、食後の「THE GLADE」での一杯にも重宝します。",
    mapsQuery: "Tangram Madarao Tokyu Resort, Shinano, Nagano",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
    websiteUrl: "https://www.tangram.jp/eng/",
    websiteLabelEn: "Resort Site",
    websiteLabelJa: "公式サイト",
    featuredWinter: true,
    featuredGreen: true,
  },
  {
    id: "dining-nojiriko-terrace",
    group: "tangram",
    seasons: ["winter", "green"],
    kind: "cafe",
    nameEn: "Nojiriko Terrace Lounge (1,100 m)",
    nameJa: "野尻湖テラス ラウンジ（標高1,100m）",
    cuisineEn: "Panoramic Sky Café & Drinks",
    cuisineJa: "絶景スカイカフェ＆ドリンク",
    areaEn: "Tangram Quad #5 Summit",
    areaJa: "タングラム第5クワッド山頂",
    travelEn: "Tangram Quad #5",
    travelJa: "第5クワッド山頂",
    zoneEn: "Tangram Quad #5 · 1,100 m",
    zoneJa: "第5クワッド山頂・標高1,100m",
    seasonEn: "Year-Round (Weather permitting)",
    seasonJa: "通年（天候により変動）",
    noteEn: "Daytime · 10:00–15:30",
    noteJa: "日中営業 10:00〜15:30",
    descriptionEn:
      "Panoramic mountain café perched above Lake Nojiri and Mt. Myoko—ideal for mid-morning espresso, hot cocoa, or lunch with Northern Alps views.",
    descriptionJa:
      "野尻湖と妙高連山を見渡す絶景カフェ。滑走の合間のホットドリンクやグリーンシーズンの展望ランチに最高です。",
    mapsQuery: "Nojiriko Terrace Lounge, Tangram Madarao, Nagano",
    mapsUrl: "https://maps.google.com/?q=Nojiriko+Terrace+Tangram",
    featuredGreen: true,
  },
  {
    id: "dining-lake-nojiri",
    group: "regional",
    seasons: ["green", "winter"],
    kind: "cafe",
    nameEn: "Lake Nojiri — Guest House LAMP & Soba",
    nameJa: "野尻湖畔 — ゲストハウスLAMP＆信州そば",
    cuisineEn: "Burgers, Specialty Coffee & Handmade Soba",
    cuisineJa: "ハンバーガー・カフェ＆手打ち信州そば",
    areaEn: "Lake Nojiri",
    areaJa: "野尻湖畔",
    travelEn: "10–12 min drive",
    travelJa: "車で約10〜12分",
    zoneEn: "12-Min Drive (Included 4WD)",
    zoneJa: "車12分（付属4WD車）",
    seasonEn: "Green Season & Year-Round",
    seasonJa: "グリーンシーズン中心・通年一部営業",
    winterSeasonEn: "Open in Winter (Check weekly off-days)",
    winterSeasonJa: "冬季営業あり（定休日要確認）",
    noteEn: "11:00–16:00 (Check seasonal days)",
    noteJa: "11:00〜16:00（季節により定休日あり）",
    descriptionEn:
      "Enjoy waterside coffee, wood-fired lunches, burgers at Guest House LAMP, and relaxed lakeside terraces around Lake Nojiri between SUP, kayaking, and sightseeing cruises.",
    descriptionJa:
      "ゲストハウスLAMPのレストランや湖畔カフェ、薪窯ダイニング、手打ち信州そばなど、湖の風を感じながらゆったり過ごせます。",
    winterDescriptionEn:
      "Cozy snowy-lakeside lunch escape just 10 minutes down the mountain—hearty burgers, curry, and specialty coffee at Guest House LAMP (home to the famous wood-fired 'The Sauna'), plus nearby handmade Shinshu soba.",
    winterDescriptionJa:
      "山を10分下った雪の野尻湖畔へ。人気薪サウナ「The Sauna」併設のゲストハウスLAMPで味わうハンバーガーやカレー、淹れたてコーヒー、近隣の手打ち信州そばランチが楽しめます。",
    houseNoteEn:
      "Our favorite sunny-morning stop after SUP or bass fishing — great burgers, specialty coffee, and lake breezes.",
    houseNoteJa:
      "朝のSUPやバス釣りのあとに立ち寄るお気に入り。湖風を感じながら味わうバーガーとコーヒーが格別です。",
    winterHouseNoteEn:
      "Great non-ski lunch drive down to snowy Lake Nojiri — pair a burger and hot coffee at LAMP with their famous outdoor Finnish wood-fired sauna.",
    winterHouseNoteJa:
      "滑らない日のドライブランチに最高。雪見の「The Sauna」とLAMPの熱々バーガー＆コーヒーの組み合わせがたまりません。",
    mapsQuery: "Lake Nojiri cafe, Shinano, Nagano",
    mapsUrl: "https://maps.google.com/?q=Guest+House+LAMP+Nojiri",
    websiteUrl: "https://lampinc.co.jp/nojiriko/",
    websiteLabelEn: "LAMP Nojiriko",
    websiteLabelJa: "LAMP野尻湖",
    featuredGreen: true,
  },
  {
    id: "dining-myoko-iiyama",
    group: "regional",
    seasons: ["winter", "green"],
    kind: "dining",
    nameEn: "Myoko Akakura Onsen & Iiyama Soba",
    nameJa: "妙高赤倉温泉街＆飯山の手打ち信州そば",
    cuisineEn: "Wagyu Yakiniku, Sake Bars & Handmade Soba",
    cuisineJa: "和牛焼肉・酒場＆富倉そば・信州そば",
    areaEn: "Myoko Akakura / Iiyama",
    areaJa: "妙高赤倉・飯山市内",
    travelEn: "20–25 min drive",
    travelJa: "車で約20〜25分",
    zoneEn: "20–25 Min Drive (Included 4WD)",
    zoneJa: "車20〜25分（付属4WD車）",
    seasonEn: "Year-Round",
    seasonJa: "通年",
    noteEn: "Evening & Lunch Excursions",
    noteJa: "ディナー＆そばランチ遠征",
    descriptionEn:
      "Drive to Myoko's hot-spring main street for wagyu yakiniku and sake bars, or head down to Iiyama City for authentic handmade Shinshu and Tomikura soba.",
    descriptionJa:
      "妙高赤倉の温泉街で和牛焼肉や酒場めぐり、または飯山市内で本格的な手打ち信州そば（富倉そば等）を堪能できます。",
    mapsQuery: "Akakura Onsen restaurants, Myoko, Niigata",
    mapsUrl: "https://maps.google.com/?q=Akakura+Onsen+Myoko+Niigata",
  },
  {
    id: "dining-obuse-togakushi",
    group: "regional",
    seasons: ["green", "winter"],
    kind: "dining",
    nameEn: "Obuse Chestnut Sweets & Togakushi Soba",
    nameJa: "小布施の栗グルメ＆手打ち戸隠そば",
    cuisineEn: "Sake Breweries, Chestnut Pastries & Soba",
    cuisineJa: "老舗酒蔵・栗菓子＆日本三大そば",
    areaEn: "Obuse & Togakushi",
    areaJa: "小布施・戸隠エリア",
    travelEn: "35–45 min drive",
    travelJa: "車で約35〜45分",
    zoneEn: "35–50 Min Drive (Included 4WD)",
    zoneJa: "車35〜50分（付属4WD車）",
    seasonEn: "Green Season & Year-Round",
    seasonJa: "グリーンシーズン・通年",
    noteEn: "Day-Trip Culinary Classics",
    noteJa: "日帰りドライブの名物グルメ",
    descriptionEn:
      "Pair an Obuse art stroll with historic sake breweries and chestnut confections, or visit Togakushi Shrine for Nagano's most celebrated handmade soba noodles.",
    descriptionJa:
      "小布施町の老舗酒蔵＆栗菓子ランチ、あるいは戸隠神社参拝とセットで日本三大そばの一つ「戸隠そば」を味わう至福の1日。",
    mapsQuery: "Togakushi Soba restaurants, Nagano",
    mapsUrl: "https://maps.google.com/?q=Togakushi+Soba+Nagano",
    featuredGreen: true,
  },
  {
    id: "dining-tsuruya",
    group: "regional",
    seasons: ["winter", "green"],
    kind: "grocery",
    nameEn: "Private Gourmet Kitchen & Tsuruya Provisions",
    nameJa: "本格キッチン＆スーパー「ツルヤ飯山店」",
    cuisineEn: "Gourmet Nagano Supermarket & Local Wine",
    cuisineJa: "ご当地スーパー・信州牛・ワイン＆地酒",
    areaEn: "Iiyama (En Route from Station)",
    areaJa: "飯山市（駅からの途中）",
    travelEn: "18–20 min drive",
    travelJa: "車で約18〜20分",
    zoneEn: "In-Lodge · En Route from Station",
    zoneJa: "別荘内 · 飯山駅からの途中",
    seasonEn: "Year-Round",
    seasonJa: "通年",
    noteEn: "Tsuruya 09:30–20:00 · Conbini 24h",
    noteJa: "ツルヤ 9:30〜20:00 ／ コンビニ24時間",
    descriptionEn:
      "Stop at Nagano's famed Tsuruya Supermarket en route from JR Iiyama Station for Nagano wagyu, fresh sashimi, mountain vegetables, local wine, and sake to cook in your chalet kitchen.",
    descriptionJa:
      "JR飯山駅から別荘へ向かう途中、長野名物スーパー「ツルヤ」に立ち寄り信州牛・鮮魚・高原野菜・信州ワインを調達してシャレーでゆっくりお食事を。",
    houseNoteEn:
      "Don't miss the local Nagano apple juice, fresh sashimi, and Shinshu wine — our favorite way to stock the chalet kitchen for cozy nights in.",
    houseNoteJa:
      "ツルヤオリジナルの信州りんごジュース・お刺身・地ワインは必見。シャレーのキッチンでゆっくり過ごす夜の買い出しに最適です。",
    mapsQuery: "Tsuruya Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Tsuruya+Iiyama+Nagano",
    websiteUrl: "https://www.tsuruya-corp.co.jp/store/iiyama/",
    websiteLabelEn: "Store Info",
    websiteLabelJa: "店舗情報",
  },
];

export const ONSEN_CATALOG: UnifiedOnsenSpot[] = [
  {
    id: "onsen-hinoki-ofuro",
    distanceEn: "In-Lodge Private Ritual",
    distanceJa: "館内プライベート",
    seasonEn: "Year-Round",
    seasonJa: "通年",
    nameEn: "Maison de Kuma Forest-View Ofuro",
    nameJa: "メゾン・ド・クマ 森を望む檜風呂",
    descriptionEn:
      "Soak in your private handcrafted Japanese hinoki soaking tub overlooking quiet snow-draped trees in winter or lush green forest in summer.",
    descriptionJa:
      "冬は雪化粧の木立、夏は深い緑を望む貸切の国産檜風呂。滑走や散策の後に静かな湯浴みをお楽しみください。",
  },
  {
    id: "onsen-tangram",
    distanceEn: "6-Min Walk · 2-Min Drive",
    distanceJa: "徒歩6分 · 車2分",
    seasonEn: "Year-Round",
    seasonJa: "通年",
    nameEn: "Tangram Madarao Tokyu Resort Onsen",
    nameJa: "タングラム斑尾東急リゾート 温泉",
    descriptionEn:
      "Expansive indoor and open-air natural hot spring baths with sauna facilities just down the lane from Maison de Kuma.",
    descriptionJa:
      "メゾン・ド・クマから歩いてすぐ。開放的な露天風呂・大浴場・サウナを備えた天然温泉です。",
    mapsQuery: "Tangram Madarao Tokyu Resort, Shinano, Nagano",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
    websiteUrl: "https://www.tangram.jp/eng/",
  },
  {
    id: "onsen-madarao-hotel",
    distanceEn: "7-Min Drive",
    distanceJa: "車で7分",
    seasonEn: "Year-Round",
    seasonJa: "通年",
    nameEn: "Madarao Kogen Hotel Natural Onsen",
    nameJa: "斑尾高原ホテル 天然温泉",
    descriptionEn:
      "Alkaline mineral waters with panoramic mountain views—a favorite recovery stop after skiing Madarao's tree runs or hiking the Shin'etsu Trail.",
    descriptionJa:
      "美肌の湯として知られるアルカリ性天然温泉と山並みの眺望。ツリーランや信越トレイル後のリカバリーに最適。",
    mapsQuery: "Madarao Kogen Hotel, Iiyama, Nagano",
    mapsUrl: "https://maps.google.com/?q=Madarao+Kogen+Hotel+Nagano",
    websiteUrl: "https://www.madarao.jp/en/hotel",
  },
];

export function getDiningApiPayload() {
  return {
    version: 1,
    updatedAt: "2026-12-30",
    property: "Shiki 4 · Maison de Kuma (Snowball Family)",
    concierge: {
      name: "Emily",
      noteEn:
        "Most Madarao village spots are small and fill quickly during peak winter weeks—message Emily ahead of time to reserve tables or arrange local shuttles.",
      noteJa:
        "斑尾ビレッジの人気店は席数が限られ、冬季ピークはすぐ満席になります。ご予約や送迎の手配はコンシェルジュの Emily（エミリー）までお気軽にご相談ください。",
    },
    tangramRestaurants: DINING_CATALOG.filter((d) => d.group === "tangram"),
    madaraoRestaurants: DINING_CATALOG.filter((d) => d.group === "madarao_village"),
    regionalDining: DINING_CATALOG.filter((d) => d.group === "regional"),
    allDining: DINING_CATALOG,
    onsen: ONSEN_CATALOG,
  };
}
