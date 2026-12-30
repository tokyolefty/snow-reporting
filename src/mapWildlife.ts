/**
 * Shared illustrated Nagano wildlife & outdoor people SVG markers and bilingual inspector cards
 * for both the stand-tablet dashboard (src/dashboard.ts) and the standalone embed (src/trailMapEmbed.ts).
 */

export interface WildlifeCardInfo {
  titleEn: string;
  titleJa: string;
  subEn: string;
  subJa: string;
  noteEn: string;
  noteJa: string;
  greenSubEn?: string;
  greenSubJa?: string;
  greenNoteEn?: string;
  greenNoteJa?: string;
}

export const WILDLIFE_CARDS: Record<string, WildlifeCardInfo> = {
  eagle: {
    titleEn: "Golden Eagle (Inuwashi)",
    titleJa: "イヌワシ（山の王者）",
    subEn: "Soaring over the Northern Nagano ridges",
    subJa: "北信州の稜線を舞う希少な猛禽類",
    noteEn:
      "Rare Japanese golden eagles ride crisp mountain updrafts high above Mt. Madarao and the Myoko peaks—watch the skyline on clear bluebird mornings.",
    noteJa:
      "晴れた朝の上昇気流に乗って斑尾山や妙高連山の上空を優雅に滑空する日本の希少な猛禽類です。",
  },
  snowboarder: {
    titleEn: "Tangram Powder Rider",
    titleJa: "タングラム パウダーボーダー",
    subEn: "North-facing bowls & uncrowded side hits",
    subJa: "北向き斜面の極上パウダー＆ツリーエリア",
    noteEn:
      "Tangram's north-facing slopes hold cold dry snow well into the afternoon, with quick laps right above Shiki Enclave.",
    noteJa:
      "北向きのタングラムは午後まで軽い雪質が残りやすく、Shiki Enclave からすぐのパウダー天国です。",
  },
  snowshoer: {
    titleEn: "Beech-Forest Snowshoer",
    titleJa: "ブナ林スノーシュー散策",
    subEn: "Guided off-slope winter walks · 10 min away",
    subJa: "スキー以外の冬アクティビティ・ガイドツアー有",
    noteEn:
      "Step off the groomed runs into silent snow-draped beech forests and frozen Kibō Lake—check the Activities, Onsen & Dining tab for local snowshoe tours.",
    noteJa:
      "静かな雪のブナ林や希望湖を歩くスノーシュー体験が人気。「雪遊び・温泉・グルメ」タブで詳細をチェックできます。",
  },
  tanuki: {
    titleEn: "Japanese Tanuki (Raccoon Dog)",
    titleJa: "ホンドタヌキ",
    subEn: "Plump woodland resident of Mt. Madarao",
    subJa: "斑尾の森に暮らす愛嬌たっぷりの住人",
    noteEn:
      "Beloved in Japanese folklore for good fortune, Nagano tanuki grow extra-fluffy winter coats and forage quietly around forest edges at twilight.",
    noteJa:
      "日本の昔話でもおなじみのタヌキ。冬はモコモコの冬毛に包まれ、夕暮れの林の縁をトコトコ歩きます。",
    greenNoteEn:
      "Beloved in Japanese folklore for good fortune, Nagano tanuki wander shaded forest lanes and wetlands around Mt. Madarao at dusk.",
    greenNoteJa:
      "夏の夕暮れどき、湿原の木道や静かな林道沿いでひょっこり姿を見せてくれることがあります。",
  },
  owl: {
    titleEn: "Ural Snow Owl (Fukurō)",
    titleJa: "フクロウ（森の守り神）",
    subEn: "Silent watcher of Madarao's ancient beech trees",
    subJa: "斑尾のブナ林を見守る静かな森の番人",
    noteEn:
      "Pale winter-plumage Ural owls roost silently in old-growth beech hollows above the powder bowls—a lucky sight at dawn or dusk.",
    noteJa:
      "北信州の雪景色に溶け込む白みがかった羽色のフクロウ。古いブナの樹洞で昼間は静かに休んでいます。",
    greenSubEn: "Tawny forest guardian of the beech canopy",
    greenSubJa: "夏のブナ林に響く「ホーホー」の鳴き声",
    greenNoteEn:
      "Listen on warm summer evenings from the Shiki Enclave deck for the soft hooting of owls echoing across the Tangram woods.",
    greenNoteJa:
      "夏の夜、Shiki Enclave のデッキから耳を澄ますと、森の奥から優しいフクロウの鳴き声が聞こえてきます。",
  },
  squirrel: {
    titleEn: "Japanese Squirrel (Nihon-Risu)",
    titleJa: "ニホンリス",
    subEn: "Tufted-ear acrobat of Tangram's pine canopy",
    subJa: "冬はふさふさの耳毛が可愛い森のリス",
    noteEn:
      "Unlike bears, Japanese squirrels stay active all winter—leaping between snow-covered pines to dig up buried walnut and pine-cone stashes.",
    noteJa:
      "冬眠しないニホンリスは、冬になると耳の先に長い毛が生え、雪の中から隠しておいた木の実を探し回ります。",
    greenSubEn: "Warm chestnut summer coat · pine & beech woods",
    greenSubJa: "夏は赤茶色の毛並み・松林の人気者",
    greenNoteEn:
      "Quick chestnut-coated squirrels dart through the cedar and beech branches near Tangram and Kibō Lake all morning.",
    greenNoteJa:
      "初夏〜秋は赤茶色の夏毛に変わり、タングラムや希望湖周辺の林で元気に木の実を集めています。",
  },
  boar: {
    titleEn: "Japanese Wild Boar (Inoshishi)",
    titleJa: "ニホンイノシシ",
    subEn: "Forest forager in Nagano's oak & beech groves",
    subJa: "どんぐりや山菜を探す森の力持ち",
    noteEn:
      "Sturdy mountain boars root for acorns and bamboo shoots along lower woodland slopes in green season—always admire wildlife from a respectful distance.",
    noteJa:
      "春〜秋は森の奥でどんぐりや根菜を探して暮らしています。見かけたら静かに距離をとって見守りましょう。",
  },
  monkey: {
    titleEn: "Japanese Macaque (Snow Monkey)",
    titleJa: "ニホンザル（スノーモンキー）",
    subEn: "Jigokudani Monkey Park · 50 min drive",
    subJa: "地獄谷野猿公苑まで車で約50分",
    noteEn:
      "Nagano's famous snow monkeys brave freezing powder to soak in steaming geothermal pools at nearby Jigokudani—an unforgettable off-slope winter day trip.",
    noteJa:
      "雪の中で温泉に浸かる姿で世界的に有名な長野のニホンザル。車で約50分の地獄谷野猿公苑で間近に観察できます。",
    greenSubEn: "Jigokudani Monkey Park · 50 min drive (open year-round)",
    greenSubJa: "地獄谷野猿公苑まで車で約50分（通年開園）",
    greenNoteEn:
      "Famous for winter hot springs, Nagano's wild macaques are even more playful in spring and summer when baby monkeys arrive.",
    greenNoteJa:
      "春〜夏はかわいい赤ちゃんザルが見られるベストシーズン！斑尾の森でもまれに群れを見かけることがあります。",
  },
  terrace: {
    titleEn: "Nojiriko Terrace (1,100 m)",
    titleJa: "野尻湖テラス（標高1,100m）",
    subEn: "Panoramic Observation Deck & Lounge · Top of Tangram Quad #5",
    subJa: "タングラム第5クワッド山頂・絶景展望デッキ＆ラウンジ",
    noteEn:
      "Elevated wooden outlook deck 1,100 m up Mt. Madarao with sweeping views over Lake Nojiri, Mt. Myoko, and the Northern Alps. Skiers and foot passengers can ride Tangram Quad #5 straight to the terrace and warm up at the Nojiriko Lounge café.",
    noteJa:
      "標高1,100mから野尻湖・妙高連山・北アルプスを一望する木製展望デッキ。タングラム第5クワッドでスキーヤーも観光の方も気軽に上がれ、併設の野尻湖ラウンジで温かいドリンクを楽しめます。",
    greenSubEn: "Panoramic Outlook & Café · 10 min Tangram Scenic Lift",
    greenSubJa: "野尻湖と妙高連山を一望する展望ラウンジ（観光リフト約10分）",
    greenNoteEn:
      "Ride the 10-minute Nojiriko Terrace Scenic Lift from Hotel Tangram to this stylish 1,100 m wooden outlook and lounge café—famous for morning coffee above the clouds and the trailhead to Mt. Madarao's 1,382 m summit.",
    greenNoteJa:
      "ホテルタングラムから観光リフトで約10分。野尻湖と妙高連山の大パノラマを望む絶景テラス＆カフェで、斑尾山山頂（1,382m）トレッキングの出発点にもなっています。",
  },
};

function kamoshikaSvg(x: number, y: number, sx: number, sy: number, coat = "#bfb9ae", head = "#d8d3c9"): string {
  return (
    `<g class="map-interactive" data-map-kamoshika="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="0" cy="10.5" rx="8.5" ry="2.2" fill="rgba(16,24,36,0.22)"/>' +
    '<line x1="-4.5" y1="4" x2="-5" y2="10.5" stroke="#2c2a29" stroke-width="1.6" stroke-linecap="round"/>' +
    '<line x1="-1.5" y1="4" x2="-1.5" y2="10.5" stroke="#2c2a29" stroke-width="1.5" stroke-linecap="round"/>' +
    '<line x1="2.5" y1="4" x2="2.5" y2="10.5" stroke="#2c2a29" stroke-width="1.5" stroke-linecap="round"/>' +
    '<line x1="5" y1="4" x2="5.5" y2="10.5" stroke="#2c2a29" stroke-width="1.6" stroke-linecap="round"/>' +
    `<ellipse cx="0" cy="1" rx="7.8" ry="4.8" fill="${coat}" stroke="#18222f" stroke-width="0.95"/>` +
    `<ellipse cx="6.2" cy="-3.5" rx="4" ry="3.2" fill="${head}" stroke="#18222f" stroke-width="0.95"/>` +
    '<path d="M 5,-6.2 Q 4,-10.5 2.4,-11 M 7.2,-6.2 Q 7.8,-10.5 6.2,-11.5" fill="none" stroke="#18222f" stroke-width="1.4" stroke-linecap="round"/>' +
    '<circle cx="7.6" cy="-4" r="0.85" fill="#18222f"/>' +
    "</g>"
  );
}

function foxSvg(x: number, y: number, sx: number, sy: number, coat = "#d46a38"): string {
  return (
    `<g class="map-interactive" data-map-fox="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="-1" cy="8.5" rx="8.5" ry="2" fill="rgba(16,24,36,0.22)"/>' +
    `<path d="M -5,1 Q -13.5,-1 -15.5,-5.5 Q -11,-6.5 -6,-2 Z" fill="${coat}" stroke="#18222f" stroke-width="0.8"/>` +
    '<path d="M -13.2,-3.9 Q -15.8,-5 -14.8,-6.5 Q -12.2,-5.6 -11.6,-3.9 Z" fill="#f9f8f6"/>' +
    '<line x1="-4" y1="3" x2="-4.5" y2="8.8" stroke="#18222f" stroke-width="1.4" stroke-linecap="round"/>' +
    '<line x1="3" y1="3" x2="4" y2="8.8" stroke="#18222f" stroke-width="1.4" stroke-linecap="round"/>' +
    `<ellipse cx="0" cy="1.2" rx="6.4" ry="3.6" fill="${coat}" stroke="#18222f" stroke-width="0.85"/>` +
    `<polygon points="4,-2 11,-1.4 6.2,-5.8" fill="#e67a44" stroke="#18222f" stroke-width="0.85" stroke-linejoin="round"/>` +
    `<polygon points="4.5,-4.6 3.7,-9 7,-5.6" fill="${coat}" stroke="#18222f" stroke-width="0.75"/>` +
    '<circle cx="7.4" cy="-2.7" r="0.75" fill="#18222f"/>' +
    '<circle cx="10.8" cy="-1.4" r="0.85" fill="#18222f"/>' +
    "</g>"
  );
}

function hareSvg(x: number, y: number, sx: number, sy: number, winter: boolean): string {
  const body = winter ? "#ffffff" : "#b88b63";
  const ear = winter ? "#ffffff" : "#cca07a";
  const stroke = winter ? "#1e293b" : "#3b2818";
  const tail = winter ? "#ffffff" : "#f5ebe0";
  return (
    `<g class="map-interactive" data-map-hare="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="22" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="0" cy="6" rx="6.5" ry="1.8" fill="rgba(16,24,36,0.22)"/>' +
    `<ellipse cx="0" cy="2" rx="5.5" ry="4" fill="${body}" stroke="${stroke}" stroke-width="0.95"/>` +
    `<circle cx="4.2" cy="-1.2" r="3" fill="${body}" stroke="${stroke}" stroke-width="0.95"/>` +
    `<ellipse cx="3" cy="-6" rx="1.2" ry="3.4" fill="${ear}" stroke="${stroke}" stroke-width="0.85" transform="rotate(-12 3 -6)"/>` +
    `<ellipse cx="5.2" cy="-5.7" rx="1.2" ry="3.2" fill="${ear}" stroke="${stroke}" stroke-width="0.85" transform="rotate(10 5.2 -5.7)"/>` +
    (winter ? '<circle cx="2.4" cy="-8.6" r="1" fill="#18222f"/><circle cx="5.6" cy="-8.2" r="1" fill="#18222f"/>' : "") +
    '<circle cx="5.5" cy="-1.6" r="0.75" fill="#18222f"/>' +
    `<circle cx="-5.5" cy="1.8" r="1.7" fill="${tail}" stroke="${stroke}" stroke-width="0.75"/>` +
    "</g>"
  );
}

function monkeySvg(x: number, y: number, sx: number, sy: number, winter: boolean): string {
  return (
    `<g class="map-interactive" data-map-monkey="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    (winter
      ? '<ellipse cx="0" cy="8.5" rx="9" ry="2.8" fill="#bae6fd" stroke="#38bdf8" stroke-width="0.8" opacity="0.85"/>' +
        '<path d="M -5,-9 Q -7,-13 -5,-16 M 5,-8 Q 7,-12 5,-15" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="1" stroke-linecap="round"/>'
      : '<ellipse cx="0" cy="8.5" rx="7.5" ry="2" fill="rgba(16,24,36,0.22)"/>') +
    '<ellipse cx="0" cy="3" rx="6.4" ry="5.4" fill="#8c6d53" stroke="#18222f" stroke-width="0.9"/>' +
    '<circle cx="0" cy="-4.2" r="4.5" fill="#a8886c" stroke="#18222f" stroke-width="0.9"/>' +
    '<circle cx="-4.3" cy="-4.6" r="1.7" fill="#e58a7b" stroke="#18222f" stroke-width="0.6"/>' +
    '<circle cx="4.3" cy="-4.6" r="1.7" fill="#e58a7b" stroke="#18222f" stroke-width="0.6"/>' +
    '<ellipse cx="0" cy="-3.5" rx="3" ry="2.5" fill="#f08c7d"/>' +
    '<circle cx="-1.2" cy="-4.2" r="0.7" fill="#18222f"/>' +
    '<circle cx="1.2" cy="-4.2" r="0.7" fill="#18222f"/>' +
    "</g>"
  );
}

function tanukiSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-tanuki="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="0" cy="8.5" rx="8.5" ry="2" fill="rgba(16,24,36,0.24)"/>' +
    // Striped fluffy tail
    '<path d="M -5.5,2 Q -12,1 -13.5,-3 Q -9,-5 -5,0 Z" fill="#6b5642" stroke="#18222f" stroke-width="0.8"/>' +
    '<path d="M -9.5,-0.5 L -11,-3" stroke="#18222f" stroke-width="1.3"/>' +
    // Round plump body + creamy belly
    '<line x1="-3.8" y1="5" x2="-4" y2="8.5" stroke="#18222f" stroke-width="1.6" stroke-linecap="round"/>' +
    '<line x1="3.5" y1="5" x2="3.8" y2="8.5" stroke="#18222f" stroke-width="1.6" stroke-linecap="round"/>' +
    '<ellipse cx="0" cy="1.8" rx="7.2" ry="5.2" fill="#8b7355" stroke="#18222f" stroke-width="0.9"/>' +
    '<ellipse cx="1" cy="3" rx="4.4" ry="3.2" fill="#dfd2be"/>' +
    // Head + iconic dark raccoon-dog mask
    '<circle cx="5.2" cy="-3.2" r="4.2" fill="#9c8263" stroke="#18222f" stroke-width="0.9"/>' +
    '<circle cx="3" cy="-6.8" r="1.5" fill="#594635" stroke="#18222f" stroke-width="0.7"/>' +
    '<circle cx="7.4" cy="-6.6" r="1.5" fill="#594635" stroke="#18222f" stroke-width="0.7"/>' +
    '<ellipse cx="6.2" cy="-3.4" rx="3" ry="1.8" fill="#2c241d"/>' +
    '<circle cx="5.4" cy="-3.6" r="0.7" fill="#f9f8f6"/>' +
    '<circle cx="7.6" cy="-3.5" r="0.7" fill="#f9f8f6"/>' +
    '<circle cx="9.2" cy="-2.2" r="0.85" fill="#18222f"/>' +
    "</g>"
  );
}

function owlSvg(x: number, y: number, sx: number, sy: number, winter: boolean): string {
  const body = winter ? "#f1f5f9" : "#b8956a";
  const wing = winter ? "#cbd5e1" : "#8c6844";
  const face = winter ? "#ffffff" : "#e8d5b7";
  return (
    `<g class="map-interactive" data-map-owl="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    // Little perch branch
    '<line x1="-8" y1="7.5" x2="8" y2="6.5" stroke="#5c4028" stroke-width="2" stroke-linecap="round"/>' +
    // Plump oval owl body & wings
    `<ellipse cx="0" cy="0.5" rx="5.6" ry="6.8" fill="${body}" stroke="#18222f" stroke-width="0.9"/>` +
    `<path d="M -5.4,0 Q -6.8,3.5 -3.5,6 M 5.4,0 Q 6.8,3.5 3.5,6" fill="${wing}" stroke="#18222f" stroke-width="0.8"/>` +
    // Facial disc + big golden eyes + beak
    `<ellipse cx="0" cy="-3.2" rx="4.4" ry="3.2" fill="${face}" stroke="#18222f" stroke-width="0.75"/>` +
    '<circle cx="-1.7" cy="-3.4" r="1.25" fill="#f59e0b" stroke="#18222f" stroke-width="0.5"/>' +
    '<circle cx="1.7" cy="-3.4" r="1.25" fill="#f59e0b" stroke="#18222f" stroke-width="0.5"/>' +
    '<circle cx="-1.7" cy="-3.4" r="0.55" fill="#18222f"/>' +
    '<circle cx="1.7" cy="-3.4" r="0.55" fill="#18222f"/>' +
    '<polygon points="-1,-2 1,-2 0,-0.4" fill="#d97706"/>' +
    "</g>"
  );
}

function squirrelSvg(x: number, y: number, sx: number, sy: number, winter: boolean): string {
  const coat = winter ? "#8f857b" : "#c46d35";
  const tail = winter ? "#a69c92" : "#d97d42";
  return (
    `<g class="map-interactive" data-map-squirrel="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="22" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="0" cy="7" rx="6.5" ry="1.8" fill="rgba(16,24,36,0.2)"/>' +
    // Big curled bushy tail
    `<path d="M -2.5,4 C -10,4 -12,-5 -6,-9 C -2,-11 -1,-6 -4,-3 C -6,-1 -4,1 -1.5,2 Z" fill="${tail}" stroke="#18222f" stroke-width="0.85"/>` +
    // Upright body + cream belly
    `<ellipse cx="1.2" cy="2.2" rx="4.2" ry="4.6" fill="${coat}" stroke="#18222f" stroke-width="0.85"/>` +
    '<ellipse cx="2.8" cy="2.8" rx="2.1" ry="3.2" fill="#f5efe6"/>' +
    // Head + cute winter ear tufts
    `<circle cx="3" cy="-3.2" r="3" fill="${coat}" stroke="#18222f" stroke-width="0.85"/>` +
    `<path d="M 1.5,-5.8 L 0.6,-9 L 3,-6.2 M 3.5,-6 L 4.2,-9.2 L 5.2,-5.6" fill="${coat}" stroke="#18222f" stroke-width="0.75" stroke-linejoin="round"/>` +
    '<circle cx="4.4" cy="-3.5" r="0.7" fill="#18222f"/>' +
    '<circle cx="6.2" cy="-2.4" r="0.65" fill="#18222f"/>' +
    "</g>"
  );
}

function boarSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-boar="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="0" cy="8.5" rx="9" ry="2.2" fill="rgba(16,24,36,0.24)"/>' +
    '<line x1="-5" y1="4.5" x2="-5.4" y2="8.5" stroke="#2c241d" stroke-width="1.6" stroke-linecap="round"/>' +
    '<line x1="-1.5" y1="4.5" x2="-1.5" y2="8.5" stroke="#2c241d" stroke-width="1.5" stroke-linecap="round"/>' +
    '<line x1="3" y1="4.5" x2="3.2" y2="8.5" stroke="#2c241d" stroke-width="1.5" stroke-linecap="round"/>' +
    '<line x1="5.8" y1="4.5" x2="6.2" y2="8.5" stroke="#2c241d" stroke-width="1.6" stroke-linecap="round"/>' +
    '<ellipse cx="-0.5" cy="1.2" rx="8.2" ry="5.2" fill="#5c493b" stroke="#18222f" stroke-width="0.95"/>' +
    '<path d="M -4,-3.8 L 2,-5.2 L 7,-2.2" fill="none" stroke="#3b2e25" stroke-width="1.8" stroke-linecap="round"/>' +
    '<ellipse cx="7.4" cy="0.5" rx="3.4" ry="2.6" fill="#6b5646" stroke="#18222f" stroke-width="0.9"/>' +
    '<ellipse cx="10.6" cy="1.2" rx="1.4" ry="1.8" fill="#c79e88" stroke="#18222f" stroke-width="0.7"/>' +
    '<path d="M 8.6,2.2 Q 10.2,1.2 10.4,-0.2" fill="none" stroke="#f9f8f6" stroke-width="1.2" stroke-linecap="round"/>' +
    '<circle cx="7.4" cy="-0.4" r="0.75" fill="#18222f"/>' +
    "</g>"
  );
}

function eagleSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-eagle="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="28" fill="rgba(255,255,255,0.001)"/>' +
    '<path d="M -22,3 Q -12,-9 -2,-2 Q 10,-11 22,1 Q 12,-3 3,2 L -3,4 Q -12,-1 -22,3 Z" fill="#4a3525" stroke="#18222f" stroke-width="0.9" stroke-linejoin="round"/>' +
    '<path d="M -4,3 L 0,10 L 4,3 Z" fill="#5c4330" stroke="#18222f" stroke-width="0.8"/>' +
    '<circle cx="0" cy="-3.2" r="2.6" fill="#d4a759" stroke="#18222f" stroke-width="0.7"/>' +
    '<polygon points="0,-5.8 1.5,-7.6 -1.5,-7.6" fill="#f59e0b"/>' +
    "</g>"
  );
}

function snowboarderSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-snowboarder="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    // Big curved powder slash spray
    '<path d="M -6,5 Q -17,0 -19,-9 Q -12,-3 -5,-1 Z" fill="#ffffff" opacity="0.94"/>' +
    '<circle cx="-17" cy="-10" r="2.2" fill="#ffffff" opacity="0.86"/>' +
    '<circle cx="-21" cy="-5" r="1.7" fill="#ffffff" opacity="0.78"/>' +
    // Snowboard deck (vibrant coral/gold)
    '<path d="M -9,5.5 L 9,10.5" stroke="#e11d48" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M -8,5.8 L 8,10.2" stroke="#18222f" stroke-width="0.9" stroke-linecap="round"/>' +
    // Dynamic rider torso & arms outstretched for balance
    '<path d="M -2,6.5 L 1,-2.5 L 4,7.5" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M -6,-4.5 L 1,-3 L 8,-1.5" fill="none" stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round"/>' +
    '<circle cx="1.2" cy="-7.2" r="2.8" fill="#18222f" stroke="#f8fafc" stroke-width="0.8"/>' +
    '<rect x="-0.4" y="-8.2" width="3.6" height="1.5" rx="0.6" fill="#38bdf8"/>' +
    "</g>"
  );
}

function snowshoerSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-snowshoer="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="0" cy="9" rx="9" ry="2.2" fill="rgba(16,24,36,0.2)"/>' +
    // Wide oval snowshoes
    '<ellipse cx="-3.8" cy="8.5" rx="4.2" ry="1.6" fill="#0f766e" stroke="#18222f" stroke-width="0.8"/>' +
    '<ellipse cx="4.4" cy="8.5" rx="4.2" ry="1.6" fill="#0f766e" stroke="#18222f" stroke-width="0.8"/>' +
    // Backpack + warm terracotta parka + trekking poles
    '<rect x="-5.8" y="-4" width="4.4" height="6.8" rx="1.4" fill="#cdae72" stroke="#18222f" stroke-width="0.7"/>' +
    '<path d="M -2.5,7.5 L 0,1 L 3.2,7.5" fill="none" stroke="#1e293b" stroke-width="2.1" stroke-linecap="round"/>' +
    '<path d="M 0,1.5 L 1,-5 L 4.5,-2" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="1.5" cy="-8.5" r="2.7" fill="#fde68a" stroke="#18222f" stroke-width="0.7"/>' +
    '<path d="M -1,-9.5 Q 1.5,-12.5 4,-9.5 Z" fill="#c8332b"/>' +
    '<line x1="4.8" y1="-2" x2="9.5" y2="8.5" stroke="#18222f" stroke-width="1.2"/>' +
    '<line x1="-2.2" y1="-1" x2="-7.5" y2="8.5" stroke="#18222f" stroke-width="1.2"/>' +
    "</g>"
  );
}

function kumaBearSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-kuma="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<ellipse cx="0" cy="10.5" rx="8.5" ry="2.4" fill="rgba(16,24,36,0.28)"/>' +
    '<ellipse cx="0" cy="4" rx="7.8" ry="6.8" fill="#8b693c" stroke="#18222f" stroke-width="0.95"/>' +
    '<circle cx="0" cy="-4.5" r="5.2" fill="#a27d48" stroke="#18222f" stroke-width="0.95"/>' +
    '<circle cx="-4.4" cy="-8.5" r="2.1" fill="#8b693c" stroke="#18222f" stroke-width="0.85"/>' +
    '<circle cx="4.4" cy="-8.5" r="2.1" fill="#8b693c" stroke="#18222f" stroke-width="0.85"/>' +
    '<ellipse cx="0" cy="-3.2" rx="2.6" ry="1.9" fill="#e5cfa8"/>' +
    '<circle cx="0" cy="-3.9" r="0.95" fill="#18222f"/>' +
    '<circle cx="-1.9" cy="-5.6" r="0.75" fill="#18222f"/>' +
    '<circle cx="1.9" cy="-5.6" r="0.75" fill="#18222f"/>' +
    '<path d="M 6.2,1 Q 11.5,-2.2 10.5,-6.5" fill="none" stroke="#8b693c" stroke-width="3" stroke-linecap="round"/>' +
    "</g>"
  );
}

function skierSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-skier="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<path d="M 6,4 Q 16,-2 18,-11 Q 12,-4 5,-2 Z" fill="#ffffff" opacity="0.94"/>' +
    '<circle cx="16" cy="-12" r="2.2" fill="#ffffff" opacity="0.86"/>' +
    '<circle cx="20" cy="-6.5" r="1.7" fill="#ffffff" opacity="0.78"/>' +
    '<line x1="-7" y1="8.5" x2="8" y2="3" stroke="#18222f" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M 0,5.5 L -3,-3 L 2.5,-6.2" fill="none" stroke="#2563eb" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="1.2" cy="-9.5" r="2.8" fill="#f5c518" stroke="#18222f" stroke-width="0.7"/>' +
    '<line x1="-3" y1="-2" x2="-10.5" y2="2.2" stroke="#18222f" stroke-width="1.2"/>' +
    "</g>"
  );
}

function hikerSvg(x: number, y: number, sx: number, sy: number, coat = "#ef4444"): string {
  return (
    `<g class="map-interactive" data-map-hiker="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<rect x="-5.8" y="-7.8" width="4.8" height="7.4" rx="1.3" fill="#f59e0b" stroke="#18222f" stroke-width="0.7" transform="rotate(-10)"/>' +
    `<path d="M 0,5 L 2,-4.5 L 5.8,-3.5 L 3.8,4" fill="none" stroke="${coat}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>` +
    '<circle cx="3.8" cy="-8.8" r="2.7" fill="#fde68a" stroke="#18222f" stroke-width="0.7"/>' +
    '<line x1="5.8" y1="-3.5" x2="11" y2="5" stroke="#f8fafc" stroke-width="1.25"/>' +
    '<line x1="1" y1="-2.5" x2="-3.5" y2="5.5" stroke="#f8fafc" stroke-width="1.25"/>' +
    "</g>"
  );
}

function cyclistSvg(x: number, y: number, sx: number, sy: number): string {
  return (
    `<g class="map-interactive" data-map-cyclist="1" transform="translate(${x}, ${y}) scale(${sx}, ${sy})" pointer-events="all">` +
    '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
    '<circle cx="-6.5" cy="4.2" r="4.6" fill="none" stroke="#18222f" stroke-width="1.7"/>' +
    '<circle cx="6.5" cy="4.2" r="4.6" fill="none" stroke="#18222f" stroke-width="1.7"/>' +
    '<path d="M -6.5,4.2 L 0,-2.2 L 6.5,4.2 M -1,-2.2 L 4.5,-3.2" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M -1,-2.2 L 2.2,-7.5 L 5.4,-5.2" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="3.4" cy="-10.4" r="2.5" fill="#f8fafc" stroke="#18222f" stroke-width="0.75"/>' +
    "</g>"
  );
}

export const WINTER_MAP_CRITTERS_SVG: string = [
  // Soaring Golden Eagle over the alpine skyline (open sky)
  eagleSvg(612, 108, 1.45, 1.45),
  // Powder Skier (open Madarao lower-left snow apron) & Powder Snowboarder (open Tangram snow pocket)
  skierSvg(348, 880, 1.65, 1.65),
  snowboarderSvg(1336, 704, 1.65, 1.65),
  // Beech-Forest Snowshoer (central non-ski beech forest glade)
  snowshoerSvg(698, 734, 1.6, 1.6),
  // Ural Snow Owls — strictly perched inside real evergreen forest canopies (Forests 1, 3, 4)
  owlSvg(92, 484, 1.65, 1.65, true),
  owlSvg(956, 356, 1.65, 1.65, true),
  owlSvg(1516, 516, 1.65, 1.65, true),
  // Japanese Squirrels — strictly inside dense conifer forests (Forests 1, 4)
  squirrelSvg(42, 540, 1.65, 1.65, true),
  squirrelSvg(1506, 610, -1.6, 1.6, true),
  // Japanese Serows (Kamoshika) — strictly inside mountain forests (Forests 1, 3, 4)
  kamoshikaSvg(42, 640, 1.65, 1.65, "#bfb9ae", "#d8d3c9"),
  kamoshikaSvg(956, 434, -1.55, 1.55, "#c9c4ba", "#e2ddd4"),
  kamoshikaSvg(1554, 574, -1.55, 1.55, "#bfb9ae", "#d8d3c9"),
  // Japanese Snow Monkeys (Macaques) — strictly inside non-ski forests (Forests 2, 4)
  monkeySvg(744, 678, 1.65, 1.65, true),
  monkeySvg(1484, 678, -1.55, 1.55, true),
  // Japanese Tanuki (Raccoon Dogs) — lower forest edges (Forests 2, 4)
  tanukiSvg(756, 826, 1.65, 1.65),
  tanukiSvg(1548, 706, -1.55, 1.55),
  // Japanese Red Foxes (Kitsune) — quiet wooded edges (Forests 2, 1)
  foxSvg(948, 804, 1.65, 1.65, "#cc6333"),
  foxSvg(42, 804, 1.55, 1.55, "#d9713f"),
  // Japanese Snow Hares (pure white winter coat) — wooded glades (Forests 1, 2)
  hareSvg(156, 452, 1.7, 1.7, true),
  hareSvg(1024, 804, -1.6, 1.6, true),
  // Friendly Kuma Bear right beside Shiki Enclave (below Route 504)
  kumaBearSvg(1078, 920, 1.65, 1.65),
].join("");

export const GREEN_MAP_CRITTERS_SVG: string = [
  // Soaring Golden Eagle over the summer peaks (open sky)
  eagleSvg(612, 108, 1.45, 1.45),
  // Hikers on open hillsides (clear of clickable route strokes & labels)
  hikerSvg(784, 304, 1.6, 1.6, "#ef4444"),
  hikerSvg(416, 436, -1.55, 1.55, "#2563eb"),
  // Highland Road / E-Bike Cyclist beside Route 504 (clear of clickable route line)
  cyclistSvg(1296, 878, 1.65, 1.65),
  // Tawny Forest Owls — strictly perched inside real beech/pine forests (Forests 1, 3, 4)
  owlSvg(92, 484, 1.65, 1.65, false),
  owlSvg(956, 356, 1.65, 1.65, false),
  owlSvg(1516, 516, 1.65, 1.65, false),
  // Summer Chestnut Squirrels — strictly inside pine & beech forests (Forests 1, 4)
  squirrelSvg(42, 540, 1.65, 1.65, false),
  squirrelSvg(1506, 610, -1.6, 1.6, false),
  // Japanese Serows (Kamoshika) — strictly inside mountain forests (Forests 1, 3, 4)
  kamoshikaSvg(42, 640, 1.65, 1.65, "#bfb9ae", "#d8d3c9"),
  kamoshikaSvg(956, 434, -1.55, 1.55, "#c9c4ba", "#e2ddd4"),
  kamoshikaSvg(1554, 574, -1.55, 1.55, "#bfb9ae", "#d8d3c9"),
  // Japanese Macaques — strictly inside central & eastern forests (Forests 2, 4)
  monkeySvg(738, 608, 1.65, 1.65, false),
  monkeySvg(1484, 678, -1.55, 1.55, false),
  // Japanese Tanuki (Raccoon Dogs) — woodland margins (Forests 2, 4)
  tanukiSvg(756, 826, 1.65, 1.65),
  tanukiSvg(1550, 686, -1.55, 1.55),
  // Japanese Red Foxes (Kitsune) — forest edges (Forests 2, 1)
  foxSvg(948, 804, 1.65, 1.65, "#d9713f"),
  foxSvg(42, 804, 1.55, 1.55, "#ea7d48"),
  // Summer Brown Mountain Hares (Nousagi) — wooded glades (Forests 1, 2)
  hareSvg(156, 452, 1.7, 1.7, false),
  hareSvg(1024, 804, -1.6, 1.6, false),
  // Japanese Wild Boars (Inoshishi) — shaded lower woodland (Forests 2, 4)
  boarSvg(684, 826, 1.65, 1.65),
  boarSvg(1544, 742, -1.55, 1.55),
  // Friendly Kuma Bear right beside Shiki Enclave (clear of Route 504)
  kumaBearSvg(1078, 920, 1.65, 1.65),
].join("");

export const WILDLIFE_CLICK_BINDINGS: Array<[string, string]> = [
  ["[data-map-eagle]", "eagle"],
  ["[data-map-snowboarder]", "snowboarder"],
  ["[data-map-snowshoer]", "snowshoer"],
  ["[data-map-tanuki]", "tanuki"],
  ["[data-map-owl]", "owl"],
  ["[data-map-squirrel]", "squirrel"],
  ["[data-map-boar]", "boar"],
];

export function serializeWildlifeCards(): string {
  return JSON.stringify(WILDLIFE_CARDS).replace(/</g, "\\u003c");
}
