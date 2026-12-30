import type {
  LiftStatusItem,
  LiveResortStatus,
  OperationalStatus,
  TrailGrooming,
  TrailStatusItem,
} from "./types.ts";

const MADARAO_CONDITIONS_URL = "https://www.madarao.jp/ski/conditions";
const TANGRAM_LIFT_URL = "https://www.tangram.jp/ski/ski/lift.php";
const TANGRAM_TOP_URL = "https://www.tangram.jp/ski/";

const STATUS_CACHE_KEY = "snow:resort-status:v5";
const TRANSLATION_CACHE_PREFIX = "snow:tr:ja2en:v3:";
const STATUS_FRESH_TTL_MS = 20 * 60 * 1000; // 20 minutes
const STATUS_KV_TTL_SECONDS = 2 * 60 * 60; // 2 hours fallback
const TRANSLATION_KV_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

interface CachedStatusEnvelope {
  cachedAt: number;
  statuses: Record<string, LiveResortStatus>;
}

const MADARAO_LIFT_EN: Record<string, string> = {
  "第1リフト": "Lift 1",
  "第2クワッドリフト": "Quad Lift 2",
  "第3リフト": "Lift 3",
  "第5リフト": "Lift 5",
  "スーパークワッドリフト": "Super Quad",
  "第11リフト": "Lift 11",
  "第12リフト": "Lift 12",
  "第13リフト": "Lift 13",
  "第15リフト": "Lift 15 (Tangram Link)",
};

const MADARAO_REGULAR_COURSES: ReadonlyArray<{
  jp: string;
  en: string;
  matchKey: string;
  grooming: TrailGrooming;
}> = [
  { jp: "パラダイス", en: "Paradise", matchKey: "パラダイス", grooming: "groomed" },
  { jp: "初心者A", en: "Beginner A", matchKey: "初心者A", grooming: "groomed" },
  { jp: "初心者B", en: "Beginner B", matchKey: "初心者B", grooming: "groomed" },
  { jp: "ユートピア", en: "Utopia", matchKey: "ユートピア", grooming: "groomed" },
  { jp: "白樺コース", en: "Shirakaba Course", matchKey: "白樺", grooming: "groomed" },
  { jp: "チャンピオン", en: "Champion", matchKey: "チャンピオン", grooming: "groomed" },
  { jp: "ワールドカップ", en: "World Cup", matchKey: "ワールドカップ", grooming: "ungroomed" },
  { jp: "カービング", en: "Carving", matchKey: "カービング", grooming: "groomed" },
  { jp: "ジャイアント", en: "Giant", matchKey: "ジャイアント", grooming: "groomed" },
  { jp: "ポールA", en: "Pole A", matchKey: "ポールA", grooming: "groomed" },
  { jp: "ポールB", en: "Pole B", matchKey: "ポールB", grooming: "groomed" },
  { jp: "トラバース", en: "Traverse", matchKey: "トラバース", grooming: "groomed" },
  { jp: "クリスタル", en: "Crystal", matchKey: "クリスタル", grooming: "groomed" },
  { jp: "スカイラブ", en: "Sky Love", matchKey: "スカイラブ", grooming: "groomed" },
  { jp: "スカイビュー", en: "Sky View", matchKey: "スカイビュー", grooming: "groomed" },
  { jp: "オーシャンビュー", en: "Ocean View", matchKey: "オーシャンビュー", grooming: "groomed" },
  { jp: "アドベンチャーアイル", en: "Adventure Aisle", matchKey: "アドベンチャー", grooming: "ungroomed" },
  { jp: "ハイジ方面連絡路", en: "Heidi / Tangram Link", matchKey: "ハイジ", grooming: "groomed" },
  { jp: "ボード初心者専用エリア", en: "Board Beginner Area", matchKey: "ボード初心者", grooming: "groomed" },
];

const MADARAO_TRAIL_EN: Record<string, { name: string; grooming: TrailGrooming }> = {
  "スノーパーク": { name: "Snow Park", grooming: "park" },
  "SNOW BASE": { name: "SNOW BASE Park", grooming: "park" },
  "パウダーシアター": { name: "Powder Theater", grooming: "tree-run" },
  "パウダーウェーブ2": { name: "Powder Wave 2", grooming: "tree-run" },
  "リバーライン": { name: "River Line", grooming: "tree-run" },
  "クリスタルボウル": { name: "Crystal Bowl", grooming: "tree-run" },
  NINJA: { name: "NINJA", grooming: "tree-run" },
  "SAWA I": { name: "SAWA I", grooming: "tree-run" },
  "SAWA II": { name: "SAWA II", grooming: "tree-run" },
  "SAWA III": { name: "SAWA III", grooming: "tree-run" },
  "ラビットコース": { name: "Rabbit Course", grooming: "tree-run" },
  "カモシカコース": { name: "Kamoshika Course", grooming: "tree-run" },
  "ベアーコース": { name: "Bear Course", grooming: "tree-run" },
};

const TANGRAM_LIFT_EN: Record<string, string> = {
  "第1ペア": "Pair Lift 1 (Madarao Link)",
  "第2ペア": "Pair Lift 2",
  "第3クワッド": "Quad Lift 3",
  "第5クワッド": "Quad Lift 5 (Nojiri Terrace)",
  "第6ペア": "Pair Lift 6",
};

const TANGRAM_TRAIL_EN: Array<[RegExp, string]> = [
  [/ハートランドライン/, "Heartland Line"],
  [/クイーンズダウンヒル（上部）/, "Queen's Downhill (Upper)"],
  [/クイーンズダウンヒル（下部）/, "Queen's Downhill (Lower)"],
  [/ジグザグライン/, "Zigzag Line"],
  [/グリーンライン/, "Green Line"],
  [/フォレストライン（上部）/, "Forest Line (Upper)"],
  [/フォレストライン（下部）/, "Forest Line (Lower)"],
  [/ビレッジライン/, "Village Line"],
  [/ホワイトライン/, "White Line"],
  [/パンタンライン/, "Pantan Line"],
  [/プライマリーライン/, "Primary Line"],
  [/ジャックダウンヒル/, "Jack Downhill"],
  [/ファミリーライン/, "Family Line"],
  [/マルチプレイライン/, "Multiplay Line"],
  [/スカイラブライン/, "Skylove Line"],
  [/キングススラローム/, "King's Slalom"],
  [/ももダウンヒル/, "Momo Downhill"],
  [/あんずダウンヒル/, "Anzu Downhill"],
  [/りんごランド/, "Ringo Land"],
  [/ぶどう沢/, "Budouzawa"],
  [/ぶどう谷/, "Budoudani"],
];

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ndash;|&#8211;/g, "–")
    .replace(/&mdash;|&#8212;/g, "—")
    .replace(/&#8451;/g, "°C")
    .replace(/&#(\d+);/g, (_m, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCharCode(n) : "";
    })
    .replace(/\s+/g, " ")
    .trim();
}

function classifyJapaneseStatus(
  text: string,
  rawCell = "",
  kind: "lift" | "trail" = "trail"
): {
  status: OperationalStatus;
  label: string;
  labelJa: string;
  hoursNote?: string;
} {
  const combined = `${text} ${rawCell}`.toLowerCase();

  // Operating hours (e.g. Madarao's "8:30〜16:30" or "9:00-15:45") mean the lift/course is OPEN
  const hoursMatch = text.match(/(\d{1,2}:\d{2})\s*[〜～\-–]\s*(\d{1,2}:\d{2})/);
  if (hoursMatch && !/運休|見合|待機|準備中|終了|閉鎖|close|suspend/.test(combined)) {
    return {
      status: "open",
      label: "Open",
      labelJa: kind === "lift" ? "運行中" : "滑走可",
      hoursNote: `${hoursMatch[1]}–${hoursMatch[2]}`,
    };
  }

  if (
    /condition_open|alt="open"|alt="○"|\bopen\b|運行中|営業中|滑走可|オープン|全面滑走|operating/.test(
      combined
    ) &&
    !/一部|close|終了|運休|見合|待機|準備中|閉鎖/.test(combined)
  ) {
    return {
      status: "open",
      label: "Open",
      labelJa: kind === "lift" ? "運行中" : "滑走可",
    };
  }

  if (/condition_part|一部滑走|一部運行|alt="△"|partial/.test(combined)) {
    return {
      status: "partial",
      label: "Partial",
      labelJa: kind === "lift" ? "一部運行" : "一部滑走可",
    };
  }

  if (/待機|調査中|見合わせ|準備中|standby|hold|遅延/.test(combined)) {
    return {
      status: "standby",
      label: "Standby",
      labelJa: text && /[\u3040-\u9fff]/.test(text) ? text : "待機中",
    };
  }

  if (
    /condition_close|alt="close"|alt="×"|閉鎖|運休|営業終了|クローズ|closed|suspended/.test(
      combined
    )
  ) {
    return {
      status: "closed",
      label: "Closed",
      labelJa:
        text && /[\u3040-\u9fff]/.test(text)
          ? text
          : kind === "lift"
          ? "運休"
          : "閉鎖",
    };
  }

  return { status: "unknown", label: text || "Unknown", labelJa: text || "不明" };
}

function translateSnowQuality(jp: string | undefined): string | undefined {
  if (!jp) return undefined;
  if (/パウダー|粉雪/.test(jp)) return "Powder";
  if (/新雪/.test(jp)) return "Fresh Snow";
  if (/圧雪/.test(jp)) return "Packed / Groomed";
  if (/湿雪|シャーベット/.test(jp)) return "Wet Snow";
  if (/アイス|固/.test(jp)) return "Firm / Icy";
  return jp;
}

function translateCrowd(jp: string | undefined): string | undefined {
  if (!jp) return undefined;
  if (/余裕/.test(jp)) return "Low / Quiet";
  if (/やや混/.test(jp)) return "Moderate";
  if (/混雑/.test(jp)) return "Busy";
  return jp;
}

/**
 * Deterministic light translation for common short Japanese lift/trail notes
 * (saves AI calls for repetitive structured labels like "600m", "2026-27シーズン準備中").
 */
export function translateShortSkiNote(jp: string | undefined): string | undefined {
  if (!jp) return undefined;
  let out = jp
    .replace(/ｍ/g, "m")
    .replace(/（下部含む）/g, " (incl. lower)")
    .replace(/(\d{4}-\d{2})シーズン準備中/g, "Preparing for $1 season")
    .replace(/シーズン準備中/g, "Preparing for season")
    .replace(
      /斑尾高原スキー場連絡リフト[（(]第15リフト[）)]運行開始に伴い、?タングラム第1リフト山頂より\s*両スキー場の行き来が可能/g,
      "· Madarao summit link open via Lift #15"
    )
    .replace(/野尻湖観光テラスも営業中|野尻湖テラスも営業中/g, "· Nojiriko Terrace open")
    .replace(/野尻湖テラス観光リフトのみ運行/g, "Nojiriko Terrace sightseeing lift only")
    .replace(/ナイター営業中?/g, "Night skiing")
    .replace(/通常営業/g, "Normal operation")
    .replace(/オープン/g, " open")
    .replace(/～|〜/g, "–")
    .replace(/\s+/g, " ")
    .trim();
  return out || undefined;
}

function parseNumberFromText(text: string | undefined): number | null {
  if (!text) return null;
  const m = text.match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
}

function summarizeTrails(items: TrailStatusItem[]): LiveResortStatus["trails"] {
  let openCount = 0;
  let groomedOpenCount = 0;
  let ungroomedOpenCount = 0;
  let treeRunOpenCount = 0;

  for (const t of items) {
    const isOpen = t.status === "open" || t.status === "partial";
    if (!isOpen) continue;
    openCount++;
    if (t.grooming === "groomed") groomedOpenCount++;
    else if (t.grooming === "ungroomed") ungroomedOpenCount++;
    else if (t.grooming === "tree-run") treeRunOpenCount++;
  }

  return {
    openCount,
    totalCount: items.length,
    groomedOpenCount,
    ungroomedOpenCount,
    treeRunOpenCount,
    items,
  };
}

/**
 * Fast deterministic hash for KV translation caching.
 */
function hashText(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

/**
 * Translates a Japanese resort notice into English using Cloudflare Workers AI
 * (@cf/meta/m2m100-1.2b), cached in KV for 7 days per unique notice string.
 */
export async function translateJapaneseNotice(
  textJa: string | undefined,
  ai: Ai | undefined,
  kv: KVNamespace | undefined
): Promise<string | undefined> {
  if (!textJa) return undefined;
  // Already ASCII/English?
  if (!/[\u3040-\u9fff]/.test(textJa)) return textJa;

  const cacheKey = `${TRANSLATION_CACHE_PREFIX}${hashText(textJa)}`;
  if (kv) {
    const cached = await kv.get(cacheKey);
    if (cached) return cached;
  }

  if (ai) {
    try {
      // Pre-normalize Japanese weekday parens (e.g. （月）-> (Mon)) so M2M100 doesn't translate 月 as "month"
      const normalizedForMt = textJa
        .replace(/[（(]月[）)]/g, " (Mon) ")
        .replace(/[（(]火[）)]/g, " (Tue) ")
        .replace(/[（(]水[）)]/g, " (Wed) ")
        .replace(/[（(]木[）)]/g, " (Thu) ")
        .replace(/[（(]金[）)]/g, " (Fri) ")
        .replace(/[（(]土[）)]/g, " (Sat) ")
        .replace(/[（(]日[）)]/g, " (Sun) ")
        .replace(/\s+/g, " ")
        .trim();

      const res = await ai.run("@cf/meta/m2m100-1.2b", {
        text: normalizedForMt,
        source_lang: "ja",
        target_lang: "en",
      });
      const rawTranslated =
        res && "translated_text" in res && typeof res.translated_text === "string"
          ? res.translated_text.trim()
          : undefined;
      const translated = rawTranslated
        ? rawTranslated
            .replace(/\bcontact\s+Lift\b/gi, "Link Lift")
            .replace(/\bLifte\b/gi, "Lift")
            .replace(/\btangram connectable\b/gi, "Connected to Tangram")
            .replace(/\bcourse OPEN\b/gi, "courses open")
            .replace(/\b1st lift\b/gi, "Lift 1")
            .replace(/\b2nd Quad lift\b/gi, "Quad Lift 2")
            .replace(/\s+/g, " ")
            .trim()
        : undefined;
      if (translated) {
        if (kv) {
          await kv.put(cacheKey, translated, {
            expirationTtl: TRANSLATION_KV_TTL_SECONDS,
          });
        }
        return translated;
      }
    } catch (err) {
      console.error(
        JSON.stringify({
          message: "workers ai translation failed",
          error: err instanceof Error ? err.message : String(err),
        })
      );
    }
  }

  return undefined;
}

/**
 * Parses Madarao Mountain Resort's official /ski/conditions page.
 */
export function parseMadaraoConditionsHtml(
  html: string,
  fetchedAt: string
): LiveResortStatus {
  const kvMap = new Map<string, string>();
  const flexPairs = html.matchAll(
    /<div[^>]*class="[^"]*flex-table-head[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<div[^>]*class="[^"]*flex-table-cell[^"]*"[^>]*>([\s\S]*?)<\/div>/gi
  );
  for (const m of flexPairs) {
    const k = stripTags(m[1]);
    const v = stripTags(m[2]);
    if (k && !kvMap.has(k)) kvMap.set(k, v);
  }

  const noticeMatch = html.match(
    /ゲレンデインフォメーション[\s\S]{0,120}?<p[^>]*>([\s\S]*?)<\/p>/i
  );
  const noticeRaw = noticeMatch ? stripTags(noticeMatch[1]) : undefined;
  const noticeJa =
    noticeRaw && noticeRaw.length > 8 ? noticeRaw.slice(0, 260) : undefined;

  const lifts: LiftStatusItem[] = [];
  const trails: TrailStatusItem[] = [];

  const tableMatch = html.match(/<table[\s\S]*?<\/table>/i);
  if (tableMatch) {
    const rows = tableMatch[0].match(/<tr[\s\S]*?<\/tr>/gi) || [];
    let section: "lifts" | "trails" = "lifts";

    for (const row of rows) {
      if (/リフト運行予定/.test(row)) {
        section = "lifts";
        continue;
      }
      if (/ツリーラン・パーク情報/.test(row)) {
        section = "trails";
        continue;
      }

      const th = row.match(/<th[^>]*>([\s\S]*?)<\/th>/i);
      const td = row.match(/<td[^>]*>([\s\S]*?)<\/td>/i);
      if (!th || !td) continue;

      const jpName = stripTags(th[1]);
      const tdText = stripTags(td[1]);
      if (!jpName) continue;

      const parsedStatus = classifyJapaneseStatus(
        tdText,
        td[1],
        section === "lifts" ? "lift" : "trail"
      );

      if (section === "lifts") {
        lifts.push({
          name: MADARAO_LIFT_EN[jpName] ?? jpName,
          japaneseName: jpName,
          status: parsedStatus.status,
          statusLabel: parsedStatus.label,
          statusLabelJa: parsedStatus.labelJa,
          ...(parsedStatus.hoursNote
            ? {
                note: parsedStatus.hoursNote,
                noteEn: parsedStatus.hoursNote,
                noteJa: parsedStatus.hoursNote,
              }
            : {}),
        });
      } else {
        const meta = MADARAO_TRAIL_EN[jpName];
        trails.push({
          name: meta?.name ?? jpName,
          japaneseName: jpName,
          status: parsedStatus.status,
          statusLabel: parsedStatus.label,
          statusLabelJa: parsedStatus.labelJa,
          grooming: meta?.grooming ?? "tree-run",
        });
      }
    }
  }

  // Merge Madarao's 19 regular ski courses from the official "滑走可能コース" field
  // (combined with the 13 tree runs/parks from the table above = all 32 official courses).
  if (kvMap.has("滑走可能コース")) {
    const openListRaw = kvMap.get("滑走可能コース") || "";
    const openTokens =
      !/^(なし|クローズ|閉鎖|準備中|-|—)$/.test(openListRaw.trim()) && openListRaw.trim().length > 0
        ? openListRaw
            .split(/[・、,]/)
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

    const regularItems: TrailStatusItem[] = MADARAO_REGULAR_COURSES.map((course) => {
      const matchedToken = openTokens.find((tok) => tok.includes(course.matchKey));
      if (!matchedToken) {
        return {
          name: course.en,
          japaneseName: course.jp,
          status: "closed",
          statusLabel: "Closed",
          statusLabelJa: "閉鎖",
          grooming: course.grooming,
        };
      }
      const parenMatch = matchedToken.match(/[（(]([^）)]+)[）)]/);
      const isPartial = /除く|一部/.test(matchedToken);
      const noteJa = parenMatch ? parenMatch[1] : undefined;
      const noteEn = noteJa
        ? noteJa
            .replace(/上部除く/, "Excl. upper")
            .replace(/下部除く/, "Excl. lower")
            .replace(/一部/, "Partial")
        : undefined;
      return {
        name: course.en,
        japaneseName: course.jp,
        status: isPartial ? "partial" : "open",
        statusLabel: isPartial ? "Partial" : "Open",
        statusLabelJa: isPartial ? "一部滑走可" : "滑走可",
        grooming: course.grooming,
        ...(noteJa ? { note: noteEn ?? noteJa, noteEn, noteJa } : {}),
      };
    });

    // Put regular ski courses first, followed by the 13 tree runs & parks
    trails.unshift(...regularItems);
  }

  const snowQualityJa = kvMap.get("雪質") || undefined;
  const crowdForecastJa = kvMap.get("リフト混雑予想") || undefined;

  return {
    resortId: "madarao",
    resortName: "Madarao Mountain Resort",
    resortNameJa: "斑尾高原スキー場",
    sourceUrl: MADARAO_CONDITIONS_URL,
    fetchedAt,
    notice: noticeJa,
    noticeJa,
    reportedSnowDepthCm: parseNumberFromText(kvMap.get("積雪")),
    reportedNewSnow24hCm: parseNumberFromText(kvMap.get("降雪(24H)")),
    reportedTempC: parseNumberFromText(kvMap.get("気温")),
    snowQuality: translateSnowQuality(snowQualityJa),
    snowQualityJa,
    crowdForecast: translateCrowd(crowdForecastJa),
    crowdForecastJa,
    lifts: {
      openCount: lifts.filter((l) => l.status === "open" || l.status === "partial").length,
      totalCount: lifts.length,
      items: lifts,
    },
    trails: summarizeTrails(trails),
  };
}

function translateTangramLift(jp: string): string {
  for (const [prefix, en] of Object.entries(TANGRAM_LIFT_EN)) {
    if (jp.startsWith(prefix)) return en;
  }
  return jp;
}

function translateTangramTrail(jp: string): { name: string; grooming: TrailGrooming } {
  let grooming: TrailGrooming = "groomed";
  if (/ツリーラン/.test(jp)) grooming = "tree-run";
  else if (/無圧雪|非圧雪/.test(jp)) grooming = "ungroomed";

  for (const [pattern, en] of TANGRAM_TRAIL_EN) {
    if (pattern.test(jp)) {
      return { name: en, grooming };
    }
  }
  return { name: jp.replace(/[（(][^）)]*[）)]/g, "").trim() || jp, grooming };
}

/**
 * Parses Tangram Ski Circus's official /ski/ski/lift.php page.
 */
export function parseTangramLiftHtml(
  html: string,
  fetchedAt: string
): LiveResortStatus {
  const lifts: LiftStatusItem[] = [];
  const trails: TrailStatusItem[] = [];

  const newsMatch = html.match(
    /<dl[^>]*class="[^"]*headerNews[^"]*"[^>]*>[\s\S]*?<dd[^>]*>([\s\S]*?)<\/dd>/i
  );
  const noticeJa = newsMatch ? stripTags(newsMatch[1]).slice(0, 260) : undefined;

  const liftBlockMatch = html.match(
    /<div class="lift list">([\s\S]*?)<\/div>\s*<\/div>\s*<div>\s*<div class="course list">/i
  );
  if (liftBlockMatch) {
    const lines = liftBlockMatch[1].matchAll(
      /<div class="line\s+([^"]*)">\s*<div>([\s\S]*?)<\/div>\s*<div class="cond">([\s\S]*?)<\/div>\s*<div>([\s\S]*?)<\/div>\s*<\/div>/gi
    );
    for (const m of lines) {
      const cls = m[1];
      const jpName = stripTags(m[2]);
      const condText = stripTags(m[3]);
      const noteJa = stripTags(m[4]) || undefined;
      const noteEn = translateShortSkiNote(noteJa);
      const parsed = classifyJapaneseStatus(condText, cls, "lift");
      lifts.push({
        name: translateTangramLift(jpName),
        japaneseName: jpName,
        status: parsed.status,
        statusLabel: parsed.label,
        statusLabelJa: parsed.labelJa,
        note: noteEn ?? noteJa,
        noteEn,
        noteJa,
      });
    }
  }

  const courseBlockMatch = html.match(
    /<div class="course list">([\s\S]*?)<\/span>\s*<\/div>/i
  );
  if (courseBlockMatch) {
    const lines = courseBlockMatch[1].matchAll(
      /<div class="line\s+([^"]*)">\s*<div>([\s\S]*?)<\/div>\s*<div class="cond">([\s\S]*?)<\/div>\s*<div>([\s\S]*?)<\/div>\s*<\/div>/gi
    );
    for (const m of lines) {
      const cls = m[1];
      const jpName = stripTags(m[2]);
      const condText = stripTags(m[3]);
      const noteJa = stripTags(m[4]) || undefined;
      const noteEn = translateShortSkiNote(noteJa);
      const parsed = classifyJapaneseStatus(condText, cls, "trail");
      const translated = translateTangramTrail(jpName);
      trails.push({
        name: translated.name,
        japaneseName: jpName,
        status: parsed.status,
        statusLabel: parsed.label,
        statusLabelJa: parsed.labelJa,
        grooming: translated.grooming,
        note: noteEn ?? noteJa,
        noteEn,
        noteJa,
      });
    }
  }

  return {
    resortId: "tangram",
    resortName: "Tangram Ski Circus",
    resortNameJa: "タングラムスキーサーカス",
    sourceUrl: TANGRAM_LIFT_URL,
    fetchedAt,
    notice: noticeJa,
    noticeJa,
    reportedSnowDepthCm: null,
    reportedNewSnow24hCm: null,
    reportedTempC: null,
    lifts: {
      openCount: lifts.filter((l) => l.status === "open" || l.status === "partial").length,
      totalCount: lifts.length,
      items: lifts,
    },
    trails: summarizeTrails(trails),
  };
}

export function parseTangramTopSnowHtml(html: string): {
  reportedSnowDepthCm: number | null;
  reportedTempC: number | null;
  snowQuality?: string;
  snowQualityJa?: string;
} {
  const getTd = (label: string): string | undefined => {
    const m = html.match(
      new RegExp(`<th[^>]*>\\s*${label}\\s*<\\/th>\\s*<td[^>]*>([\\s\\S]*?)<\\/td>`, "i")
    );
    return m ? stripTags(m[1]) : undefined;
  };
  const depthText = getTd("積雪");
  const tempText = getTd("気温");
  const snowQualityJa = getTd("雪質") || undefined;
  return {
    reportedSnowDepthCm: parseNumberFromText(depthText),
    reportedTempC: parseNumberFromText(tempText),
    snowQuality: translateSnowQuality(snowQualityJa),
    snowQualityJa,
  };
}

export async function fetchLiveHomeResortStatuses(
  options?: {
    ai?: Ai;
    kv?: KVNamespace;
    now?: Date;
  }
): Promise<Record<string, LiveResortStatus>> {
  const fetchedAt = (options?.now ?? new Date()).toISOString();
  const headers = {
    "User-Agent": "Mozilla/5.0 (compatible; JapanSnowDisplay/1.0; personal-use)",
    Accept: "text/html,application/xhtml+xml",
  };

  const [madaraoRes, tangramRes, tangramTopRes] = await Promise.allSettled([
    fetch(MADARAO_CONDITIONS_URL, { headers }).then(async (r) => {
      if (!r.ok) throw new Error(`Madarao HTTP ${r.status}`);
      return parseMadaraoConditionsHtml(await r.text(), fetchedAt);
    }),
    fetch(TANGRAM_LIFT_URL, { headers }).then(async (r) => {
      if (!r.ok) throw new Error(`Tangram HTTP ${r.status}`);
      return parseTangramLiftHtml(await r.text(), fetchedAt);
    }),
    fetch(TANGRAM_TOP_URL, { headers }).then(async (r) => {
      if (!r.ok) throw new Error(`Tangram top HTTP ${r.status}`);
      return parseTangramTopSnowHtml(await r.text());
    }),
  ]);

  const statuses: Record<string, LiveResortStatus> = {};

  if (madaraoRes.status === "fulfilled") {
    statuses.madarao = madaraoRes.value;
  } else {
    console.error(
      JSON.stringify({
        message: "madarao status fetch failed",
        error:
          madaraoRes.reason instanceof Error
            ? madaraoRes.reason.message
            : String(madaraoRes.reason),
      })
    );
  }

  if (tangramRes.status === "fulfilled") {
    const tangram = tangramRes.value;
    if (tangramTopRes.status === "fulfilled") {
      const topSnow = tangramTopRes.value;
      if (topSnow.reportedSnowDepthCm !== null) {
        tangram.reportedSnowDepthCm = topSnow.reportedSnowDepthCm;
      }
      if (topSnow.reportedTempC !== null) {
        tangram.reportedTempC = topSnow.reportedTempC;
      }
      if (topSnow.snowQualityJa) {
        tangram.snowQualityJa = topSnow.snowQualityJa;
        tangram.snowQuality = topSnow.snowQuality;
      }
    }
    statuses.tangram = tangram;
  } else {
    console.error(
      JSON.stringify({
        message: "tangram status fetch failed",
        error:
          tangramRes.reason instanceof Error
            ? tangramRes.reason.message
            : String(tangramRes.reason),
      })
    );
  }

  // Translate any Japanese resort notices into English (cached in KV for 7 days)
  await Promise.all(
    Object.values(statuses).map(async (st) => {
      if (st.noticeJa) {
        const en = await translateJapaneseNotice(
          st.noticeJa,
          options?.ai,
          options?.kv
        );
        if (en) {
          st.noticeEn = en;
          st.notice = en;
        }
      }
    })
  );

  return statuses;
}

export async function getCachedResortStatuses(
  kv: KVNamespace | undefined,
  ai: Ai | undefined,
  ctx: ExecutionContext,
  options?: { forceRefresh?: boolean }
): Promise<Record<string, LiveResortStatus>> {
  if (!options?.forceRefresh && kv) {
    const cached = await kv.get<CachedStatusEnvelope>(STATUS_CACHE_KEY, "json");
    if (cached?.statuses) {
      const ageMs = Date.now() - cached.cachedAt;
      if (ageMs < STATUS_FRESH_TTL_MS) {
        return cached.statuses;
      }
      ctx.waitUntil(refreshResortStatuses(kv, ai).catch(() => {}));
      return cached.statuses;
    }
  }
  return refreshResortStatuses(kv, ai);
}

export async function refreshResortStatuses(
  kv: KVNamespace | undefined,
  ai?: Ai
): Promise<Record<string, LiveResortStatus>> {
  const statuses = await fetchLiveHomeResortStatuses({ ai, kv });
  if (kv && Object.keys(statuses).length > 0) {
    await kv.put(
      STATUS_CACHE_KEY,
      JSON.stringify({
        cachedAt: Date.now(),
        statuses,
      } satisfies CachedStatusEnvelope),
      { expirationTtl: STATUS_KV_TTL_SECONDS }
    );
  }
  return statuses;
}
