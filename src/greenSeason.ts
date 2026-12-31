/**
 * Green Season Mode data & cartography for Shiki 4 · Maison de Kuma (Mt. Madarao, Tangram & Lake Nojiri).
 * Spotlights fishing, hiking, cycling, Lake Nojiri water sports, Tangram golf/terrace/lavender,
 * and curated Nagano/Myoko day trips.
 */

import { DINING_CATALOG, type DiningGroup } from "./diningCatalog.ts";

export type GreenCategory = "fishing" | "hiking" | "cycling" | "activity" | "onsen" | "dining";

export interface GreenMapRoute {
  id: string;
  category: "hiking" | "cycling" | "lift";
  nameEn: string;
  nameJa: string;
  subtitleEn: string;
  subtitleJa: string;
  distanceLabel: string;
  durationEn: string;
  durationJa: string;
  difficultyEn: string;
  difficultyJa: string;
  path: string;
  labelX: number;
  labelY: number;
  noteEn: string;
  noteJa: string;
}

export interface GreenMapPin {
  id: string;
  category: GreenCategory;
  nameEn: string;
  nameJa: string;
  subEn: string;
  subJa: string;
  x: number;
  y: number;
  travelEn: string;
  travelJa: string;
  seasonEn: string;
  seasonJa: string;
  noteEn: string;
  noteJa: string;
}

export interface GreenActivity {
  id: string;
  category: GreenCategory;
  diningGroup?: DiningGroup;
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
  houseNoteEn?: string;
  houseNoteJa?: string;
  mapsUrl: string;
  featured?: boolean;
}

export interface GreenDayTrip {
  id: string;
  /** Maps to an existing live forecast resort ID for real temperature/rain/wind data */
  weatherResortId: string;
  weatherBand: "base" | "mid" | "top";
  nameEn: string;
  nameJa: string;
  prefectureEn: string;
  prefectureJa: string;
  driveMinutes: number;
  elevationM: number;
  tags: GreenCategory[];
  summaryEn: string;
  summaryJa: string;
}

export const GREEN_MAP_PRESETS = [
  { id: "full", viewBox: [0, 0, 1600, 960] as [number, number, number, number] },
  { id: "tangram", viewBox: [740, 220, 860, 516] as [number, number, number, number] },
  { id: "lake", viewBox: [960, 170, 640, 384] as [number, number, number, number] },
  { id: "hiking", viewBox: [140, 120, 980, 588] as [number, number, number, number] },
] as const;

export const GREEN_MAP_ROUTES: GreenMapRoute[] = [
  {
    id: "g-terrace-lift",
    category: "lift",
    nameEn: "Nojiriko Terrace Scenic Lift",
    nameJa: "野尻湖テラス観光リフト",
    subtitleEn: "Tangram Quad #5 · 10 min scenic ride to 1,100 m",
    subtitleJa: "タングラム第5クワッド・標高1,100mへ約10分",
    distanceLabel: "1,100 m elev",
    durationEn: "10 min ride",
    durationJa: "乗車約10分",
    difficultyEn: "Scenic Lift",
    difficultyJa: "観光リフト",
    path: "M 1228,742 L 1044,302",
    labelX: 1138,
    labelY: 506,
    noteEn: "Rides straight up from Hotel Tangram to Nojiriko Terrace Lounge with sweeping views over Lake Nojiri and Mt. Myoko.",
    noteJa: "ホテルタングラムから野尻湖テラスへ直行。野尻湖と妙高連山のパノラマ展望カフェが楽しめます。",
  },
  {
    id: "g-hike-summit",
    category: "hiking",
    nameEn: "Mt. Madarao Summit Trail",
    nameJa: "斑尾山 山頂トレッキング",
    subtitleEn: "Nojiriko Terrace → Mt. Madarao 1,382 m",
    subtitleJa: "野尻湖テラス → 斑尾山山頂 1,382m",
    distanceLabel: "4.6 km",
    durationEn: "1.5–2 hrs",
    durationJa: "約1.5〜2時間",
    difficultyEn: "Moderate Hike",
    difficultyJa: "中級ハイキング",
    path: "M 1034,300 C 962,282 880,248 796,214 C 742,190 704,166 670,152 C 618,214 574,308 536,418 C 510,502 486,612 464,734",
    labelX: 836,
    labelY: 222,
    noteEn: "Classic Shinetsu Trail ridge hike through beech forests to the 1,382 m summit overlooking Lake Nojiri and the Northern Alps.",
    noteJa: "信越トレイルの一部を歩くブナ林の縦走コース。山頂からは野尻湖と北アルプスの大パノラマ。",
  },
  {
    id: "g-hike-dai",
    category: "hiking",
    nameEn: "Dai-Madarao & Nozomi Lake Loop",
    nameJa: "大斑尾・希望湖トレッキング",
    subtitleEn: "Beech forest loop & highland pond",
    subtitleJa: "ブナ林と希望湖をめぐる周回コース",
    distanceLabel: "6.2 km",
    durationEn: "2–2.5 hrs",
    durationJa: "約2〜2.5時間",
    difficultyEn: "Moderate Hike",
    difficultyJa: "中級ハイキング",
    path: "M 670,154 C 588,216 492,292 384,364 C 296,422 224,496 186,586 C 174,648 212,724 276,774",
    labelX: 374,
    labelY: 368,
    noteEn: "Quiet woodland trail winding past alpine wetlands, wildflower meadows, and scenic Kibō (Hope) Lake.",
    noteJa: "湿原や高山植物、静かな希望湖を結ぶ斑尾高原を代表する森林トレッキングルート。",
  },
  {
    id: "g-hike-marsh",
    category: "hiking",
    nameEn: "Furumi Marsh Boardwalk",
    nameJa: "古海湿原・沼の原木道コース",
    subtitleEn: "Easy wildflower boardwalk · Mizubasho & daylilies",
    subtitleJa: "水芭蕉・ニッコウキスゲの木道散策",
    distanceLabel: "2.8 km",
    durationEn: "45–60 min",
    durationJa: "約45〜60分",
    difficultyEn: "Easy Walk",
    difficultyJa: "初級ウォーキング",
    path: "M 548,796 C 626,756 694,724 762,704 C 818,688 866,698 920,736",
    labelX: 734,
    labelY: 704,
    noteEn: "Flat, family-friendly wooden boardwalk through lush wetlands—famous for skunk cabbage in May and yellow daylilies in July.",
    noteJa: "5月の水芭蕉や7月のニッコウキスゲが咲き誇る平坦な木道。ご家族連れにも人気です。",
  },
  {
    id: "g-cycle-504",
    category: "cycling",
    nameEn: "Route 504 Highland Cycling Climb",
    nameJa: "県道504号 高原ヒルクライム",
    subtitleEn: "Shiki Enclave ↔ Madarao Pass ↔ Lake Nojiri",
    subtitleJa: "Shiki Enclave ↔ 斑尾峠 ↔ 野尻湖",
    distanceLabel: "14 km",
    durationEn: "45–75 min",
    durationJa: "約45〜75分",
    difficultyEn: "Road / E-Bike",
    difficultyJa: "ロード・Eバイク",
    path: "M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1595,794",
    labelX: 1356,
    labelY: 856,
    noteEn: "Smooth mountain road right outside Shiki Enclave connecting Tangram, Madarao Plateau, and the Lake Nojiri descent. Great on road bikes or e-bikes.",
    noteJa: "Shiki Enclave 目の前から走る爽快な高原ルート。斑尾高原や野尻湖へのサイクリングに最適。",
  },
  {
    id: "g-cycle-lake",
    category: "cycling",
    nameEn: "Lake Nojiri Perimeter Cycling Loop",
    nameJa: "野尻湖 一周サイクリングループ",
    subtitleEn: "16 km lakeside road · Rolling hills & cafés",
    subtitleJa: "湖畔16km・カフェ巡り＆穏やかなアップダウン",
    distanceLabel: "16 km",
    durationEn: "1–1.5 hrs",
    durationJa: "約1〜1.5時間",
    difficultyEn: "Scenic Road / E-Bike",
    difficultyJa: "湖畔サイクリング",
    path: "M 1140,276 C 1244,254 1390,248 1560,268 C 1575,320 1555,382 1492,398 C 1384,368 1255,326 1140,276",
    labelX: 1456,
    labelY: 256,
    noteEn: "One of Nagano's best half-day rides: shaded lakeside curves, pier cafés, boat docks, and volcano views of Mt. Myoko.",
    noteJa: "木陰の湖畔道路をぐるっと1周16km。カフェや桟橋、妙高山の絶景を楽しめる人気コース。",
  },
  {
    id: "g-cycle-mtb",
    category: "cycling",
    nameEn: "Madarao Forest Gravel & MTB Track",
    nameJa: "斑尾フォレスト MTB・グラベル",
    subtitleEn: "Forest double-track & summer ski-slope trails",
    subtitleJa: "林道グラベル＆ゲレンデMTBトレイル",
    distanceLabel: "8.5 km",
    durationEn: "1–1.5 hrs",
    durationJa: "約1〜1.5時間",
    difficultyEn: "MTB / Gravel",
    difficultyJa: "MTB・グラベル",
    path: "M 326,832 C 378,744 434,656 492,586 C 556,518 616,496 672,538 C 632,638 584,734 516,826",
    labelX: 486,
    labelY: 604,
    noteEn: "Rolling forest service roads and summer ski-run gravel loops across Mt. Madarao with cool shade all summer.",
    noteJa: "夏の涼しいブナ林とゲレンデ作業道を走るグラベル・MTBコース。",
  },
];

export const GREEN_MAP_PINS: GreenMapPin[] = [
  {
    id: "pin-nojiri-fishing",
    category: "fishing",
    nameEn: "Lake Nojiri Bass & Trout Fishing",
    nameJa: "野尻湖 バス・トラウトフィッシング",
    subEn: "Japan's premier smallmouth bass lake",
    subJa: "日本屈指のスモールマウスバス名所",
    x: 1332,
    y: 314,
    travelEn: "10 min drive",
    travelJa: "車で約10分",
    seasonEn: "Late Apr – Nov",
    seasonJa: "4月下旬〜11月",
    noteEn: "Rent bass boats, kayaks, or local fishing guides right from the Lake Nojiri marinas. Clear alpine water with strong morning bites.",
    noteJa: "マリーナでレンタルボートやガイド手配が可能。透明度抜群の高原湖でスモールマウスバス釣りが楽しめます。",
  },
  {
    id: "pin-nojiri-sup",
    category: "activity",
    nameEn: "Lake Nojiri SUP, Kayak & Cruise",
    nameJa: "野尻湖 SUP・カヤック・遊覧船",
    subEn: "Glass-calm mornings & sightseeing boat",
    subJa: "朝の凪SUP＆観光遊覧船",
    x: 1478,
    y: 342,
    travelEn: "10 min drive",
    travelJa: "車で約10分",
    seasonEn: "May – Oct",
    seasonJa: "5月〜10月",
    noteEn: "Calm morning waters ideal for stand-up paddleboarding and kayaking, plus classic sightseeing cruises to Biwajima Island shrine.",
    noteJa: "風穏やかな午前中はSUPやカヤックに最高。琵琶島（宇賀神社）へ渡る遊覧船も運行。",
  },
  {
    id: "pin-kibo-fishing",
    category: "fishing",
    nameEn: "Kibō Lake (Hope Lake) Fishing",
    nameJa: "希望湖（のぞみこ）フィッシング",
    subEn: "Peaceful forest pond · Shore & rowboat fishing",
    subJa: "静かな森の湖・岸釣り＆手漕ぎボート",
    x: 224,
    y: 546,
    travelEn: "12 min drive",
    travelJa: "車で約12分",
    seasonEn: "May – Oct",
    seasonJa: "5月〜10月",
    noteEn: "Serene mountain pond surrounded by birches and beech trees—popular for bass fishing, rowboats, and quiet morning walks.",
    noteJa: "白樺とブナに囲まれた静かな湖。のんびりとしたバス釣りや散策が楽しめます。",
  },
  {
    id: "pin-tangram-trout",
    category: "fishing",
    nameEn: "Tangram Trout Fishing Pond",
    nameJa: "タングラム 釣り堀（ニジマス）",
    subEn: "Family-friendly gear rental · 6 min walk",
    subJa: "手ぶらOKのニジマス釣り・徒歩6分",
    x: 1126,
    y: 742,
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "May – Oct",
    seasonJa: "5月〜10月",
    noteEn: "Easy walk from Shiki Enclave—rods and bait included, great for kids and beginners looking for an hour of fun.",
    noteJa: "Shiki Enclave から徒歩圏内。竿・エサ付きで小さなお子様でも気軽に楽しめます。",
  },
  {
    id: "pin-tangram-golf",
    category: "activity",
    nameEn: "Tangram Madarao Golf Club",
    nameJa: "タングラム斑尾ゴルフクラブ",
    subEn: "18-hole highland course at 800 m",
    subJa: "標高800mの爽快18ホール",
    x: 1396,
    y: 642,
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "Late Apr – Nov",
    seasonJa: "4月下旬〜11月",
    noteEn: "Cool summer golf right next door—wide fairways, crisp alpine air (~6–8°C cooler than Tokyo), and mountain views.",
    noteJa: "東京より6〜8℃涼しい高原ゴルフ。Shiki Enclave から歩いてすぐの好立地。",
  },
  {
    id: "pin-lavender",
    category: "activity",
    nameEn: "Lavender & Lily Park",
    nameJa: "ラベンダー＆ゆりパーク",
    subEn: "1M+ summer blooms · Jul–Aug peak",
    subJa: "100万本の花畑・7〜8月見頃",
    x: 1018,
    y: 598,
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "Jul – Aug",
    seasonJa: "7月〜8月",
    noteEn: "Tangram's ski slopes transform into purple lavender fields and colorful highland lilies with scenic lift access.",
    noteJa: "夏のゲレンデ一面がラベンダーとゆりの花畑に。リフトに乗って空中散歩も楽しめます。",
  },
  {
    id: "pin-bobsled",
    category: "activity",
    nameEn: "Super Bobsled & Zip-Line",
    nameJa: "スーパーボブスレー＆ジップライン",
    subEn: "Highland summer coaster & forest zipline",
    subJa: "森のボブスレー＆ジップライン冒険",
    x: 1178,
    y: 668,
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "May – Oct",
    seasonJa: "5月〜10月",
    noteEn: "Gravity coaster winding down the Tangram hillside alongside forest adventure courses and kids' outdoor play zones.",
    noteJa: "ゲレンデを滑り降りるスーパーボブスレーや森のジップラインなど家族で楽しめるアクティビティ。",
  },
  {
    id: "pin-tangram-onsen",
    category: "onsen",
    nameEn: "Hotel Tangram Natural Onsen",
    nameJa: "ホテルタングラム 斑尾東急温泉",
    subEn: "Open-air bath & sauna · 6 min walk",
    subJa: "露天風呂＆サウナ・徒歩6分",
    x: 1254,
    y: 754,
    travelEn: "6 min walk",
    travelJa: "徒歩約6分",
    seasonEn: "Year-round",
    seasonJa: "通年営業",
    noteEn: "Day-use hot spring bath right up the road—perfect post-hike or post-ride soak.",
    noteJa: "ハイキングやサイクリング後にぴったりの日帰り温泉（露天風呂・サウナ完備）。",
  },
];

export const GREEN_ACTIVITIES: GreenActivity[] = [
  {
    id: "act-nojiri-fishing",
    category: "fishing",
    nameEn: "Lake Nojiri Smallmouth Bass & Trout",
    nameJa: "野尻湖 スモールマウスバス＆トラウト釣り",
    areaEn: "Lake Nojiri Marinas",
    areaJa: "野尻湖マリーナ各所",
    travelEn: "10 min drive",
    travelJa: "車10分",
    seasonEn: "Late Apr – Nov",
    seasonJa: "4月下旬〜11月",
    hoursEn: "06:30 – 16:00",
    hoursJa: "06:30〜16:00",
    highlightsEn: "Japan's most famous smallmouth bass lake. Boat rentals, tackle & English-friendly local guides available—best bite early morning.",
    highlightsJa: "日本屈指のスモールマウスバスの聖地。ボート・タックルレンタルやガイド予約も可能。朝マズメが狙い目。",
    mapsUrl: "https://maps.google.com/?q=Lake+Nojiri+Shinano+Nagano",
    featured: true,
  },
  {
    id: "act-tangram-fishing",
    category: "fishing",
    nameEn: "Tangram Trout Pond & Kibō Lake",
    nameJa: "タングラム釣り堀 ＆ 希望湖フィッシング",
    areaEn: "Tangram / Madarao",
    areaJa: "タングラム・斑尾高原",
    travelEn: "6–12 min",
    travelJa: "徒歩6分〜車12分",
    seasonEn: "May – Oct",
    seasonJa: "5月〜10月",
    hoursEn: "09:00 – 16:30",
    hoursJa: "09:00〜16:30",
    highlightsEn: "Easy walk-up trout pond at Tangram (gear included) for families, or quiet rowboat bass fishing on forest-ringed Kibō Lake.",
    highlightsJa: "徒歩6分のタングラム釣り堀は手ぶらで家族向け。車で12分の希望湖では静かな森の湖面でボート釣りが楽しめます。",
    mapsUrl: "https://maps.google.com/?q=Kibo+Lake+Madarao+Nagano",
  },
  {
    id: "act-madarao-hike",
    category: "hiking",
    nameEn: "Mt. Madarao Summit & Shinetsu Trail",
    nameJa: "斑尾山山頂 ＆ 信越トレイル",
    areaEn: "Mt. Madarao (1,382 m)",
    areaJa: "斑尾山（標高1,382m）",
    travelEn: "6 min walk to lift/trailhead",
    travelJa: "徒歩6分（リフト・登山口）",
    seasonEn: "May – Nov",
    seasonJa: "5月〜11月",
    hoursEn: "Daylight (1.5–3 hrs)",
    hoursJa: "日中（所要1.5〜3時間）",
    highlightsEn: "Ride Nojiriko Terrace Lift up to 1,100 m and hike 45 min to the summit, or explore 50+ km of beech-forest Shinetsu Trail & Furumi Marsh.",
    highlightsJa: "野尻湖テラスリフトで標高1,100mへ上がり山頂まで約45分。ブナ林の信越トレイルや古海湿原木道も充実。",
    mapsUrl: "https://maps.google.com/?q=Mount+Madarao+Nagano",
    featured: true,
  },
  {
    id: "act-togakushi-hike",
    category: "hiking",
    nameEn: "Togakushi Five Shrines & Cedar Forest",
    nameJa: "戸隠神社・奥社杉並木トレッキング",
    areaEn: "Togakushi",
    areaJa: "戸隠高原",
    travelEn: "35 min drive",
    travelJa: "車35分",
    seasonEn: "May – Nov",
    seasonJa: "5月〜11月",
    hoursEn: "Open dawn – dusk",
    hoursJa: "早朝〜夕方",
    highlightsEn: "Walk beneath towering 400-year-old cedars to Okusha Shrine, reflect at Mirror Pond (Kagami-ike), and finish with famous Togakushi soba.",
    highlightsJa: "樹齢400年超の杉並木を抜ける奥社参道と鏡池の絶景ハイク。名物の戸隠そばランチも外せません。",
    mapsUrl: "https://maps.google.com/?q=Togakushi+Shrine+Okusha+Nagano",
  },
  {
    id: "act-lake-cycling",
    category: "cycling",
    nameEn: "Lake Nojiri 16 km Loop & Route 504",
    nameJa: "野尻湖1周16km ＆ 高原サイクリング",
    areaEn: "Lake Nojiri & Tangram",
    areaJa: "野尻湖・タングラム周辺",
    travelEn: "Right outside Shiki",
    travelJa: "Shiki 目の前からスタート",
    seasonEn: "Late Apr – Nov",
    seasonJa: "4月下旬〜11月",
    hoursEn: "1–3 hrs (Road / E-Bike)",
    hoursJa: "1〜3時間（ロード・Eバイク）",
    highlightsEn: "Shaded lakeside pavement loop with coffee stops and Mt. Myoko views, or climb Route 504 up to Madarao Plateau. E-bike rentals nearby.",
    highlightsJa: "湖畔の爽快16km周回コースや県道504号のヒルクライム。周辺のEバイクレンタルで坂道も快適。",
    mapsUrl: "https://maps.google.com/?q=Lake+Nojiri+Shinano+Nagano",
    featured: true,
  },
  {
    id: "act-mtb-gravel",
    category: "cycling",
    nameEn: "Madarao Gravel & Nozawa Summer MTB",
    nameJa: "斑尾グラベル ＆ 野沢温泉サマーMTB",
    areaEn: "Madarao / Nozawa",
    areaJa: "斑尾高原・野沢温泉",
    travelEn: "10–45 min",
    travelJa: "車10〜45分",
    seasonEn: "Jun – Oct",
    seasonJa: "6月〜10月",
    hoursEn: "09:00 – 16:00",
    hoursJa: "09:00〜16:00",
    highlightsEn: "Quiet beech-forest gravel roads around Madarao & Kurohime, plus gondola-served downhill MTB trails at Nozawa Onsen (45 min).",
    highlightsJa: "斑尾・黒姫の静かな林道グラベルに加え、車で45分の野沢温泉ではゴンドラ利用のダウンヒルMTBも楽しめます。",
    mapsUrl: "https://maps.google.com/?q=Madarao+Kogen+Nagano",
  },
  {
    id: "act-terrace",
    category: "activity",
    nameEn: "Nojiriko Terrace Scenic Lift & Lounge",
    nameJa: "野尻湖テラス 観光リフト＆カフェ",
    areaEn: "Tangram (1,100 m)",
    areaJa: "タングラム（標高1,100m）",
    travelEn: "6 min walk",
    travelJa: "徒歩6分",
    seasonEn: "Late Apr – Early Nov",
    seasonJa: "4月下旬〜11月上旬",
    hoursEn: "09:00 – 16:00",
    hoursJa: "09:00〜16:00",
    highlightsEn: "10-minute chairlift ride to a wooden sky deck overlooking Lake Nojiri & Mt. Myoko—coffee, soft-serve, and prime autumn foliage views.",
    highlightsJa: "リフト10分で標高1,100mの展望テラスへ。野尻湖と妙高連山を望む絶景カフェ＆紅葉スポット。",
    mapsUrl: "https://maps.google.com/?q=Nojiriko+Terrace+Tangram",
    featured: true,
  },
  {
    id: "act-sup",
    category: "activity",
    nameEn: "Lake Nojiri SUP, Kayak & Boat Cruise",
    nameJa: "野尻湖 SUP・カヤック・遊覧船",
    areaEn: "Lake Nojiri",
    areaJa: "野尻湖畔",
    travelEn: "10 min drive",
    travelJa: "車10分",
    seasonEn: "May – Oct",
    seasonJa: "5月〜10月",
    hoursEn: "08:30 – 17:00",
    hoursJa: "08:30〜17:00",
    highlightsEn: "Glass-calm morning paddles, guided kayak tours, wake-surfing, or a relaxing sightseeing boat across to Biwajima Island.",
    highlightsJa: "朝凪のSUP・カヤックツアーから琵琶島を巡る遊覧船まで、高原湖の水上アクティビティが充実。",
    mapsUrl: "https://maps.google.com/?q=Lake+Nojiri+Shinano+Nagano",
  },
  {
    id: "act-golf",
    category: "activity",
    nameEn: "Tangram Golf, Lavender Park & Bobsled",
    nameJa: "タングラムゴルフ・ラベンダー・ボブスレー",
    areaEn: "Tangram Madarao",
    areaJa: "タングラム斑尾",
    travelEn: "6 min walk",
    travelJa: "徒歩6分",
    seasonEn: "Late Apr – Nov (Lavender Jul–Aug)",
    seasonJa: "4月下旬〜11月（ラベンダー7〜8月）",
    hoursEn: "08:00 – 16:30",
    hoursJa: "08:00〜16:30",
    highlightsEn: "18-hole highland golf right next door, summer lavender & lily blooms (Jul–Aug), Super Bobsled coaster, zip-line & putter golf.",
    highlightsJa: "徒歩6分で18ホール高原ゴルフ、7〜8月のラベンダー＆ゆり園、スーパーボブスレーやパターゴルフまで完結。",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
  },
  {
    id: "act-onsen",
    category: "onsen",
    nameEn: "Hotel Tangram & Myoko Hot Springs",
    nameJa: "タングラム温泉 ＆ 妙高・野沢の名湯",
    areaEn: "Tangram / Myoko / Nozawa",
    areaJa: "タングラム・妙高・野沢温泉",
    travelEn: "6–45 min",
    travelJa: "徒歩6分〜車45分",
    seasonEn: "Year-round",
    seasonJa: "通年",
    hoursEn: "12:00 – 21:00 (day-use)",
    hoursJa: "日帰り 12:00〜21:00",
    highlightsEn: "Unwind after hiking or cycling at Hotel Tangram's open-air onsen (6 min walk), Akakura's volcanic baths (25 min), or Nozawa's 13 public baths.",
    highlightsJa: "徒歩6分のタングラム露天風呂のほか、赤倉温泉（25分）や野沢温泉の外湯めぐり（45分）も日帰りで満喫。",
    mapsUrl: "https://maps.google.com/?q=Hotel+Tangram+Madarao",
  },
  // Unified dining & lakeside cafés derived directly from DINING_CATALOG (ordered closest-first: Tangram -> Madarao -> Regional)
  ...[...DINING_CATALOG]
    .filter((d) => d.seasons.includes("green"))
    .sort((a, b) => {
      const order: Record<DiningGroup, number> = { tangram: 0, madarao_village: 1, regional: 2 };
      return order[a.group] - order[b.group];
    })
    .map(
      (d): GreenActivity => ({
        id: "g-" + d.id,
        category: "dining",
        diningGroup: d.group,
        nameEn: d.nameEn,
        nameJa: d.nameJa,
        areaEn: d.areaEn + " · " + d.cuisineEn,
        areaJa: d.areaJa + " · " + d.cuisineJa,
        travelEn: d.travelEn,
        travelJa: d.travelJa,
        seasonEn: d.seasonEn,
        seasonJa: d.seasonJa,
        hoursEn: d.noteEn,
        hoursJa: d.noteJa,
        highlightsEn: d.descriptionEn,
        highlightsJa: d.descriptionJa,
        houseNoteEn: d.houseNoteEn,
        houseNoteJa: d.houseNoteJa,
        mapsUrl: d.mapsUrl,
        featured: Boolean(d.featuredGreen),
      })
    ),
];

export const GREEN_DAY_TRIPS: GreenDayTrip[] = [
  {
    id: "trip-nojiri",
    weatherResortId: "tangram",
    weatherBand: "base",
    nameEn: "Lake Nojiri",
    nameJa: "野尻湖",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 10,
    elevationM: 654,
    tags: ["fishing", "cycling", "activity"],
    summaryEn: "Smallmouth bass boats, morning SUP/kayak, 16 km lakeside cycling loop & Naumann Elephant Museum.",
    summaryJa: "スモールマウスバス釣り、朝凪SUP・カヤック、湖畔16kmサイクリング＆ナウマンゾウ博物館。",
  },
  {
    id: "trip-kurohime",
    weatherResortId: "tangram",
    weatherBand: "base",
    nameEn: "Kurohime Plateau",
    nameJa: "黒姫高原",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 15,
    elevationM: 760,
    tags: ["hiking", "cycling", "activity"],
    summaryEn: "Dahlia & cosmos flower hills, shaded forest trails, scenic road cycling & local gelato farms.",
    summaryJa: "ダリア・コスモス花畑、森林セラピーロード、黒姫山麓サイクリング＆牧場ジェラート。",
  },
  {
    id: "trip-myoko",
    weatherResortId: "akakura",
    weatherBand: "base",
    nameEn: "Myoko Kogen & Naena Falls",
    nameJa: "妙高高原・苗名滝",
    prefectureEn: "Niigata",
    prefectureJa: "新潟",
    driveMinutes: 25,
    elevationM: 750,
    tags: ["hiking", "fishing", "onsen"],
    summaryEn: "55 m Naena Waterfall walk, Imori Pond mirror reflections, mountain stream trout & Akakura hot springs.",
    summaryJa: "日本の滝百選・苗名滝ハイク、いもり池の湿原散策、渓流釣り＆赤倉の温泉街。",
  },
  {
    id: "trip-iiyama",
    weatherResortId: "madarao",
    weatherBand: "base",
    nameEn: "Iiyama & Chikuma River",
    nameJa: "飯山・千曲川",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 22,
    elevationM: 320,
    tags: ["cycling", "activity"],
    summaryEn: "Flat riverside cycling paths, Chikuma River canoeing, Shinetsu Trail hub & local soba.",
    summaryJa: "千曲川沿いの平坦サイクリング、カヌー体験、信越トレイル拠点＆富倉そば。",
  },
  {
    id: "trip-togakushi",
    weatherResortId: "togakushi",
    weatherBand: "base",
    nameEn: "Togakushi Shrine & Cedar Trail",
    nameJa: "戸隠神社・杉並木",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 35,
    elevationM: 1200,
    tags: ["hiking", "activity"],
    summaryEn: "Iconic 400-year cedar avenue hike to Okusha Shrine, Kagami-ike Mirror Pond & authentic Togakushi soba.",
    summaryJa: "樹齢400年の杉並木を歩く奥社参道、鏡池の紅葉・新緑、名物戸隠そば。",
  },
  {
    id: "trip-obuse",
    weatherResortId: "shiga",
    weatherBand: "base",
    nameEn: "Obuse Historic Town",
    nameJa: "小布施（北斎の町）",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 40,
    elevationM: 380,
    tags: ["cycling", "activity"],
    summaryEn: "Hokusai Museum, famous chestnut pastries, craft sake breweries & flat orchard cycling lanes.",
    summaryJa: "北斎館、栗菓子めぐり、老舗酒蔵、りんご畑を走る穏やかなポタリング。",
  },
  {
    id: "trip-nozawa",
    weatherResortId: "nozawa",
    weatherBand: "base",
    nameEn: "Nozawa Onsen Village",
    nameJa: "野沢温泉村",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 45,
    elevationM: 565,
    tags: ["onsen", "cycling", "hiking"],
    summaryEn: "13 historic public hot springs, Nagasaka Gondola to Mt. Kenashi ridge hikes & summer MTB trails.",
    summaryJa: "13の外湯めぐり、長坂ゴンドラで行く毛無山ハイク＆サマーMTBコース。",
  },
  {
    id: "trip-monkeys",
    weatherResortId: "shiga",
    weatherBand: "base",
    nameEn: "Jigokudani Monkey Park",
    nameJa: "地獄谷野猿公苑",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 50,
    elevationM: 850,
    tags: ["hiking", "activity"],
    summaryEn: "1.6 km shaded forest walk to see wild Japanese macaques (open year-round—baby monkeys in spring/summer!).",
    summaryJa: "森の遊歩道1.6kmを歩いて野生のニホンザルに会える人気スポット（春夏は赤ちゃんザルも）。",
  },
  {
    id: "trip-shiga",
    weatherResortId: "shiga",
    weatherBand: "mid",
    nameEn: "Shiga Kogen Highlands",
    nameJa: "志賀高原",
    prefectureEn: "Nagano",
    prefectureJa: "長野",
    driveMinutes: 60,
    elevationM: 1600,
    tags: ["hiking", "cycling"],
    summaryEn: "UNESCO biosphere reserve: alpine pond-to-pond hikes (Onuma/Biwa Lakes) and dramatic 2,172 m Shibu Pass cycling.",
    summaryJa: "ユネスコエコパークの池めぐりトレッキングと標高2,172m渋峠の絶景サイクリング。",
  },
];

export function serializeGreenSeasonBundle(): string {
  return JSON.stringify({
    presets: GREEN_MAP_PRESETS,
    routes: GREEN_MAP_ROUTES,
    pins: GREEN_MAP_PINS,
    activities: GREEN_ACTIVITIES,
    dayTrips: GREEN_DAY_TRIPS,
  }).replace(/</g, "\\u003c");
}
