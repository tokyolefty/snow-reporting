/**
 * Curated Winter Non-Ski Activities around Shiki 4 · Maison de Kuma (Tangram, Mt. Madarao & Northern Nagano).
 * Covers natural onsen, snowshoeing, snowmobiling, Lake Nojiri heated smelt-fishing boats,
 * snow monkeys, kamakura snow-hut dining, and historic day outings.
 */

export type WinterActivityCategory = "onsen" | "dining" | "snow" | "family" | "culture";

export interface WinterActivity {
  id: string;
  category: WinterActivityCategory;
  nameEn: string;
  nameJa: string;
  areaEn: string;
  areaJa: string;
  travelEn: string;
  travelJa: string;
  seasonEn: string;
  seasonJa: string;
  hoursEn: string;
  hoursJa: string;
  highlightsEn: string;
  highlightsJa: string;
  mapsUrl: string;
  featured?: boolean;
}

export const WINTER_ACTIVITIES: WinterActivity[] = [
  {
    id: "w-tangram-onsen",
    category: "onsen",
    nameEn: "Tangram Madarao Onsen (Hot Spring)",
    nameJa: "タングラム斑尾温泉（露天風呂・サウナ）",
    areaEn: "Hotel Tangram",
    areaJa: "ホテルタングラム館内",
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "Open daily all winter",
    seasonJa: "冬季毎日営業",
    hoursEn: "13:00–21:00 (Day bath)",
    hoursJa: "13:00〜21:00（日帰り入浴）",
    highlightsEn:
      "Soak in mineral-rich natural hot spring water with an open-air snow rotenburo bath, indoor pools, and cedar sauna just up the lane from Shiki Enclave.",
    highlightsJa:
      "Shiki Enclave から歩いて行ける天然温泉。雪見露天風呂やサウナでスキー後の体を芯から温められます。",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
    featured: true,
  },
  {
    id: "w-snowshoe",
    category: "snow",
    nameEn: "Guided Beech-Forest Snowshoeing",
    nameJa: "斑尾ブナ林・希望湖スノーシューツアー",
    areaEn: "Mt. Madarao & Kibō Lake",
    areaJa: "斑尾高原・希望湖エリア",
    travelEn: "10 min drive",
    travelJa: "車で約10分",
    seasonEn: "Late Dec – Early Apr",
    seasonJa: "12月下旬〜4月上旬",
    hoursEn: "Half-day & 2-hr guided tours",
    hoursJa: "半日・約2時間ガイドツアー",
    highlightsEn:
      "Wander silently through deep Madapow powder under towering beech trees, cross frozen Kibō Lake, and spot kamoshika and hare tracks. Snowshoes & poles included.",
    highlightsJa:
      "静かなブナ林や雪原の希望湖を歩くスノーシュー体験。カモシカや雪うさぎの足跡探しも楽しめます（道具レンタル込み）。",
    mapsUrl: "https://maps.google.com/?q=Madarao+Kogen+Nagano",
    featured: true,
  },
  {
    id: "w-snowmobile",
    category: "snow",
    nameEn: "Tangram & Madarao Snowmobile Tours",
    nameJa: "スノーモービル体験・雪原ツアー",
    areaEn: "Tangram & Madarao Highlands",
    areaJa: "タングラム・斑尾高原",
    travelEn: "6–10 min",
    travelJa: "徒歩6分〜車10分",
    seasonEn: "Late Dec – Mar",
    seasonJa: "12月下旬〜3月",
    hoursEn: "09:30–15:30 (Reserve ahead)",
    hoursJa: "09:30〜15:30（要事前予約）",
    highlightsEn:
      "Guided snowmobile rides over groomed mountain trails and powdery alpine meadows—beginner-friendly with solo or tandem machines and snow-rafting options.",
    highlightsJa:
      "ガイド先導で雪原を駆け抜けるスノーモービル体験。初めての方も安心のレクチャー付き、2人乗りやスノーラフティングも人気。",
    mapsUrl: "https://maps.google.com/?q=Tangram+Ski+Circus+Nagano",
    featured: true,
  },
  {
    id: "w-snow-monkeys",
    category: "culture",
    nameEn: "Jigokudani Snow Monkey Park",
    nameJa: "地獄谷野猿公苑（温泉に入るサル）",
    areaEn: "Yamanouchi / Shiga Kogen",
    areaJa: "山ノ内町・渋温泉エリア",
    travelEn: "50 min drive",
    travelJa: "車で約50分",
    seasonEn: "Open daily all winter",
    seasonJa: "冬季毎日開園",
    hoursEn: "09:00–16:00 (30 min forest walk)",
    hoursJa: "09:00〜16:00（遊歩道徒歩約30分）",
    highlightsEn:
      "World-famous wild Japanese macaques soaking peacefully in steaming outdoor hot springs amidst deep Nagano snow. Pair with historic Shibu Onsen nearby.",
    highlightsJa:
      "雪の中で露天風呂につかる野生のニホンザルを間近で観察できる世界的名所。帰りは風情ある渋温泉の街歩きもおすすめ。",
    mapsUrl: "https://maps.google.com/?q=Jigokudani+Monkey+Park+Nagano",
    featured: true,
  },
  {
    id: "w-wakasagi",
    category: "family",
    nameEn: "Lake Nojiri Heated-Boat Smelt Fishing",
    nameJa: "野尻湖 わかさぎ釣り（暖房ドーム船）",
    areaEn: "Lake Nojiri Marinas",
    areaJa: "野尻湖畔マリーナ各所",
    travelEn: "10 min drive",
    travelJa: "車で約10分",
    seasonEn: "Nov – Early Apr",
    seasonJa: "11月〜4月上旬",
    hoursEn: "08:00–15:00 (Half-day available)",
    hoursJa: "08:00〜15:00（半日プラン有）",
    highlightsEn:
      "Fish for delicate wakasagi pond smelt from inside a cozy stove-heated cabin boat—no freezing required. Many docks fry your catch into fresh tempura afterward.",
    highlightsJa:
      "ストーブ完備の暖かいドーム船内から楽しむ冬の風物詩。釣ったわかさぎはその場で揚げたての天ぷらにできる船宿も。",
    mapsUrl: "https://maps.google.com/?q=Lake+Nojiri+Shinano+Nagano",
  },
  {
    id: "w-kids-park",
    category: "family",
    nameEn: "Tangram Kids Park, Tubing & Snow Rafting",
    nameJa: "タングラム キッズパーク＆スノーラフティング",
    areaEn: "Hotel Tangram Base",
    areaJa: "ホテルタングラム前",
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "Mid Dec – Late Mar",
    seasonJa: "12月中旬〜3月下旬",
    hoursEn: "09:00–16:00",
    hoursJa: "09:00〜16:00",
    highlightsEn:
      "Fenced snow playground with a magic-carpet walkway, sledding lanes, snow tubing, snow striders, and snowmobile-towed banana rafting for all ages.",
    highlightsJa:
      "動く歩道付きのそりゲレンデやボーネルンド遊具、スノーラフティングなど、スキーをしないご家族やお子様も一日中満喫。",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
  },
  {
    id: "w-kamakura",
    category: "culture",
    nameEn: "Iiyama Kamakura Snow-Hut Village",
    nameJa: "いいやま かまくらの里（のろし鍋）",
    areaEn: "Shinanodaira, Iiyama",
    areaJa: "飯山市信濃平",
    travelEn: "20 min drive",
    travelJa: "車で約20分",
    seasonEn: "Late Jan – Late Feb",
    seasonJa: "1月下旬〜2月下旬",
    hoursEn: "11:00–19:30 (Book dinner early)",
    hoursJa: "11:00〜19:30（夕食は要予約）",
    highlightsEn:
      "Twenty hand-carved snow igloos glowing with lanterns at dusk—reserve a private snow hut for steaming local Noroshi miso hotpot and rice balls.",
    highlightsJa:
      "約20基のかまくらが並ぶ幻想的な雪の里。かまくらの中で名物「のろし鍋」を味わう体験は冬の飯山ならでは（要予約）。",
    mapsUrl: "https://maps.google.com/?q=Kamakura+no+Sato+Iiyama+Nagano",
  },
  {
    id: "w-nozawa-onsen",
    category: "onsen",
    nameEn: "Nozawa Onsen Village & 13 Public Baths",
    nameJa: "野沢温泉 外湯めぐり＆温泉街散策",
    areaEn: "Nozawa Onsen",
    areaJa: "野沢温泉村",
    travelEn: "30 min drive",
    travelJa: "車で約30分",
    seasonEn: "Year-round",
    seasonJa: "通年",
    hoursEn: "06:00–23:00 (Free · donation box)",
    hoursJa: "06:00〜23:00（寸志・無料）",
    highlightsEn:
      "Stroll lantern-lit snowy lanes, dip into historic free-flowing sulfurous sotoyu bathhouses, taste soft-boiled onsen-tamago eggs, and dine at cozy izakayas.",
    highlightsJa:
      "13の無料外湯と湯けむり漂う温泉街。麻釜（おがま）の温泉玉子や信州そば、地元クラフトビール巡りも楽しめます。",
    mapsUrl: "https://maps.google.com/?q=Nozawa+Onsen+Village+Nagano",
  },
  {
    id: "w-togakushi",
    category: "culture",
    nameEn: "Togakushi Shrine Winter Cedar Walk & Soba",
    nameJa: "戸隠神社 冬の杉並木＆手打ち戸隠そば",
    areaEn: "Togakushi Highlands",
    areaJa: "戸隠高原（奥社参道）",
    travelEn: "35 min drive",
    travelJa: "車で約35分",
    seasonEn: "Dec – Mar (Boots / snowshoes)",
    seasonJa: "12月〜3月（スノーブーツ推奨）",
    hoursEn: "Daylight hours · Soba 11:00–15:00",
    hoursJa: "日中散策・そば店 11:00〜15:00",
    highlightsEn:
      "Walk beneath towering 400-year-old snow-draped cedars leading to Zuishinmon Gate, then warm up with Nagano's famed hand-cut Togakushi soba noodles.",
    highlightsJa:
      "樹齢400年超の雪の杉並木と随神門は息を呑む神秘的な景色。散策後は日本三大そばの一つ「戸隠そば」でひと休み。",
    mapsUrl: "https://maps.google.com/?q=Togakushi+Shrine+Okusha+Nagano",
  },
  {
    id: "w-obuse-sake",
    category: "onsen",
    nameEn: "Madarao Kogen Onsen & Obuse Sake Town",
    nameJa: "斑尾高原温泉＆小布施（蔵元・栗菓子）",
    areaEn: "Madarao Hotel (10m) / Obuse (40m)",
    areaJa: "斑尾高原（10分）／小布施（40分）",
    travelEn: "10–40 min drive",
    travelJa: "車で10〜40分",
    seasonEn: "Year-round",
    seasonJa: "通年",
    hoursEn: "Onsen 13:00–20:00 · Obuse 10:00–17:00",
    hoursJa: "温泉 13:00〜20:00／小布施 10:00〜17:00",
    highlightsEn:
      "Try Madarao's own mineral-rich outdoor spring 10 minutes up the hill, or spend a relaxed storm-day afternoon in Obuse visiting Masuichi Sake Brewery & the Hokusai Museum.",
    highlightsJa:
      "車10分の斑尾高原温泉でのんびり湯浴み、または吹雪の日に小布施へ足を伸ばして北斎館や桝一市村酒造場・栗スイーツ巡り。",
    mapsUrl: "https://maps.google.com/?q=Obuse+Nagano",
  },
  {
    id: "w-dining-tangram",
    category: "dining",
    nameEn: "Hotel Tangram — Restaurant Zigzag & THE GLADE",
    nameJa: "ホテルタングラム（レストラン ジグザグ＆THE GLADE）",
    areaEn: "Hotel Tangram",
    areaJa: "ホテルタングラム館内",
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "Open daily all winter",
    seasonJa: "冬季毎日営業",
    hoursEn: "Breakfast, Lunch, Dinner & Bar Lounge",
    hoursJa: "朝食・ランチ・ディナー・バーラウンジ",
    highlightsEn:
      "Closest hot meal just up the lane from Shiki 4—seasonal Shinshu Japanese & Western buffet plus stylish Bar & Lounge 'THE GLADE' for après-ski drinks.",
    highlightsJa:
      "Shiki 4 から歩いてすぐ。信州食材の和洋バイキングや、スキー後に寛げるバー＆ラウンジ「THE GLADE」が楽しめます。",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
    featured: true,
  },
  {
    id: "w-dining-madarao",
    category: "dining",
    nameEn: "Madarao Village — Aki's Pub, Rudolph & Izakayas",
    nameJa: "斑尾高原ダイニング（パブ・居酒屋・ラーメン）",
    areaEn: "Madarao Kogen Village",
    areaJa: "斑尾高原中心部",
    travelEn: "10 min drive",
    travelJa: "車で約10分",
    seasonEn: "Mid Dec – Mar",
    seasonJa: "12月中旬〜3月",
    hoursEn: "17:00–22:00 (Reserve ahead in peak season)",
    hoursJa: "17:00〜22:00（繁忙期は事前予約推奨）",
    highlightsEn:
      "Lively après-ski dining: Aki's Pub & Café for craft beer & burgers, Rudolph, hearty ramen shops, and cozy Nagano izakayas. Book dinner early during peak powder weeks!",
    highlightsJa:
      "クラフトビールやバーガーのパブ、ラーメン、地元居酒屋が集まる斑尾ビレッジ。ハイシーズンの夕食は早めのご予約がおすすめです。",
    mapsUrl: "https://maps.google.com/?q=Akis+Pub+Cafe+Madarao",
  },
  {
    id: "w-dining-terrace",
    category: "dining",
    nameEn: "Nojiriko Terrace Lounge & Lake Nojiri Cafés",
    nameJa: "野尻湖テラス ラウンジ＆湖畔カフェ・信州そば",
    areaEn: "Quad #5 Summit (1,100 m) / Lake Nojiri",
    areaJa: "タングラム第5山頂／野尻湖畔",
    travelEn: "Lift / 10 min drive",
    travelJa: "リフト／車で約10分",
    seasonEn: "Winter & Green Season",
    seasonJa: "通年（天候により変動）",
    hoursEn: "10:00–15:30",
    hoursJa: "10:00〜15:30",
    highlightsEn:
      "Sip hot cocoa or espresso 1,100 m up at Nojiriko Terrace overlooking Mt. Myoko, or drive 10 minutes down to Lake Nojiri for Guest House Lamp and handmade soba.",
    highlightsJa:
      "標高1,100mの野尻湖テラスで絶景カフェタイム、または車10分の野尻湖畔でLAMPや地元名物の手打ち信州そばランチを満喫。",
    mapsUrl: "https://maps.google.com/?q=Nojiriko+Terrace+Tangram",
  },
];

export function serializeWinterActivitiesBundle(): string {
  return JSON.stringify(WINTER_ACTIVITIES).replace(/</g, "\\u003c");
}
