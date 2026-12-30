/**
 * Canonical Single Source of Truth for Dining, Après-Ski, Provisions & Onsen
 * for Shiki 4 · Maison de Kuma (Snowball Family).
 *
 * Consumed directly by:
 *   1. In-chalet tablet display (Winter Activities, Green Season Activities, Chalet Guide)
 *   2. Public JSON API at /api/dining for maisondekuma.com (/dining-onsen & /ja/dining-onsen)
 */

export type DiningGroup = "madarao_village" | "regional";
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
  /** Optional warm 1-line personal chalet recommendation ("Our House Pick") */
  houseNoteEn?: string;
  houseNoteJa?: string;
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
  // MADARAO VILLAGE RESTAURANTS & IZAKAYAS (7–8 Min Drive Over the Ridge)
  // =========================================================================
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

  // =========================================================================
  // TANGRAM, LAKE NOJIRI, MYOKO, OBUSE/TOGAKUSHI & IN-LODGE PROVISIONS
  // =========================================================================
  {
    id: "dining-tangram",
    group: "regional",
    seasons: ["winter", "green"],
    kind: "dining",
    nameEn: "Tangram Slopeside Dining & Terrace",
    nameJa: "タングラム ゲレンデ＆テラスダイニング",
    cuisineEn: "Lunch, Buffet & Bar Lounge THE GLADE",
    cuisineJa: "ランチ・バイキング＆バー「THE GLADE」",
    areaEn: "Hotel Tangram",
    areaJa: "ホテルタングラム館内",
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
    group: "regional",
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
    nameEn: "Lake Nojiri Lakeside Cafés & Dining (LAMP)",
    nameJa: "野尻湖 湖畔カフェ＆ダイニング（LAMP等）",
    cuisineEn: "Waterside Coffee, Burgers & Soba",
    cuisineJa: "湖畔カフェ・ハンバーガー＆信州そば",
    areaEn: "Lake Nojiri",
    areaJa: "野尻湖畔",
    travelEn: "10–12 min drive",
    travelJa: "車で約10〜12分",
    zoneEn: "12-Min Drive (Included 4WD)",
    zoneJa: "車12分（付属4WD車）",
    seasonEn: "Green Season & Year-Round",
    seasonJa: "グリーンシーズン中心・通年一部営業",
    noteEn: "11:00–16:00 (Check seasonal days)",
    noteJa: "11:00〜16:00（季節により定休日あり）",
    descriptionEn:
      "Enjoy waterside coffee, wood-fired lunches, burgers at Guest House LAMP, and relaxed lakeside terraces around Lake Nojiri between SUP, kayaking, and sightseeing cruises.",
    descriptionJa:
      "ゲストハウスLAMPのレストランや湖畔カフェ、薪窯ダイニング、手打ち信州そばなど、湖の風を感じながらゆったり過ごせます。",
    houseNoteEn:
      "Our favorite sunny-morning stop after SUP or bass fishing — great burgers, specialty coffee, and lake breezes.",
    houseNoteJa:
      "朝のSUPやバス釣りのあとに立ち寄るお気に入り。湖風を感じながら味わうバーガーとコーヒーが格別です。",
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
    madaraoRestaurants: DINING_CATALOG.filter((d) => d.group === "madarao_village"),
    regionalDining: DINING_CATALOG.filter((d) => d.group === "regional"),
    allDining: DINING_CATALOG,
    onsen: ONSEN_CATALOG,
  };
}
