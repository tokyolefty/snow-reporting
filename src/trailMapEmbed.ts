import { serializeGreenSeasonBundle } from "./greenSeason.ts";
import { serializeTrailMapBundle } from "./trailMap.ts";

/**
 * Standalone, commercial-safe embeddable interactive Mt. Madarao & Tangram Trail Map
 * for accommodation websites (e.g. maisondekuma.com/snow-forecast).
 *
 * Query params:
 *   ?lang=en|ja
 *   ?theme=light|dark (default: light, matching maisondekuma.com Powder White/Washi Stone)
 *   ?view=full|tangram|madarao|trees
 *   ?bg=transparent
 */
export function renderTrailMapEmbedHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Sans+JP:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Shippori+Mincho:wght@500;600&display=swap" />
  <title>Mt. Madarao &amp; Tangram Interactive Trail Map — Shiki Enclave</title>
  <style>
    :root {
      color-scheme: light;
      --kuma-navy: #18222f;
      --kuma-slate: #2b3d52;
      --powder-white: #f9f8f6;
      --washi-stone: #efece6;
      --hinoki-gold: #b89763;
      --hinoki-gold-bright: #cdae72;
      --aged-bronze: #9a7b4c;

      --bg: var(--powder-white);
      --surface: #ffffff;
      --surface-subtle: var(--washi-stone);
      --surface-hover: #e6e1d7;
      --border: #ded8cc;
      --border-strong: #c8bca7;
      --ink: var(--kuma-navy);
      --ink-secondary: #5c6672;
      --ink-muted: #78808a;
      --gold: var(--hinoki-gold);
      --gold-deep: var(--aged-bronze);
      --freeze: #2d6860;
      --freeze-tint: #e8f1ef;
      --warn: #9a6b2f;
      --warn-tint: #f6efe2;
      --snow-tint: #eaeff5;
      --snow-deep: #18222f;

      --radius-sm: 3px;
      --radius-md: 4px;
      --font-display: "Cormorant Garamond", "Shippori Mincho", Georgia, "Hiragino Mincho ProN", serif;
      --font-sans: "Plus Jakarta Sans", "Noto Sans JP", -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", system-ui, sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    }

    :root[data-theme="dark"] {
      color-scheme: dark;
      --bg: #111822;
      --surface: #18222f;
      --surface-subtle: #1f2c3d;
      --surface-hover: #2b3d52;
      --border: #2c3b4e;
      --border-strong: #41556e;
      --ink: #f9f8f6;
      --ink-secondary: #cbc5bb;
      --ink-muted: #8f99a6;
      --gold: #cdae72;
      --gold-deep: #e0c48b;
      --freeze: #75b8ae;
      --freeze-tint: rgba(117, 184, 174, 0.15);
      --warn: #d8a962;
      --warn-tint: rgba(216, 169, 98, 0.16);
      --snow-tint: rgba(139, 180, 220, 0.15);
      --snow-deep: #c4ddf4;
    }

    :root[data-bg="transparent"] body {
      background: transparent;
    }

    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--font-sans);
      font-size: 14px;
      line-height: 1.45;
      -webkit-font-smoothing: antialiased;
    }

    .num { font-variant-numeric: tabular-nums; }

    .embed-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      overflow: hidden;
    }

    .embed-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 16px;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
    }

    .embed-head-left {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .embed-head h1 {
      margin: 0;
      font-family: var(--font-display);
      font-size: 1.28rem;
      font-weight: 600;
      line-height: 1.15;
      color: var(--ink);
    }

    .embed-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .segmented {
      display: inline-flex;
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 2px;
      gap: 2px;
    }

    .segmented button {
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--ink-secondary);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 2px;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 140ms ease-out, color 140ms ease-out, border-color 140ms ease-out;
    }

    .segmented button:hover {
      color: var(--ink);
      background: var(--surface-hover);
    }

    .segmented button[aria-pressed="true"] {
      background: var(--surface);
      color: var(--ink);
      border-color: var(--border-strong);
    }

    .link-status-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 14px;
      padding: 8px 16px;
      background: var(--surface-subtle);
      border-bottom: 1px solid var(--border);
      font-size: 0.78rem;
    }

    .link-status-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .link-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--ink);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 140ms ease-out, box-shadow 140ms ease-out;
    }

    .link-badge:hover { border-color: var(--gold); }
    .link-badge.selected {
      border-color: #e4ca93;
      box-shadow: 0 0 0 2px rgba(205, 174, 114, 0.45);
    }

    .link-badge .link-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: #94a3b8;
      flex-shrink: 0;
    }

    .link-badge.open {
      border-color: rgba(22, 163, 74, 0.55);
      background: rgba(22, 163, 74, 0.14);
    }
    .link-badge.open .link-dot {
      background: #22c55e;
      box-shadow: 0 0 6px rgba(34, 197, 94, 0.75);
    }

    .link-badge.partial,
    .link-badge.standby {
      border-color: rgba(217, 119, 6, 0.55);
      background: rgba(217, 119, 6, 0.14);
    }
    .link-badge.partial .link-dot,
    .link-badge.standby .link-dot { background: #f59e0b; }
    .link-badge.closed .link-dot { background: #ef4444; }

    .custom-trail-stage {
      position: relative;
      width: calc(100% - 44px);
      margin: 10px auto;
      aspect-ratio: 1600 / 960;
      background: #122742;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      overflow: hidden;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
    }

    @media (max-width: 640px) {
      .custom-trail-stage {
        width: calc(100% - 24px);
        margin: 8px auto;
      }
    }

    .custom-trail-stage.is-zoomed { touch-action: none; }

    .custom-trail-stage svg {
      width: 100%;
      height: 100%;
      display: block;
      cursor: grab;
      transform-origin: 0 0;
      will-change: transform;
      backface-visibility: hidden;
    }

    .custom-trail-stage.dragging svg { cursor: grabbing; }

    .map-interactive {
      cursor: pointer;
      transition: opacity 150ms ease-out;
    }

    .map-interactive.dimmed { opacity: 0.16; }

    .map-trail-label {
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 700;
      fill: #142234;
      paint-order: stroke;
      stroke: rgba(255, 255, 255, 0.92);
      stroke-width: 3.4px;
      stroke-linejoin: round;
      cursor: pointer;
      pointer-events: auto;
    }

    .map-trail-label.tree {
      fill: #0f3b26;
      font-size: 10.5px;
    }

    .map-trail-label.selected {
      fill: #141d28;
      stroke: #e4ca93;
      stroke-width: 4.4px;
    }

    .map-trail-label.dimmed { opacity: 0.18; }

    .map-zoom-controls {
      position: absolute;
      right: 12px;
      bottom: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 4;
    }

    .map-zoom-btn {
      appearance: none;
      width: 38px;
      height: 38px;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(205, 174, 114, 0.55);
      background: rgba(24, 34, 47, 0.9);
      color: #f9f8f6;
      font-size: 1.1rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(4px);
    }

    .map-zoom-btn:hover {
      background: rgba(43, 61, 82, 0.95);
      border-color: #e4ca93;
    }

    .map-zoom-btn.reset-btn {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.04em;
    }

    .map-inspector {
      position: absolute;
      left: 12px;
      top: 12px;
      max-width: 360px;
      min-width: 240px;
      background: rgba(20, 30, 43, 0.96);
      color: #ffffff;
      border: 1.5px solid rgba(205, 174, 114, 0.82);
      border-radius: var(--radius-md);
      padding: 10px 13px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.48);
      backdrop-filter: blur(8px);
      z-index: 5;
      display: none;
    }

    .map-inspector.visible { display: block; }

    .map-inspector-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 4px;
    }

    .map-inspector-title {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 700;
      line-height: 1.12;
      color: #ffffff;
    }

    .map-inspector-sub {
      font-size: 0.88rem;
      color: #e2ddd3;
      margin-top: 2px;
      line-height: 1.3;
    }

    .map-inspector-close {
      appearance: none;
      border: 1px solid rgba(205, 174, 114, 0.5);
      background: rgba(43, 61, 82, 0.78);
      color: #ffffff;
      width: 30px;
      height: 30px;
      border-radius: 3px;
      font-size: 1.15rem;
      line-height: 1;
      cursor: pointer;
      flex-shrink: 0;
    }

    .map-inspector-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 5px;
      margin-top: 6px;
      font-size: 0.86rem;
    }

    .map-inspector-meta .status-pill,
    .map-inspector-meta .groom-tag {
      font-size: 0.82rem;
      padding: 3px 9px;
    }

    .map-inspector-note {
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px solid rgba(205, 174, 114, 0.28);
      font-size: 0.9rem;
      color: #f0dbab;
      line-height: 1.38;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      font-size: 0.71rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      color: #e2e8f0;
    }
    .status-pill.open { background: rgba(22, 163, 74, 0.28); color: #86efac; }
    .status-pill.partial, .status-pill.standby { background: rgba(217, 119, 6, 0.28); color: #fcd34d; }
    .status-pill.closed { background: rgba(148, 163, 184, 0.2); color: #cbd5e1; }

    .groom-tag {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.1);
      color: #f1f5f9;
    }

    .map-legend-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 16px;
      padding: 8px 16px;
      background: var(--surface-subtle);
      border-top: 1px solid var(--border);
      font-size: 0.73rem;
      color: var(--ink-secondary);
    }

    .map-legend-items {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 14px;
    }

    .legend-item {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
    }

    .legend-swatch {
      display: inline-block;
      width: 14px;
      height: 4px;
      border-radius: 2px;
    }
    .legend-swatch.tree {
      height: 10px;
      background: rgba(34, 132, 82, 0.38);
      border: 1px dashed #1e6e44;
    }
    .legend-swatch.border {
      height: 0;
      border-top: 2px dashed #c84b89;
    }
    .legend-swatch.shiki {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      background: #18222f;
      border: 2px solid #cdae72;
    }

    @keyframes shikiPulse {
      0% { transform: scale(0.95); opacity: 0.95; }
      75% { transform: scale(2.85); opacity: 0; }
      100% { transform: scale(2.85); opacity: 0; }
    }
    @keyframes shikiPillGlow {
      0%, 100% { stroke: #f59e0b; stroke-width: 2.4px; }
      50% { stroke: #fef08a; stroke-width: 4px; }
    }
    .shiki-pulse {
      transform-box: fill-box;
      transform-origin: center;
      animation: shikiPulse 1.9s ease-out infinite;
    }
    .shiki-pulse-delay {
      transform-box: fill-box;
      transform-origin: center;
      animation: shikiPulse 1.9s ease-out 0.95s infinite;
    }
    .shiki-pill-glow {
      animation: shikiPillGlow 1.9s ease-in-out infinite;
    }

    @media (max-width: 720px) {
      .embed-head { padding: 10px 12px; }
      .link-status-bar, .map-legend-bar { padding: 7px 12px; }
      .map-inspector { max-width: calc(100% - 66px); }
    }
  </style>
</head>
<body>
  <section class="embed-panel" aria-label="Mt. Madarao and Tangram Interactive Trail Map">
    <div class="embed-head">
      <div class="embed-head-left">
        <h1 id="map-title">Mt. Madarao &amp; Tangram Trail Map</h1>
      </div>
      <div class="embed-controls">
        <div class="segmented" id="map-view-presets" role="group" aria-label="Map area zoom">
          <button type="button" data-map-view="full" aria-pressed="true">Full Mountain</button>
          <button type="button" data-map-view="tangram" aria-pressed="false">Tangram</button>
          <button type="button" data-map-view="madarao" aria-pressed="false">Madarao</button>
          <button type="button" data-map-view="trees" aria-pressed="false">Tree Runs</button>
        </div>
        <div class="segmented" id="map-trail-filters" role="group" aria-label="Filter trails">
          <button type="button" data-map-filter="all" aria-pressed="true">All</button>
          <button type="button" data-map-filter="open" aria-pressed="false">Open</button>
          <button type="button" data-map-filter="tree" aria-pressed="false">Tree Runs</button>
          <button type="button" data-map-filter="groomed" aria-pressed="false">Groomed</button>
        </div>
      </div>
    </div>

    <div class="link-status-bar" id="link-status-bar"></div>
    <div class="custom-trail-stage" id="custom-trail-stage">
      <svg id="madarao-trail-svg" viewBox="0 0 1600 960" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mt. Madarao and Tangram Interactive Trail Map"></svg>
      <div class="map-inspector" id="map-inspector" role="dialog" aria-live="polite"></div>
      <div class="map-zoom-controls">
        <button type="button" class="map-zoom-btn" id="map-zoom-in" aria-label="Zoom in">+</button>
        <button type="button" class="map-zoom-btn" id="map-zoom-out" aria-label="Zoom out">&minus;</button>
        <button type="button" class="map-zoom-btn reset-btn" id="map-zoom-reset" aria-label="Reset view">FIT</button>
      </div>
    </div>
    <div class="map-legend-bar" id="map-legend-bar"></div>
  </section>

  <script>
    const TRAIL_MAP_DATA = ${serializeTrailMapBundle()};
    const GREEN_SEASON_DATA = ${serializeGreenSeasonBundle()};
    const params = new URLSearchParams(window.location.search);
    const seasonParam = (params.get("season") || "").toLowerCase();
    function isGreenSeason() {
      if (seasonParam === "green") return true;
      if (seasonParam === "winter") return false;
      const openLifts =
        (state.statuses?.tangram?.lifts?.openCount || 0) +
        (state.statuses?.madarao?.lifts?.openCount || 0);
      if (openLifts > 0) return false;
      const nowJst = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
      const md = (nowJst.getMonth() + 1) * 100 + nowJst.getDate();
      return md >= 411 && md <= 1124;
    }

    if (params.get("theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    if (params.get("bg") === "transparent") {
      document.documentElement.setAttribute("data-bg", "transparent");
    }

    const I18N = {
      en: {
        title: "Mt. Madarao & Tangram Trail Map",
        viewFull: "Full Mountain",
        viewTangram: "Tangram",
        viewMadarao: "Madarao",
        viewTrees: "Tree Runs",
        filterAll: "All",
        filterOpen: "Open",
        filterTree: "Tree Runs",
        filterGroomed: "Groomed",
        summitLinksTitle: "Summit Connections",
        linkToMadarao: "Tangram → Madarao (Lift #1)",
        linkToTangram: "Madarao → Tangram (Lift #15)",
        tapHint: "Tap any lift or trail for live status · Pinch to zoom",
        groom: { groomed: "Groomed", ungroomed: "Ungroomed", "tree-run": "Tree Run", park: "Park" },
        diffLabels: {
          beginner: "Beginner",
          intermediate: "Intermediate",
          advanced: "Advanced",
          tree: "Tree Run / Powder",
          park: "Terrain Park",
        },
        legendOpenLift: "Open Lift",
        legendClosedLift: "Closed Lift",
        legendBorder: "Resort Border",
        legendShiki: "Shiki Enclave",
      },
      ja: {
        title: "斑尾高原・タングラム ゲレンデマップ",
        viewFull: "全山",
        viewTangram: "タングラム",
        viewMadarao: "斑尾高原",
        viewTrees: "ツリーラン",
        filterAll: "すべて",
        filterOpen: "滑走可",
        filterTree: "ツリーラン",
        filterGroomed: "圧雪",
        summitLinksTitle: "連絡リフト状況",
        linkToMadarao: "タングラム → 斑尾（第1リフト）",
        linkToTangram: "斑尾 → タングラム（第15リフト）",
        tapHint: "リフト・コースをタップで詳細表示・ピンチで拡大",
        groom: { groomed: "圧雪", ungroomed: "非圧雪", "tree-run": "ツリーラン", park: "パーク" },
        diffLabels: {
          beginner: "初級",
          intermediate: "中級",
          advanced: "上級",
          tree: "ツリーラン・パウダー",
          park: "スノーパーク",
        },
        legendOpenLift: "運行リフト",
        legendClosedLift: "運休リフト",
        legendBorder: "ゲレンデ境界",
        legendShiki: "Shiki Enclave（四季）",
      },
    };

    const validViews = ["full", "tangram", "madarao", "trees"];
    const state = {
      lang: params.get("lang") === "ja" ? "ja" : "en",
      statuses: {},
      viewPreset: validViews.includes(params.get("view")) ? params.get("view") : "full",
      trailFilter: "all",
      viewBox: [0, 0, 1600, 960],
      committedViewBox: [0, 0, 1600, 960],
      selectedFeature: null,
    };

    const tr = () => I18N[state.lang] || I18N.en;
    const escapeHtml = (str) =>
      String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    const stageEl = document.getElementById("custom-trail-stage");
    const svgEl = document.getElementById("madarao-trail-svg");
    const inspectorEl = document.getElementById("map-inspector");
    const viewPresetsEl = document.getElementById("map-view-presets");
    const filterEl = document.getElementById("map-trail-filters");

    function notifyHeight() {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type: "mdk-trail-map-height", height: document.documentElement.scrollHeight },
          "*"
        );
      }
    }

    function applyStaticText() {
      const t = tr();
      const green = isGreenSeason();
      const isJa = state.lang === "ja";
      document.documentElement.lang = state.lang;
      document.getElementById("map-title").textContent = green
        ? isJa ? "斑尾山・タングラム・野尻湖 アウトドアマップ" : "Mt. Madarao, Tangram & Lake Nojiri Map"
        : t.title;
      viewPresetsEl.querySelector('[data-map-view="full"]').textContent = green ? (isJa ? "全体" : "Full Area") : t.viewFull;
      viewPresetsEl.querySelector('[data-map-view="tangram"]').textContent = green ? (isJa ? "タングラム" : "Tangram") : t.viewTangram;
      viewPresetsEl.querySelector('[data-map-view="madarao"]').textContent = green ? (isJa ? "野尻湖" : "Lake Nojiri") : t.viewMadarao;
      viewPresetsEl.querySelector('[data-map-view="trees"]').textContent = green ? (isJa ? "斑尾ハイク" : "Madarao Trails") : t.viewTrees;
      filterEl.querySelector('[data-map-filter="all"]').textContent = isJa ? "すべて" : "All";
      filterEl.querySelector('[data-map-filter="open"]').textContent = green ? (isJa ? "釣り" : "Fishing") : t.filterOpen;
      filterEl.querySelector('[data-map-filter="tree"]').textContent = green ? (isJa ? "ハイク" : "Hiking") : t.filterTree;
      filterEl.querySelector('[data-map-filter="groomed"]').textContent = green ? (isJa ? "自転車" : "Cycling") : t.filterGroomed;
    }

    function getMapGeometry() {
      const rect = stageEl.getBoundingClientRect();
      const sw = rect.width || 1600;
      const sh = rect.height || 960;
      const baseScale = Math.min(sw / 1600, sh / 960);
      const drawW = 1600 * baseScale;
      const drawH = 960 * baseScale;
      const offX = (sw - drawW) / 2;
      const offY = (sh - drawH) / 2;
      return { rect, baseScale, drawW, drawH, offX, offY };
    }

    let mapRafId = 0;
    let mapNextAnimate = false;
    let mapCommitTimer = null;

    function syncTouchAction() {
      stageEl.classList.toggle("is-zoomed", state.viewBox[2] < 1590);
    }

    function commitViewBox() {
      if (mapCommitTimer) {
        clearTimeout(mapCommitTimer);
        mapCommitTimer = null;
      }
      if (mapRafId) {
        cancelAnimationFrame(mapRafId);
        mapRafId = 0;
      }
      const [x, y, w, h] = state.viewBox;
      state.committedViewBox = [x, y, w, h];
      svgEl.style.transition = "none";
      svgEl.style.transform = "none";
      svgEl.setAttribute("viewBox", x.toFixed(1) + " " + y.toFixed(1) + " " + w.toFixed(1) + " " + h.toFixed(1));
      syncTouchAction();
    }

    function scheduleCommit(delayMs = 140) {
      if (mapCommitTimer) clearTimeout(mapCommitTimer);
      mapCommitTimer = setTimeout(commitViewBox, delayMs);
    }

    function flushMapTransform() {
      mapRafId = 0;
      const [x, y, w] = state.viewBox;
      const [cx, cy, cw] = state.committedViewBox;
      const { drawW, offX, offY } = getMapGeometry();
      const relZoom = cw / w;
      const tx = offX * (1 - relZoom) - (x - cx) * (drawW / w);
      const ty = offY * (1 - relZoom) - (y - cy) * (drawW / w);
      svgEl.style.transition = mapNextAnimate
        ? "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      svgEl.style.transform =
        "translate3d(" + tx.toFixed(2) + "px," + ty.toFixed(2) + "px,0) scale(" + relZoom.toFixed(4) + ")";
      syncTouchAction();
      mapNextAnimate = false;
    }

    function applyViewBox(animate = false, commitDelay = 0) {
      if (animate) mapNextAnimate = true;
      if (!mapRafId) {
        mapRafId = requestAnimationFrame(flushMapTransform);
      }
      if (commitDelay > 0) scheduleCommit(commitDelay);
    }

    function clampViewBox(x, y, w, h) {
      const cw = Math.max(520, Math.min(1600, w));
      const ch = cw * (960 / 1600);
      const cx = Math.max(0, Math.min(1600 - cw, x));
      const cy = Math.max(0, Math.min(960 - ch, y));
      return [cx, cy, cw, ch];
    }

    function setViewPreset(id) {
      let found;
      if (isGreenSeason()) {
        const gMap = { full: "full", tangram: "tangram", madarao: "lake", trees: "hiking" };
        found = GREEN_SEASON_DATA.presets.find((p) => p.id === (gMap[id] || "full")) || GREEN_SEASON_DATA.presets[0];
      } else {
        found = TRAIL_MAP_DATA.presets.find((p) => p.id === id) || TRAIL_MAP_DATA.presets[0];
      }
      state.viewPreset = id;
      state.viewBox = clampViewBox(found.viewBox[0], found.viewBox[1], found.viewBox[2], found.viewBox[3]);
      viewPresetsEl.querySelectorAll("[data-map-view]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-map-view") === id));
      });
      applyViewBox(true, 220);
    }

    function zoomMap(factor, clientX = null, clientY = null, animate = false) {
      const [x, y, w, h] = state.viewBox;
      const cf = Math.max(0.75, Math.min(1.33, factor));
      const nw = Math.max(520, Math.min(1600, w * cf));
      const nh = nw * (960 / 1600);
      let fx = 0.5, fy = 0.5;
      if (clientX !== null && clientY !== null) {
        const { rect, drawW, drawH, offX, offY } = getMapGeometry();
        if (drawW > 0 && drawH > 0) {
          fx = Math.max(0, Math.min(1, (clientX - rect.left - offX) / drawW));
          fy = Math.max(0, Math.min(1, (clientY - rect.top - offY) / drawH));
        }
      }
      state.viewBox = clampViewBox(x + (w - nw) * fx, y + (h - nh) * fy, nw, nh);
      applyViewBox(animate, animate ? 220 : 140);
    }

    function setFilter(f) {
      state.trailFilter = f;
      filterEl.querySelectorAll("[data-map-filter]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-map-filter") === f));
      });
      renderMap();
    }

    viewPresetsEl.querySelectorAll("[data-map-view]").forEach((btn) =>
      btn.addEventListener("click", () => setViewPreset(btn.getAttribute("data-map-view")))
    );
    filterEl.querySelectorAll("[data-map-filter]").forEach((btn) =>
      btn.addEventListener("click", () => setFilter(btn.getAttribute("data-map-filter")))
    );
    document.getElementById("map-zoom-in").addEventListener("click", () => zoomMap(0.82, null, null, true));
    document.getElementById("map-zoom-out").addEventListener("click", () => zoomMap(1.22, null, null, true));
    document.getElementById("map-zoom-reset").addEventListener("click", () => setViewPreset("full"));

    // Multi-touch pinch-to-zoom + 1/2-finger scroll/pan
    const activePointers = new Map();
    let singleDrag = null;
    let pinchState = null;

    function svgScalePerPixel() {
      const { drawW } = getMapGeometry();
      if (!drawW) return 1;
      return state.viewBox[2] / drawW;
    }

    function markJustDragged() {
      stageEl.dataset.justDragged = "1";
      setTimeout(() => { delete stageEl.dataset.justDragged; }, 90);
    }

    stageEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".map-zoom-controls") || e.target.closest(".map-inspector")) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 1) {
        pinchState = null;
        singleDrag = state.viewBox[2] < 1590
          ? { id: e.pointerId, startX: e.clientX, startY: e.clientY, origBox: [...state.viewBox], moved: false }
          : null;
      } else if (activePointers.size === 2) {
        singleDrag = null;
        const pts = [...activePointers.values()];
        pinchState = {
          dist: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1,
          midX: (pts[0].x + pts[1].x) / 2,
          midY: (pts[0].y + pts[1].y) / 2,
          moved: false,
        };
      }
    });

    stageEl.addEventListener("pointermove", (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 2 && pinchState) {
        const pts = [...activePointers.values()];
        const newDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const newMidX = (pts[0].x + pts[1].x) / 2;
        const newMidY = (pts[0].y + pts[1].y) / 2;
        const dMidX = newMidX - pinchState.midX;
        const dMidY = newMidY - pinchState.midY;
        const distRatio = pinchState.dist / newDist;
        if (Math.abs(dMidX) > 0.5 || Math.abs(dMidY) > 0.5) {
          const scale = svgScalePerPixel();
          const [ox, oy, ow, oh] = state.viewBox;
          state.viewBox = clampViewBox(ox - dMidX * scale, oy - dMidY * scale, ow, oh);
          applyViewBox();
          pinchState.moved = true;
        }
        if (Math.abs(distRatio - 1) > 0.004) {
          zoomMap(distRatio, newMidX, newMidY);
          pinchState.moved = true;
        }
        pinchState.dist = newDist;
        pinchState.midX = newMidX;
        pinchState.midY = newMidY;
        return;
      }
      if (singleDrag && e.pointerId === singleDrag.id) {
        const dxPx = e.clientX - singleDrag.startX;
        const dyPx = e.clientY - singleDrag.startY;
        if (!singleDrag.moved && Math.hypot(dxPx, dyPx) < 7) return;
        singleDrag.moved = true;
        stageEl.classList.add("dragging");
        const { drawW } = getMapGeometry();
        if (!drawW) return;
        const [ox, oy, ow, oh] = singleDrag.origBox;
        const scale = ow / drawW;
        state.viewBox = clampViewBox(ox - dxPx * scale, oy - dyPx * scale, ow, oh);
        applyViewBox(false);
      }
    });

    function endPointer(e) {
      activePointers.delete(e.pointerId);
      if (singleDrag && e.pointerId === singleDrag.id) {
        if (singleDrag.moved) {
          markJustDragged();
          commitViewBox();
        }
        singleDrag = null;
        stageEl.classList.remove("dragging");
      }
      if (activePointers.size < 2 && pinchState) {
        if (pinchState.moved) {
          markJustDragged();
          commitViewBox();
        }
        pinchState = null;
      }
    }
    stageEl.addEventListener("pointerup", endPointer);
    stageEl.addEventListener("pointercancel", endPointer);

    stageEl.addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const factor = Math.exp(Math.max(-45, Math.min(45, e.deltaY)) * 0.0055);
        zoomMap(factor, e.clientX, e.clientY);
        return;
      }
      const [ox, oy, ow, oh] = state.viewBox;
      if (ow < 1590) {
        e.preventDefault();
        const scale = svgScalePerPixel();
        state.viewBox = clampViewBox(ox + e.deltaX * scale, oy + e.deltaY * scale, ow, oh);
        applyViewBox(false, 140);
      }
    }, { passive: false });

    function resolveLiveLift(liftDef) {
      const ops = state.statuses[liftDef.resort];
      if (!ops?.lifts?.items) return null;
      return ops.lifts.items.find((l) => l.japaneseName.includes(liftDef.statusMatchJa)) || null;
    }

    function resolveLiveTrail(trailDef) {
      if (!trailDef.statusMatchJa) return null;
      const ops = state.statuses[trailDef.resort];
      if (!ops?.trails?.items) return null;
      const matches = ops.trails.items.filter((it) => it.japaneseName.includes(trailDef.statusMatchJa));
      if (!matches.length) return null;
      return matches.find((m) => m.status === "open") || matches.find((m) => m.status === "partial") || matches[0];
    }

    function statusColor(status) {
      if (status === "open") return "#16a34a";
      if (status === "partial" || status === "standby") return "#d97706";
      if (status === "closed") return "#64748b";
      return "#c89d4c";
    }

    function trailStrokeColor(diff) {
      if (diff === "beginner") return "#1f9d55";
      if (diff === "intermediate") return "#d93829";
      if (diff === "advanced") return "#18222f";
      if (diff === "park") return "#2563eb";
      return "#1e6e44";
    }

    function renderInspector() {
      const feat = state.selectedFeature;
      if (!feat) {
        inspectorEl.classList.remove("visible");
        return;
      }
      const t = tr();
      const isJa = state.lang === "ja";

      const showSimpleCard = (title, sub, note) => {
        inspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(title) + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(sub) + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-note">' + escapeHtml(note) + "</div>";
        inspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedFeature = null;
          renderMap();
        });
      };

      if (feat.kind === "boat") {
        return showSimpleCard(
          isJa ? "野尻湖・わかさぎ釣り船" : "Lake Nojiri · Winter Fishing",
          isJa ? "Shiki Enclave から車で約15分" : "Scenic alpine lake · ~15 min drive from Shiki Enclave",
          isJa
            ? "冬の野尻湖は暖かいドーム船でのわかさぎ釣りと、野尻湖テラスからの絶景が名物です。"
            : "Famous in winter for heated wakasagi (smelt) fishing dome boats and panoramic views from Nojiriko Terrace."
        );
      }
      if (feat.kind === "plane") {
        return showSimpleCard(
          isJa ? "ジャパウ便・長野上空" : "Inbound for Japow",
          isJa ? "東京から北陸新幹線で飯山駅まで約1時間45分" : "Tokyo → Iiyama Shinkansen (~1h 45m) → 22 min to Shiki Enclave",
          isJa
            ? "飯山駅から付属の4WD車で22分。Shiki Enclave へようこそ！"
            : "Your winter-ready 4WD waits at JR Iiyama Station—just a 22-minute scenic climb up to Shiki Enclave."
        );
      }
      if (feat.kind === "hiker") {
        return showSimpleCard(
          isJa ? "北信五岳・妙高バックカントリー" : "Hokushin Alps Backcountry Hiker",
          isJa ? "妙高山・黒姫山など北信の山並み" : "Distant Northern Nagano peaks beyond Mt. Madarao",
          isJa
            ? "斑尾山の向こうに広がる妙高・黒姫の峰々。快晴の日は山頂や野尻湖テラスから絶景が望めます。"
            : "Across the valley rise Mt. Myoko and Mt. Kurohime—famous backcountry peaks visible on bluebird mornings from Mt. Madarao's ridge."
        );
      }
      if (feat.kind === "skier") {
        return showSimpleCard(
          isJa ? "マダパウ・ツリーラン" : "Madapow Tree-Run Rider",
          isJa ? "斑尾名物・11以上の公認ツリーランコース" : "Crystal Bowl · Madarao's famous gladed powder",
          isJa
            ? "ブナ林のボウル地形に極上のパウダースノーが溜まる斑尾高原。ヘルメット着用がおすすめです。"
            : "Madarao's beech-tree bowls trap deep Sea-of-Japan lake-effect powder—one of the highest counts of official tree runs in Japan."
        );
      }
      if (feat.kind === "kamoshika") {
        return showSimpleCard(
          isJa ? "ニホンカモシカ" : "Japanese Serow (Kamoshika)",
          isJa ? "国の特別天然記念物・斑尾の森の住人" : "Nagano's Special Natural Monument",
          isJa
            ? "穏やかな森のヤギの仲間。斑尾の「カモシカコース」の名前の由来でもあり、静かな林間で出会えることがあります。"
            : "Gentle, shaggy mountain goat-antelope native to Nagano's snowy beech forests—namesake of Madarao's Kamoshika Course."
        );
      }
      if (feat.kind === "fox") {
        return showSimpleCard(
          isJa ? "ホンドギツネ" : "Japanese Red Fox (Kitsune)",
          isJa ? "夕暮れのゲレンデ脇に足跡を残す森の旅人" : "Quiet dusk visitor around Madarao & Tangram",
          isJa
            ? "冬はふさふさの冬毛に包まれ、朝一番の圧雪バーンや林の縁にまっすぐな足跡を残していきます。"
            : "Wrapped in a thick winter coat, Nagano foxes leave neat tracks along the forest edge and quiet chalet lanes at dusk."
        );
      }
      if (feat.kind === "balloon") {
        return showSimpleCard(
          isJa ? "北信州の朝・熱気球" : "Morning Hot Air Balloon",
          isJa ? "澄んだ高原の空と北信五岳の絶景" : "Calm Nagano highland skies above Lake Nojiri",
          isJa ? "夏〜秋の高原は朝霧が晴れる瞬間が一番の絶景。早朝の野尻湖や斑尾山山頂から妙高連山がくっきり望めます。" : "Clear summer and autumn mornings bring glass-calm skies over Mt. Madarao and Lake Nojiri."
        );
      }
      if (feat.kind === "sup") {
        return showSimpleCard(
          isJa ? "野尻湖 SUP・カヤック" : "Lake Nojiri SUP Paddler",
          isJa ? "Shiki Enclave から車で約10分" : "Calm turquoise alpine water · 10 min drive",
          isJa ? "風穏やかな午前中は湖面が鏡のように静か。SUPボードやカヤックのレンタルが湖畔各所で楽しめます。" : "Early mornings are mirror-calm on Lake Nojiri—rent a SUP or kayak right at the marina."
        );
      }
      if (feat.kind === "ducks") {
        return showSimpleCard(
          isJa ? "野尻湖のカモ親子" : "Lake Nojiri Ducks",
          isJa ? "静かな入り江の住人たち" : "Peaceful paddlers in the quiet cove",
          isJa ? "透明度抜群の野尻湖の入り江では、カモやカワセミなどの水鳥を間近に観察できます。" : "Spot ducks, herons, and kingfishers along the shaded coves while kayaking or cycling the lake loop."
        );
      }
      if (feat.kind === "monkey") {
        return showSimpleCard(
          isJa ? "ニホンザル" : "Japanese Macaque (Snow Monkey)",
          isJa ? "地獄谷野猿公苑まで車で約50分（通年開園）" : "Jigokudani Monkey Park · 50 min drive (open year-round)",
          isJa ? "春〜夏はかわいい赤ちゃんザルが見られるベストシーズン！" : "Nagano's wild macaques are playful all spring and summer when baby monkeys arrive."
        );
      }
      if (feat.kind === "cyclist") {
        return showSimpleCard(
          isJa ? "高原サイクリング" : "Highland Road & E-Bike Cyclist",
          isJa ? "県道504号 · Shiki Enclave 目の前から出発" : "Route 504 · Rides start right outside Shiki Enclave",
          isJa ? "野尻湖1周16kmや斑尾峠ヒルクライムなど、涼しい木陰を走る爽快ルートがすぐ目の前に広がります。" : "Roll straight out of Shiki Enclave down to the 16 km Lake Nojiri loop or climb Madarao Pass."
        );
      }
      if (feat.kind === "hare") {
        return showSimpleCard(
          isJa ? "ニホンノウサギ" : "Japanese Snow Hare (Nousagi)",
          isJa ? "冬は真っ白に変わる雪うさぎ・ラビットコース近く" : "Turns pure snow-white in winter · near Rabbit Course",
          isJa
            ? "積雪期は耳先だけ黒く体は真っ白に換毛。斑尾の「ラビットコース」周辺の新雪で足跡を探してみてください。"
            : "Camouflaged pure snow-white with black-tipped ears all winter—spot their tracks in the powder around Rabbit Course."
        );
      }
      if (feat.kind === "kuma") {
        return showSimpleCard(
          isJa ? "メゾン・ド・クマのくま" : "Kuma of Maison de Kuma",
          isJa ? "Shiki Enclave を見守る森のシンボル" : "Friendly mountain bear watching over Shiki Enclave",
          isJa
            ? "冬のあいだクマは冬眠中ですが、メゾン・ド・クマでは暖かい暖炉と檜風呂でお待ちしています。"
            : "Real Nagano bears are fast asleep in winter—meanwhile, Maison de Kuma's fireplace and hinoki bath are waiting just down the slope."
        );
      }
      if (feat.kind === "shiki") {
        return showSimpleCard(
          isJa ? "Shiki Enclave（四季 タングラム斑尾）" : "Shiki Enclave",
          isJa ? "四季 Shiki 4・メゾン・ド・クマ · リフトまで徒歩約6分" : "Home of Shiki 4 · Maison de Kuma · ~6 min walk to Tangram lifts",
          isJa
            ? "ホテルタングラム下・県道504号線沿いの4棟のプライベートレジデンス。タングラム第3・第5クワッドや第1リフト（斑尾連絡）へ好アクセス。"
            : "Four-home alpine enclave just off Route 504 below Hotel Tangram — quick access to Tangram Quads #3 & #5 and Lift #1 (Madarao summit link)."
        );
      }

      if (feat.kind === "green-route") {
        const rt = feat.item;
        return showSimpleCard(
          isJa ? rt.nameJa : rt.nameEn,
          (isJa ? rt.subtitleJa : rt.subtitleEn) + " · " + rt.distanceLabel + " · " + (isJa ? rt.durationJa : rt.durationEn),
          isJa ? rt.noteJa : rt.noteEn
        );
      }
      if (feat.kind === "green-pin") {
        const pin = feat.item;
        return showSimpleCard(
          isJa ? pin.nameJa : pin.nameEn,
          (isJa ? pin.travelJa : pin.travelEn) + " · " + (isJa ? pin.seasonJa : pin.seasonEn),
          isJa ? pin.noteJa : pin.noteEn
        );
      }

      if (feat.kind === "lift") {
        const lift = feat.item;
        const live = resolveLiveLift(lift);
        const status = live?.status || "unknown";
        const statusText = live ? (isJa ? live.statusLabelJa || live.statusLabel : live.statusLabel) : (isJa ? "情報取得中" : "Live status unavailable");
        const note = live ? (isJa ? live.noteJa || live.note : live.noteEn || live.note) : "";
        const linkNote = isJa ? lift.linkNoteJa : lift.linkNoteEn;
        const resortLabel = lift.resort === "tangram" ? (isJa ? "タングラム" : "Tangram Ski Circus") : (isJa ? "斑尾高原" : "Madarao Kogen");

        inspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? lift.nameJa : lift.nameEn) + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? lift.nameEn : lift.nameJa) + " &middot; " + escapeHtml(resortLabel) + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-meta">' +
          '<span class="status-pill ' + status + '">' + escapeHtml(statusText) + "</span>" +
          (note ? '<span class="groom-tag">' + escapeHtml(note) + "</span>" : "") +
          "</div>" +
          (linkNote ? '<div class="map-inspector-note">' + escapeHtml(linkNote) + "</div>" : "");
      } else if (feat.kind === "trail") {
        const trail = feat.item;
        const live = resolveLiveTrail(trail);
        const status = live?.status || "unknown";
        const statusText = live ? (isJa ? live.statusLabelJa || live.statusLabel : live.statusLabel) : null;
        const gKey = live?.grooming || (trail.difficulty === "tree" ? "tree-run" : trail.ungroomed ? "ungroomed" : "groomed");
        const gLabel = t.groom[gKey] || "";
        const diffLabel = t.diffLabels[trail.difficulty] || trail.difficulty;
        const resortLabel = trail.resort === "tangram" ? (isJa ? "タングラム" : "Tangram Ski Circus") : (isJa ? "斑尾高原" : "Madarao Kogen");
        const specs = [];
        if (trail.lengthM) specs.push(trail.lengthM.toLocaleString() + " m");
        if (trail.avgPitchDeg && trail.maxPitchDeg) {
          specs.push((isJa ? "平均 " : "avg ") + trail.avgPitchDeg + "° / " + (isJa ? "最大 " : "max ") + trail.maxPitchDeg + "°");
        }
        inspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? trail.nameJa : trail.nameEn) + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? trail.nameEn : trail.nameJa) + " &middot; " + escapeHtml(resortLabel) + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-meta">' +
          '<span class="groom-tag" style="border-left:3px solid ' + trailStrokeColor(trail.difficulty) + ';">' + escapeHtml(diffLabel) + "</span>" +
          (statusText ? '<span class="status-pill ' + status + '">' + escapeHtml(statusText) + "</span>" : "") +
          (gLabel ? '<span class="groom-tag">' + escapeHtml(gLabel) + "</span>" : "") +
          "</div>" +
          (specs.length ? '<div class="map-inspector-note num">' + escapeHtml(specs.join(" · ")) + "</div>" : "");
      }

      inspectorEl.classList.add("visible");
      const closeBtn = document.getElementById("close-map-inspector");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          state.selectedFeature = null;
          renderMap();
        });
      }
    }

    // Precompute deterministic jittered-hex evergreen trees once for fast re-renders
    const PRECOMPUTED_FOREST = (() => {
      function makePrng(seed) {
        let a = seed >>> 0;
        return () => {
          a |= 0;
          a = (a + 0x6d2b79f5) | 0;
          let t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }
      function pointInPoly(px, py, poly) {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const xi = poly[i][0], yi = poly[i][1];
          const xj = poly[j][0], yj = poly[j][1];
          const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
          if (intersect) inside = !inside;
        }
        return inside;
      }
      const rand = makePrng(20261225);
      const trees = [];
      function fillPoly(poly, minS, maxS, dx, dy) {
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const [px, py] of poly) {
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        }
        let row = 0;
        for (let gy = minY + dy * 0.4; gy <= maxY - dy * 0.3; gy += dy, row++) {
          const xOffset = (row % 2) * (dx * 0.5);
          for (let gx = minX + xOffset; gx <= maxX; gx += dx) {
            const tx = gx + (rand() - 0.5) * dx * 0.42;
            const ty = gy + (rand() - 0.5) * dy * 0.42;
            if (tx < 10 || tx > 1590 || ty < 185 || ty > 854) continue;
            if (!pointInPoly(tx, ty, poly) || !pointInPoly(tx, ty - 7, poly)) continue;
            trees.push({
              tx,
              ty,
              scale: minS + rand() * (maxS - minS),
              widthStretch: 0.9 + rand() * 0.2,
              toneIdx: Math.floor(rand() * 4),
            });
          }
        }
      }
      (TRAIL_MAP_DATA.forestPolygons || []).forEach((z) =>
        fillPoly(z.polygon, z.scale[0], z.scale[1], z.spacing[0], z.spacing[1])
      );
      (TRAIL_MAP_DATA.treeBowls || []).forEach((b) =>
        fillPoly(b.polygon, b.scale[0], b.scale[1], 18, 16)
      );
      trees.sort((a, b) => a.ty - b.ty);

      const palette = [
        ["#1d4e3a", "#143a2a", "#eaf4fc"],
        ["#255c44", "#194533", "#e4f1fb"],
        ["#2d684d", "#1e4f3a", "#eef7fe"],
        ["#194231", "#113023", "#dcebf8"],
      ];

      const canopySvg = (TRAIL_MAP_DATA.forestPolygons || [])
        .map((z) => '<path d="' + z.canopyPath + '" fill="url(#forestCanopy)"/>')
        .join("");

      const DARK_PTS = [[0,-13],[-5.5,-3],[-3,-3.5],[-7.5,5],[-4,4.5],[-8.5,12],[8.5,12],[4,4.5],[7.5,5],[3,-3.5],[5.5,-3]];
      const MID_PTS  = [[0,-13],[-4.5,-3.5],[-2,-3.8],[-5.8,4.2],[-1,3.5],[2,11.5],[6.5,11.5],[3.2,4.5],[6.2,4.8],[2.2,-3.5],[4.5,-3.2]];
      const SNOW1_PTS = [[0,-13],[-3.5,-6.2],[1.6,-7.2]];
      const SNOW2_PTS = [[-1,-5.2],[-4.6,0.5],[1.4,-0.8]];

      function bakePoly(pts, tx, ty, sx, sy) {
        let s = "M" + (tx + pts[0][0] * sx).toFixed(1) + "," + (ty + pts[0][1] * sy).toFixed(1);
        for (let i = 1; i < pts.length; i++) {
          s += "L" + (tx + pts[i][0] * sx).toFixed(1) + "," + (ty + pts[i][1] * sy).toFixed(1);
        }
        return s + "Z";
      }

      const darkB = ["", "", "", ""];
      const midB = ["", "", "", ""];
      const snowB = ["", "", "", ""];
      for (const { tx, ty, scale, widthStretch, toneIdx } of trees) {
        const sx = scale * widthStretch;
        const sy = scale;
        darkB[toneIdx] += bakePoly(DARK_PTS, tx, ty, sx, sy);
        midB[toneIdx] += bakePoly(MID_PTS, tx, ty, sx, sy);
        snowB[toneIdx] += bakePoly(SNOW1_PTS, tx, ty, sx, sy) + bakePoly(SNOW2_PTS, tx, ty, sx, sy);
      }

      const greenPalette = [
        ["#2f7a46", "#1d5730"],
        ["#3e8e4f", "#276438"],
        ["#4c9c53", "#2f7039"],
        ["#28683b", "#184727"],
      ];

      let treesSvg = "";
      let greenTreesSvg = "";
      for (let i = 0; i < 4; i++) {
        const [midC, darkC, snowC] = palette[i];
        const [gMid, gDark] = greenPalette[i];
        if (darkB[i]) {
          treesSvg += '<path d="' + darkB[i] + '" fill="' + darkC + '"/>';
          greenTreesSvg += '<path d="' + darkB[i] + '" fill="' + gDark + '"/>';
        }
        if (midB[i]) {
          treesSvg += '<path d="' + midB[i] + '" fill="' + midC + '" opacity="0.88"/>';
          greenTreesSvg += '<path d="' + midB[i] + '" fill="' + gMid + '" opacity="0.9"/>';
        }
        if (snowB[i]) treesSvg += '<path d="' + snowB[i] + '" fill="' + snowC + '" opacity="0.72"/>';
      }

      return {
        winter: canopySvg + '<g opacity="0.96">' + treesSvg + "</g>",
        green: canopySvg + '<g opacity="0.94">' + greenTreesSvg + "</g>",
      };
    })();

    function renderGreenEmbedMap() {
      const isJa = state.lang === "ja";
      const filter = state.trailFilter;
      const catFilter = filter === "open" ? "fishing" : filter === "tree" ? "hiking" : filter === "groomed" ? "cycling" : "all";

      const linkBar = document.getElementById("link-status-bar");
      linkBar.innerHTML =
        '<div class="link-status-group">' +
        '<span style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--gold-deep);">' +
        escapeHtml(isJa ? "グリーンシーズン" : "Green Season") +
        "</span>" +
        '<button type="button" class="link-badge open" data-green-jump="pin-nojiri-fishing"><span class="link-dot"></span><span>' + escapeHtml(isJa ? "野尻湖バス釣り" : "Lake Nojiri Fishing") + "</span></button>" +
        '<button type="button" class="link-badge open" data-green-jump="g-hike-summit"><span class="link-dot"></span><span>' + escapeHtml(isJa ? "斑尾山ハイク" : "Mt. Madarao Hike") + "</span></button>" +
        '<button type="button" class="link-badge open" data-green-jump="g-cycle-lake"><span class="link-dot"></span><span>' + escapeHtml(isJa ? "野尻湖16km自転車" : "Lake Nojiri Cycling") + "</span></button>" +
        "</div>";
      linkBar.querySelectorAll("[data-green-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-green-jump");
          const pin = GREEN_SEASON_DATA.pins.find((p) => p.id === id);
          const rt = GREEN_SEASON_DATA.routes.find((r) => r.id === id);
          if (pin) state.selectedFeature = { kind: "green-pin", item: pin };
          else if (rt) state.selectedFeature = { kind: "green-route", item: rt };
          renderMap();
        });
      });

      const routeColor = (cat) => cat === "hiking" ? "#f59e0b" : cat === "cycling" ? "#38bdf8" : "#c084fc";
      const pinColor = (cat) => cat === "fishing" ? "#0284c7" : cat === "hiking" ? "#d97706" : cat === "cycling" ? "#16a34a" : cat === "onsen" ? "#e11d48" : "#7c3aed";
      const pinGlyph = (cat) => cat === "fishing" ? "F" : cat === "hiking" ? "H" : cat === "cycling" ? "C" : cat === "onsen" ? "♨" : "★";

      const routeLabels = [];
      const routeEls = GREEN_SEASON_DATA.routes
        .map((rt) => {
          const visible = catFilter === "all" || rt.category === catFilter || (catFilter === "hiking" && rt.category === "lift");
          const isSel = state.selectedFeature?.kind === "green-route" && state.selectedFeature?.item?.id === rt.id;
          routeLabels.push(
            '<text x="' + rt.labelX + '" y="' + rt.labelY + '" text-anchor="middle" data-green-route="' + rt.id + '" class="map-trail-label ' + (visible ? "" : "dimmed") + (isSel ? " selected" : "") + '">' +
            escapeHtml(isJa ? rt.nameJa : rt.nameEn) + "</text>"
          );
          return '<g class="map-interactive ' + (visible ? "" : "dimmed") + '" data-green-route="' + rt.id + '">' +
            (isSel ? '<path d="' + rt.path + '" fill="none" stroke="#fef08a" stroke-width="12" stroke-linecap="round" opacity="0.9"/>' : "") +
            '<path d="' + rt.path + '" fill="none" stroke="rgba(16,32,24,0.8)" stroke-width="6.6" stroke-linecap="round"/>' +
            '<path d="' + rt.path + '" fill="none" stroke="' + routeColor(rt.category) + '" stroke-width="3.6" stroke-linecap="round"' + (rt.category === "hiking" ? ' stroke-dasharray="7 5"' : rt.category === "lift" ? ' stroke-dasharray="10 4"' : "") + "/>" +
            '<path d="' + rt.path + '" fill="none" stroke="rgba(255,255,255,0.001)" stroke-width="26" stroke-linecap="round" pointer-events="stroke"/></g>';
        })
        .join("");

      const pinEls = GREEN_SEASON_DATA.pins
        .map((pin) => {
          const visible = catFilter === "all" || pin.category === catFilter;
          const isSel = state.selectedFeature?.kind === "green-pin" && state.selectedFeature?.item?.id === pin.id;
          return '<g class="map-interactive ' + (visible ? "" : "dimmed") + '" data-green-pin="' + pin.id + '" transform="translate(' + pin.x + "," + pin.y + ')" pointer-events="all">' +
            (isSel ? '<circle r="19" fill="rgba(254,240,138,0.45)" stroke="#fef08a" stroke-width="2.6"/>' : "") +
            '<circle r="12" fill="' + pinColor(pin.category) + '" stroke="#ffffff" stroke-width="2.2"/>' +
            '<text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff" font-family="var(--font-sans)">' + pinGlyph(pin.category) + "</text>" +
            '<text y="24" text-anchor="middle" class="map-trail-label ' + (isSel ? "selected" : "") + '">' + escapeHtml(isJa ? pin.nameJa : pin.nameEn) + "</text></g>";
        })
        .join("");

      svgEl.innerHTML =
        "<defs>" +
          '<linearGradient id="greenSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d65a8"/><stop offset="55%" stop-color="#4e9ad8"/><stop offset="100%" stop-color="#bde3f8"/></linearGradient>' +
          '<linearGradient id="greenSlope" x1="0.1" y1="0" x2="0.85" y2="1"><stop offset="0%" stop-color="#76ab63"/><stop offset="55%" stop-color="#4f8a4b"/><stop offset="100%" stop-color="#3a6e3e"/></linearGradient>' +
          '<linearGradient id="greenShadow" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2c5834"/><stop offset="100%" stop-color="#1d4026"/></linearGradient>' +
          '<linearGradient id="greenLake" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d6e9e"/><stop offset="100%" stop-color="#27a2c9"/></linearGradient>' +
          '<linearGradient id="greenValley" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8bb974"/><stop offset="100%" stop-color="#69985a"/></linearGradient>' +
          '<linearGradient id="forestCanopy" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#2b6b3a" stop-opacity="0.32"/><stop offset="100%" stop-color="#174424" stop-opacity="0.48"/></linearGradient>' +
          '<clipPath id="mountainClip"><path d="M 0,534 C 120,449 275,359 435,276 C 535,222 615,168 670,152 C 728,166 818,224 935,272 C 986,286 1032,280 1082,300 C 1220,352 1395,422 1600,539 L 1600,860 L 0,860 Z"/></clipPath>' +
        "</defs>" +
        '<rect x="0" y="0" width="1600" height="620" fill="url(#greenSky)"/>' +
        '<path d="M 0,255 L 110,198 L 220,235 L 350,176 L 470,218 L 590,172 L 730,215 L 880,168 L 1040,212 L 1190,162 L 1360,206 L 1490,174 L 1600,205 L 1600,620 L 0,620 Z" fill="#4f827c" opacity="0.52"/>' +
        '<g transform="translate(528, 118)" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round"><path d="M -32,10 Q -26,4 -20,8 Q -14,4 -8,10"/><path d="M -4,0 Q 1,-6 6,-1 Q 11,-6 16,0"/><path d="M 22,7 Q 27,2 32,6 Q 37,2 42,7"/><path d="M -14,-12 Q -9,-16 -4,-13 Q 1,-16 6,-12" opacity="0.78"/><path d="M 38,-6 Q 42,-10 46,-7 Q 50,-10 54,-6" opacity="0.7"/></g>' +
        '<g class="map-interactive" data-map-balloon="1" transform="translate(128, 122)" pointer-events="all"><circle r="32" fill="rgba(255,255,255,0.001)"/><path d="M 0,-26 C 14,-26 22,-15 20,-2 C 18,9 9,15 6,21 L -6,21 C -9,15 -18,9 -20,-2 C -22,-15 -14,-26 0,-26 Z" fill="#d9483b" stroke="#18222f" stroke-width="1.2"/><path d="M 0,-26 C 8,-26 12,-14 10,-2 C 9,9 4,15 3,21 L -3,21 C -4,15 -9,9 -10,-2 C -12,-14 -8,-26 0,-26 Z" fill="#f5c518"/><path d="M 0,-26 C 3.5,-26 5,-14 4,-2 C 3.5,9 2,15 1.5,21 L -1.5,21 C -2,15 -3.5,9 -4,-2 C -5,-14 -3.5,-26 0,-26 Z" fill="#fff7ed"/><line x1="-4.5" y1="21" x2="-3.5" y2="27" stroke="#f6f1e7" stroke-width="1"/><line x1="4.5" y1="21" x2="3.5" y2="27" stroke="#f6f1e7" stroke-width="1"/><rect x="-5" y="27" width="10" height="7" rx="1.5" fill="#9a6b3e" stroke="#18222f" stroke-width="1"/></g>' +
        '<g class="map-interactive" data-map-plane="1" transform="translate(1432, 78)" pointer-events="all"><circle r="24" fill="rgba(255,255,255,0.001)"/><path d="M -86,25 Q -46,13 -12,3" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round"/><g transform="rotate(-16)"><path d="M -11,0 L 12,0 C 15,0 16,-1.6 12,-2.2 L -10,-2.2 Z" fill="#ffffff"/><path d="M -2,-1.5 L -6,-9 L -2.5,-9 L 3.5,-1.5 Z" fill="#e0f2fe"/><path d="M -1,-0.5 L -5,7.5 L -1.5,7.5 L 4,-0.5 Z" fill="#ffffff"/><path d="M -10,-1.5 L -13,-6.5 L -10.5,-6.5 L -7.5,-1.5 Z" fill="#fbbf24"/></g></g>' +
        '<path d="M 1110,272 C 1220,244 1390,232 1600,258 L 1600,445 C 1475,405 1315,356 1110,272 Z" fill="url(#greenLake)"/>' +
        '<text x="1430" y="290" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="0.12em" fill="rgba(240,252,255,0.92)" font-family="var(--font-sans)">' + escapeHtml(isJa ? "野尻湖" : "LAKE NOJIRI") + "</text>" +
        '<g class="map-interactive" data-map-sup="1" transform="translate(1258, 294)" pointer-events="all"><circle r="20" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="7" rx="18" ry="2.6" fill="none" stroke="rgba(225,250,255,0.65)" stroke-width="1.1"/><ellipse cx="0" cy="4" rx="14" ry="2.8" fill="#fbbf24" stroke="#18222f" stroke-width="0.8"/><line x1="-1" y1="3" x2="-1" y2="-6" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/><circle cx="-1" cy="-9.5" r="2.6" fill="#f3d6b8"/><line x1="-3" y1="-5" x2="7" y2="8" stroke="#f8fafc" stroke-width="1.3" stroke-linecap="round"/></g>' +
        '<g class="map-interactive" data-map-boat="1" transform="translate(1378, 326)" pointer-events="all"><circle r="22" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="8" rx="20" ry="3" fill="none" stroke="rgba(225,250,255,0.58)" stroke-width="1.1"/><path d="M -4,1 C -4,-4 -1,-7 1.5,-7 C 4,-7 5.5,-4 5.5,1 Z" fill="#2563eb"/><circle cx="0.8" cy="-10" r="3" fill="#f3d6b8"/><path d="M -4.5,-11.5 L 6,-11.5 L 3.5,-14.5 L -2,-14.5 Z" fill="#e4ca93" stroke="#18222f" stroke-width="0.6"/><path d="M 4,-4 Q 15,-15 26,-10" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"/><path d="M -16,0 L 16,0 L 11.5,7 L -11.5,7 Z" fill="#9a6b3e" stroke="#f8fafc" stroke-width="0.9"/></g>' +
        '<g class="map-interactive" data-map-boat="1" transform="translate(1420, 338)" pointer-events="all"><ellipse cx="0" cy="7" rx="9" ry="2.2" fill="none" stroke="rgba(225,250,255,0.8)" stroke-width="1.1"/><g transform="translate(0, -3) rotate(-28)"><path d="M -7,0 Q 0,-4.6 7.5,-0.5 Q 0,3.8 -7,0 Z" fill="#86efac" stroke="#14532d" stroke-width="0.8"/><polygon points="-6.5,0 -10.5,-3 -10.5,3" fill="#4ade80" stroke="#14532d" stroke-width="0.7"/></g></g>' +
        '<g class="map-interactive" data-map-ducks="1" transform="translate(1542, 316)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><ellipse cx="-4" cy="1.5" rx="5.5" ry="3.2" fill="#f8fafc" stroke="#18222f" stroke-width="0.7"/><circle cx="1.5" cy="-1.8" r="2.4" fill="#15803d" stroke="#18222f" stroke-width="0.7"/><polygon points="3.5,-2 6.5,-1.2 3.5,-0.4" fill="#f59e0b"/><ellipse cx="10" cy="6" rx="4.2" ry="2.4" fill="#fde68a" stroke="#18222f" stroke-width="0.6"/><circle cx="14" cy="3.6" r="1.8" fill="#fde68a" stroke="#18222f" stroke-width="0.6"/></g>' +
        '<path d="M 0,530 C 120,445 275,355 435,272 C 535,218 615,164 670,148 C 728,162 818,220 935,268 C 986,282 1032,276 1082,296 C 1220,348 1395,418 1600,535 L 1600,960 L 0,960 Z" fill="url(#greenSlope)"/>' +
        '<path d="M 670,148 C 636,240 598,352 558,475 C 516,608 480,722 444,826 L 615,838 C 668,728 712,604 744,480 C 756,368 730,232 670,148 Z" fill="url(#greenShadow)" opacity="0.34"/>' +
        '<path d="M 0,836 C 260,858 550,868 850,842 C 1110,816 1350,782 1600,758 L 1600,960 L 0,960 Z" fill="url(#greenValley)"/>' +
        '<ellipse cx="1018" cy="598" rx="76" ry="34" transform="rotate(-14 1018 598)" fill="#9b67d4" opacity="0.48"/>' +
        '<ellipse cx="1396" cy="642" rx="92" ry="36" transform="rotate(12 1396 642)" fill="#84cc58" opacity="0.52"/>' +
        '<ellipse cx="224" cy="546" rx="46" ry="20" fill="#2389b8" stroke="#c7eeff" stroke-width="1.5" opacity="0.9"/>' +
        '<g clip-path="url(#mountainClip)">' + PRECOMPUTED_FOREST.green + "</g>" +
        '<g><path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/><path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#e2e8f0" stroke-width="6.5" stroke-linecap="round"/></g>' +
        "<g>" + routeEls + "</g><g>" + routeLabels.join("") + "</g><g>" + pinEls + "</g>" +
        '<g transform="translate(670, 146)"><polygon points="0,-12 -7,2 7,2" fill="#fbbf24" stroke="#18222f" stroke-width="1.5"/><text y="-32" text-anchor="middle" font-size="18" font-weight="700" letter-spacing="0.06em" fill="#f9f8f6" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(16,32,56,0.8);stroke-width:4px;">' + escapeHtml(isJa ? "斑尾山" : "MT. MADARAO") + '</text><text y="-17" text-anchor="middle" font-size="11.5" font-weight="600" letter-spacing="0.14em" fill="#fef08a" font-family="var(--font-sans)">1,382 m</text></g>' +
        '<g class="map-interactive" data-map-hiker="1" transform="translate(736, 188)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><rect x="-5.5" y="-7.5" width="4.5" height="7" rx="1.2" fill="#f59e0b" transform="rotate(-10)"/><path d="M 0,4 L 2,-4.5 L 5.5,-3.5 L 3.5,3" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/><circle cx="3.8" cy="-8.5" r="2.4" fill="#fde68a"/></g>' +
        '<g class="map-interactive" data-map-monkey="1" transform="translate(646, 434)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="3" rx="6" ry="5.2" fill="#8c6d53" stroke="#18222f" stroke-width="0.8"/><circle cx="0" cy="-4" r="4.2" fill="#a48367" stroke="#18222f" stroke-width="0.8"/><ellipse cx="0" cy="-3.4" rx="2.8" ry="2.3" fill="#e58a7b"/><circle cx="-1.1" cy="-4" r="0.65" fill="#18222f"/><circle cx="1.1" cy="-4" r="0.65" fill="#18222f"/></g>' +
        '<g class="map-interactive" data-map-kamoshika="1" transform="translate(316, 636)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="1" rx="7.5" ry="4.6" fill="#bfb9ae" stroke="#2c2a29" stroke-width="0.9"/><ellipse cx="6.2" cy="-3.5" rx="3.8" ry="3" fill="#d8d3c9" stroke="#2c2a29" stroke-width="0.9"/><path d="M 5,-6 Q 4,-10 2.5,-10.5 M 7,-6 Q 7.5,-10 6,-11" fill="none" stroke="#18222f" stroke-width="1.3"/></g>' +
        '<g class="map-interactive" data-map-fox="1" transform="translate(824, 774)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><path d="M -5,1 Q -13,-1 -15,-5 Q -11,-6 -6,-2 Z" fill="#d9713f" stroke="#18222f" stroke-width="0.7"/><ellipse cx="0" cy="1.2" rx="6.2" ry="3.4" fill="#d9713f" stroke="#18222f" stroke-width="0.8"/><polygon points="4,-2 10.5,-1.5 6,-5.5" fill="#ea7d48" stroke="#18222f" stroke-width="0.8"/></g>' +
        '<g class="map-interactive" data-map-hare="1" transform="translate(176, 654)" pointer-events="all"><circle r="16" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="2" rx="5.2" ry="3.8" fill="#b08968" stroke="#3b2818" stroke-width="0.9"/><circle cx="4" cy="-1.2" r="2.8" fill="#b08968" stroke="#3b2818" stroke-width="0.9"/><ellipse cx="3" cy="-5.8" rx="1.1" ry="3.2" fill="#c69c77" stroke="#3b2818" stroke-width="0.8" transform="rotate(-12 3 -5.8)"/><ellipse cx="5" cy="-5.5" rx="1.1" ry="3" fill="#c69c77" stroke="#3b2818" stroke-width="0.8" transform="rotate(10 5 -5.5)"/></g>' +
        '<g class="map-interactive" data-map-cyclist="1" transform="translate(1014, 874)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><circle cx="-6" cy="4" r="4.2" fill="none" stroke="#18222f" stroke-width="1.5"/><circle cx="6" cy="4" r="4.2" fill="none" stroke="#18222f" stroke-width="1.5"/><path d="M -6,4 L 0,-2 L 6,4" fill="none" stroke="#38bdf8" stroke-width="1.6"/><path d="M -1,-2 L 2,-7 L 5,-5" fill="none" stroke="#f59e0b" stroke-width="2.2"/><circle cx="3.2" cy="-9.8" r="2.2" fill="#f8fafc"/></g>' +
        '<g class="map-interactive" data-map-kuma="1" transform="translate(1118, 898)" pointer-events="all"><circle r="20" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="4" rx="7.5" ry="6.5" fill="#8b693c" stroke="#18222f" stroke-width="0.9"/><circle cx="0" cy="-4.5" r="5" fill="#9c7744" stroke="#18222f" stroke-width="0.9"/><ellipse cx="0" cy="-3.2" rx="2.4" ry="1.8" fill="#d9c198"/><circle cx="0" cy="-3.8" r="0.9" fill="#18222f"/></g>' +
        '<g class="map-interactive" data-map-shiki="1" transform="translate(1158, 902)" pointer-events="all"><circle class="shiki-pulse" cy="-12" r="22" fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="4.2"/><circle class="shiki-pulse-delay" cy="-12" r="22" fill="rgba(254,240,138,0.28)" stroke="#fef08a" stroke-width="3.4"/><g transform="translate(0, -12)"><rect x="-15" y="-6" width="30" height="20" rx="2" fill="#18222f" stroke="#f6f1e7" stroke-width="1.8"/><polygon points="-19,-5 0,-20 19,-5" fill="#fbbf24" stroke="#18222f" stroke-width="1.5"/><rect x="7" y="-17" width="4" height="8" fill="#fbbf24" stroke="#18222f" stroke-width="1"/><rect x="-9" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/><rect x="3" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/><rect x="-2.5" y="6" width="5" height="8" fill="#fbbf24"/></g><g transform="translate(0, 8)"><rect class="shiki-pill-glow" x="-74" y="0" width="148" height="28" rx="4" fill="#18222f" stroke="#f59e0b" stroke-width="2.4"/><text x="0" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#fef08a" font-family="var(--font-sans)">&#9733; Shiki Enclave</text></g></g>';

      commitViewBox();

      svgEl.querySelectorAll("[data-green-route]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (stageEl.dataset.justDragged) return;
          e.stopPropagation();
          const rt = GREEN_SEASON_DATA.routes.find((r) => r.id === el.getAttribute("data-green-route"));
          if (rt) { state.selectedFeature = { kind: "green-route", item: rt }; renderMap(); }
        });
      });
      svgEl.querySelectorAll("[data-green-pin]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (stageEl.dataset.justDragged) return;
          e.stopPropagation();
          const pin = GREEN_SEASON_DATA.pins.find((p) => p.id === el.getAttribute("data-green-pin"));
          if (pin) { state.selectedFeature = { kind: "green-pin", item: pin }; renderMap(); }
        });
      });
      [
        ["[data-map-shiki]", "shiki"],
        ["[data-map-kuma]", "kuma"],
        ["[data-map-balloon]", "balloon"],
        ["[data-map-plane]", "plane"],
        ["[data-map-boat]", "boat"],
        ["[data-map-sup]", "sup"],
        ["[data-map-ducks]", "ducks"],
        ["[data-map-hiker]", "hiker"],
        ["[data-map-monkey]", "monkey"],
        ["[data-map-kamoshika]", "kamoshika"],
        ["[data-map-fox]", "fox"],
        ["[data-map-hare]", "hare"],
        ["[data-map-cyclist]", "cyclist"],
      ].forEach(([sel, kind]) => {
        svgEl.querySelectorAll(sel).forEach((el) => {
          el.addEventListener("click", (e) => {
            if (stageEl.dataset.justDragged) return;
            e.stopPropagation();
            state.selectedFeature = { kind };
            renderMap();
          });
        });
      });
      svgEl.onclick = () => {
        if (stageEl.dataset.justDragged) return;
        if (state.selectedFeature) { state.selectedFeature = null; renderMap(); }
      };

      document.getElementById("map-legend-bar").innerHTML =
        '<div class="map-legend-items">' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#0284c7;"></span>' + escapeHtml(isJa ? "釣り" : "Fishing") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#f59e0b;"></span>' + escapeHtml(isJa ? "ハイキング" : "Hiking") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#38bdf8;"></span>' + escapeHtml(isJa ? "サイクリング" : "Cycling") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#c084fc;"></span>' + escapeHtml(isJa ? "リフト・体験" : "Lift & Activities") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch shiki"></span>Shiki Enclave</span>' +
        "</div>";

      renderInspector();
      notifyHeight();
    }

    function renderMap() {
      applyStaticText();
      if (isGreenSeason()) {
        renderGreenEmbedMap();
        return;
      }
      const t = tr();
      const isJa = state.lang === "ja";
      const filter = state.trailFilter;

      const tLift1Def = TRAIL_MAP_DATA.lifts.find((l) => l.id === "t-lift-1");
      const mLift15Def = TRAIL_MAP_DATA.lifts.find((l) => l.id === "m-lift-15");
      const tLift1Live = tLift1Def ? resolveLiveLift(tLift1Def) : null;
      const mLift15Live = mLift15Def ? resolveLiveLift(mLift15Def) : null;
      const badgeStatusText = (live) => live ? (isJa ? live.statusLabelJa || live.statusLabel : live.statusLabel) : "—";

      const link1Selected = state.selectedFeature?.kind === "lift" && state.selectedFeature?.item?.id === "t-lift-1";
      const link2Selected = state.selectedFeature?.kind === "lift" && state.selectedFeature?.item?.id === "m-lift-15";

      const linkBar = document.getElementById("link-status-bar");
      linkBar.innerHTML =
        '<div class="link-status-group">' +
        '<span style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--gold-deep);">' + escapeHtml(t.summitLinksTitle) + "</span>" +
        '<button type="button" class="link-badge ' + (tLift1Live?.status || "unknown") + (link1Selected ? " selected" : "") + '" data-inspect-lift="t-lift-1">' +
        '<span class="link-dot"></span><span>' + escapeHtml(t.linkToMadarao) + ": <strong>" + escapeHtml(badgeStatusText(tLift1Live)) + "</strong></span></button>" +
        '<button type="button" class="link-badge ' + (mLift15Live?.status || "unknown") + (link2Selected ? " selected" : "") + '" data-inspect-lift="m-lift-15">' +
        '<span class="link-dot"></span><span>' + escapeHtml(t.linkToTangram) + ": <strong>" + escapeHtml(badgeStatusText(mLift15Live)) + "</strong></span></button>" +
        '</div><span style="font-size:0.73rem;color:var(--ink-muted);">' + escapeHtml(t.tapHint) + "</span>";

      linkBar.querySelectorAll("[data-inspect-lift]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-inspect-lift");
          const lift = TRAIL_MAP_DATA.lifts.find((l) => l.id === id);
          if (lift) {
            const already = state.selectedFeature?.kind === "lift" && state.selectedFeature?.item?.id === id;
            state.selectedFeature = already ? null : { kind: "lift", item: lift };
            renderMap();
          }
        });
      });

      const zoneLabels = [];
      const zoneElements = TRAIL_MAP_DATA.trails
        .filter((trDef) => trDef.zonePath)
        .map((trDef) => {
          const live = resolveLiveTrail(trDef);
          const isOpen = live ? live.status === "open" || live.status === "partial" : false;
          let visible = true;
          if (filter === "open") visible = isOpen;
          else if (filter === "tree") visible = trDef.difficulty === "tree";
          else if (filter === "groomed") visible = false;
          const isSelected = state.selectedFeature?.kind === "trail" && state.selectedFeature?.item?.id === trDef.id;
          const fill = trDef.difficulty === "park" ? "rgba(37,99,235,0.22)" : isOpen ? "rgba(22,163,74,0.34)" : "rgba(31,108,72,0.25)";
          const stroke = trDef.difficulty === "park" ? "#2563eb" : isOpen ? "#15803d" : "#245c42";
          zoneLabels.push(
            '<text x="' + trDef.labelX + '" y="' + trDef.labelY + '" text-anchor="middle" data-map-trail="' + trDef.id + '" class="map-trail-label tree ' + (visible ? "" : "dimmed") + (isSelected ? " selected" : "") + '">' +
            escapeHtml(isJa ? trDef.nameJa : trDef.nameEn) + "</text>"
          );
          return '<g class="map-interactive ' + (visible ? "" : "dimmed") + '" data-map-trail="' + trDef.id + '"><path d="' + trDef.zonePath + '" fill="' + fill + '" stroke="' + (isSelected ? "#e4ca93" : stroke) + '" stroke-width="' + (isSelected ? "2.8" : "1.8") + '" stroke-dasharray="5 3"/></g>';
        })
        .join("");

      const lineLabels = [];
      const lineElements = TRAIL_MAP_DATA.trails
        .filter((trDef) => trDef.path)
        .map((trDef) => {
          const live = resolveLiveTrail(trDef);
          const isOpen = live ? live.status === "open" || live.status === "partial" : false;
          const isGroomed = live ? live.grooming === "groomed" : !trDef.ungroomed;
          let visible = true;
          if (filter === "open") visible = live ? isOpen : false;
          else if (filter === "tree") visible = false;
          else if (filter === "groomed") visible = isGroomed;
          const col = trailStrokeColor(trDef.difficulty);
          const isSelected = state.selectedFeature?.kind === "trail" && state.selectedFeature?.item?.id === trDef.id;
          lineLabels.push(
            '<text x="' + trDef.labelX + '" y="' + trDef.labelY + '" text-anchor="middle" data-map-trail="' + trDef.id + '" class="map-trail-label ' + (visible ? "" : "dimmed") + (isSelected ? " selected" : "") + '">' +
            escapeHtml(isJa ? trDef.nameJa : trDef.nameEn) + "</text>"
          );
          return (
            '<g class="map-interactive ' + (visible ? "" : "dimmed") + '" data-map-trail="' + trDef.id + '">' +
            (isSelected ? '<path d="' + trDef.path + '" fill="none" stroke="#e4ca93" stroke-width="11" stroke-linecap="round" opacity="0.85"/>' : "") +
            '<path d="' + trDef.path + '" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="6.5" stroke-linecap="round"/>' +
            '<path d="' + trDef.path + '" fill="none" stroke="' + col + '" stroke-width="3.4" stroke-linecap="round"' + (trDef.ungroomed ? ' stroke-dasharray="7 4"' : "") + "/>" +
            '<path d="' + trDef.path + '" fill="none" stroke="rgba(255,255,255,0.001)" stroke-width="24" stroke-linecap="round" pointer-events="stroke"/>' +
            "</g>"
          );
        })
        .join("");

      const liftElements = TRAIL_MAP_DATA.lifts
        .map((l) => {
          const live = resolveLiveLift(l);
          const status = live?.status || "unknown";
          const col = statusColor(status);
          const isOpen = status === "open" || status === "partial";
          const dimmed = filter === "open" && !isOpen;
          const isSelected = state.selectedFeature?.kind === "lift" && state.selectedFeature?.item?.id === l.id;
          const pillW = l.numberLabel.length > 1 ? 30 : 24;
          const pillBg = l.resort === "madarao" ? "#f5c518" : "#6c4aa3";
          const pillInk = l.resort === "madarao" ? "#141d28" : "#ffffff";
          return (
            '<g class="map-interactive ' + (dimmed ? "dimmed" : "") + '" data-map-lift="' + l.id + '" pointer-events="all">' +
            (isSelected ? '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="#e4ca93" stroke-width="11" stroke-linecap="round" opacity="0.9"/>' : "") +
            '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="rgba(16,24,36,0.88)" stroke-width="5.4" stroke-linecap="round"/>' +
            '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="' + col + '" stroke-width="2.8" stroke-linecap="round"' + (status === "closed" ? ' stroke-dasharray="6 4"' : "") + "/>" +
            '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="rgba(255,255,255,0.001)" stroke-width="28" stroke-linecap="round" pointer-events="stroke"/>' +
            '<circle cx="' + l.x1 + '" cy="' + l.y1 + '" r="4.2" fill="#ffffff" stroke="' + col + '" stroke-width="2.2"/>' +
            '<circle cx="' + l.x2 + '" cy="' + l.y2 + '" r="4.2" fill="#ffffff" stroke="' + col + '" stroke-width="2.2"/>' +
            '<g transform="translate(' + l.labelX + "," + l.labelY + ')">' +
            '<rect x="' + (-pillW / 2 - 4) + '" y="-11" width="' + (pillW + 14) + '" height="22" rx="4" fill="' + pillBg + '" stroke="' + (isSelected || l.isLink ? "#ffffff" : "#18222f") + '" stroke-width="' + (isSelected ? "2.6" : l.isLink ? "2" : "1.4") + '"/>' +
            '<circle cx="' + (-pillW / 2 + 2) + '" cy="0" r="3.6" fill="' + col + '" stroke="#ffffff" stroke-width="1"/>' +
            '<text x="4" y="4" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + pillInk + '" font-family="var(--font-sans)">' + escapeHtml(l.numberLabel) + "</text>" +
            "</g></g>"
          );
        })
        .join("");

      svgEl.innerHTML =
        "<defs>" +
          '<linearGradient id="alpineSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#112746"/><stop offset="48%" stop-color="#27568b"/><stop offset="86%" stop-color="#76a8d3"/><stop offset="100%" stop-color="#cde2f4"/></linearGradient>' +
          '<linearGradient id="snowSlope" x1="0.1" y1="0" x2="0.85" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#eef5fc"/><stop offset="100%" stop-color="#dce9f6"/></linearGradient>' +
          '<linearGradient id="snowShadow" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bfd7ee"/><stop offset="100%" stop-color="#9cbce0"/></linearGradient>' +
          '<linearGradient id="lakeNojiri" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1c4e82"/><stop offset="100%" stop-color="#3a7ab5"/></linearGradient>' +
          '<linearGradient id="valleySnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d7e6f4"/><stop offset="100%" stop-color="#bacfe3"/></linearGradient>' +
          '<linearGradient id="forestCanopy" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#356e56" stop-opacity="0.34"/><stop offset="55%" stop-color="#22523e" stop-opacity="0.46"/><stop offset="100%" stop-color="#173b2c" stop-opacity="0.54"/></linearGradient>' +
          '<clipPath id="mountainClip"><path d="M 0,534 C 120,449 275,359 435,276 C 535,222 615,168 670,152 C 728,166 818,224 935,272 C 986,286 1032,280 1082,300 C 1220,352 1395,422 1600,539 L 1600,860 L 0,860 Z"/></clipPath>' +
        "</defs>" +

        '<rect x="0" y="0" width="1600" height="620" fill="url(#alpineSky)"/>' +
        '<path d="M 0,255 L 110,198 L 220,235 L 350,176 L 470,218 L 590,172 L 730,215 L 880,168 L 1040,212 L 1190,162 L 1360,206 L 1490,174 L 1600,205 L 1600,620 L 0,620 Z" fill="#6b93bc" opacity="0.55"/>' +
        '<path d="M 0,290 L 140,232 L 290,262 L 420,208 L 555,250 L 790,206 L 960,248 L 1140,202 L 1320,246 L 1480,214 L 1600,240 L 1600,620 L 0,620 Z" fill="#92b6d9" opacity="0.65"/>' +
        '<path d="M 110,198 L 155,212 L 115,222 Z M 350,176 L 405,198 L 358,205 Z M 880,168 L 945,192 L 892,198 Z M 1190,162 L 1265,186 L 1205,195 Z" fill="#edf6fe" opacity="0.75"/>' +

        '<g transform="translate(300, 96)"><text y="0" text-anchor="middle" font-size="22" font-weight="600" letter-spacing="0.16em" fill="#f9f8f6" font-family="var(--font-display)" opacity="0.96">' + escapeHtml(isJa ? "斑尾高原スキー場" : "MADARAO KOGEN") + '</text><line x1="-84" y1="9" x2="84" y2="9" stroke="#cdae72" stroke-width="1" opacity="0.65"/><text y="24" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="0.14em" fill="#e4ca93" font-family="var(--font-sans)">' + escapeHtml(isJa ? "9リフト・32コース" : "9 LIFTS · 32 COURSES") + "</text></g>" +
        '<g transform="translate(1060, 96)"><text y="0" text-anchor="middle" font-size="22" font-weight="600" letter-spacing="0.16em" fill="#f9f8f6" font-family="var(--font-display)" opacity="0.96">' + escapeHtml(isJa ? "タングラム" : "TANGRAM") + '</text><line x1="-68" y1="9" x2="68" y2="9" stroke="#cdae72" stroke-width="1" opacity="0.65"/><text y="24" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="0.14em" fill="#e4ca93" font-family="var(--font-sans)">' + escapeHtml(isJa ? "5リフト・20コース・Shiki Enclave" : "5 LIFTS · 20 COURSES · SHIKI ENCLAVE") + "</text></g>" +

        '<g transform="translate(466, 126)" fill="none" stroke="rgba(246,241,231,0.82)" stroke-width="1.5" stroke-linecap="round"><path d="M -28,8 Q -23,3 -18,7 Q -13,3 -8,8"/><path d="M -6,0 Q -2,-5 3,-1 Q 7,-5 12,0"/><path d="M 16,6 Q 20,2 24,5 Q 28,2 32,6"/><path d="M -12,-10 Q -8,-14 -4,-11 Q 0,-14 4,-10" opacity="0.72"/><path d="M 28,-5 Q 31,-8 34,-6 Q 37,-8 40,-5" opacity="0.65"/></g>' +
        '<g class="map-interactive" data-map-plane="1" transform="translate(1372, 86)" pointer-events="all"><circle r="24" fill="rgba(255,255,255,0.001)"/><path d="M -86,25 Q -46,13 -12,3" fill="none" stroke="rgba(235,246,255,0.45)" stroke-width="2" stroke-linecap="round"/><path d="M -78,28 Q -42,17 -10,6" fill="none" stroke="rgba(235,246,255,0.28)" stroke-width="1.3" stroke-linecap="round"/><g transform="rotate(-16)"><path d="M -11,0 L 12,0 C 15,0 16,-1.6 12,-2.2 L -10,-2.2 Z" fill="#f9f8f6"/><path d="M -2,-1.5 L -6,-9 L -2.5,-9 L 3.5,-1.5 Z" fill="#dcebf8"/><path d="M -1,-0.5 L -5,7.5 L -1.5,7.5 L 4,-0.5 Z" fill="#f9f8f6"/><path d="M -10,-1.5 L -13,-6.5 L -10.5,-6.5 L -7.5,-1.5 Z" fill="#cdae72"/></g></g>' +
        '<g class="map-interactive" data-map-hiker="1" transform="translate(316, 192)" pointer-events="all"><circle r="20" fill="rgba(255,255,255,0.001)"/><path d="M -30,15 Q -14,7 -3,2" fill="none" stroke="rgba(237,246,254,0.65)" stroke-width="1.3" stroke-dasharray="2.5 2.5" stroke-linecap="round"/><rect x="-5.5" y="-7.5" width="4.4" height="7" rx="1.2" fill="#cdae72" transform="rotate(-12)"/><path d="M 0,4 L 2,-4.5 L 5.5,-3.5 L 3.5,3" fill="none" stroke="#e05344" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="3.8" cy="-8.5" r="2.3" fill="#f9f8f6"/><line x1="5.5" y1="-3.5" x2="10.5" y2="3.5" stroke="#dcebf8" stroke-width="1"/><line x1="1" y1="-2.5" x2="-3.5" y2="5" stroke="#dcebf8" stroke-width="1"/></g>' +

        '<path d="M 1110,272 C 1220,244 1390,232 1600,258 L 1600,445 C 1475,405 1315,356 1110,272 Z" fill="url(#lakeNojiri)"/>' +
        '<path d="M 1215,274 C 1310,266 1415,268 1535,286" fill="none" stroke="rgba(225,242,255,0.42)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="1456" y="294" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="0.12em" fill="rgba(232,244,255,0.88)" font-family="var(--font-sans)">' + escapeHtml(isJa ? "野尻湖" : "LAKE NOJIRI") + "</text>" +
        '<g class="map-interactive" data-map-boat="1" transform="translate(1332, 314)" pointer-events="all"><circle r="22" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="8.5" rx="22" ry="3.2" fill="none" stroke="rgba(220,242,255,0.52)" stroke-width="1.2"/><path d="M -14,12.5 Q 0,14.5 14,12.5" fill="none" stroke="rgba(220,242,255,0.35)" stroke-width="1" stroke-linecap="round"/><path d="M -5,1 C -5,-5 -2,-8 1,-8 C 4,-8 6,-5 6,1 Z" fill="#c8332b"/><circle cx="0.5" cy="-11" r="3.4" fill="#f3d6b8"/><path d="M -3.2,-11.5 C -2.8,-15.5 3.8,-15.5 4.2,-11.5 Z" fill="#cdae72"/><circle cx="0.5" cy="-15.5" r="1.2" fill="#f9f8f6"/><path d="M 4,-4 Q 16,-16 28,-11" fill="none" stroke="#e4ca93" stroke-width="1.4" stroke-linecap="round"/><path d="M 28,-11 Q 29.5,-2 28.5,8.5" fill="none" stroke="rgba(235,246,255,0.85)" stroke-width="0.9" stroke-dasharray="2 1"/><ellipse cx="28.5" cy="9" rx="4.2" ry="1.3" fill="none" stroke="rgba(235,246,255,0.75)" stroke-width="1"/><path d="M -18,0 L 18,0 L 13,7.5 L -13,7.5 Z" fill="#9a6b3e" stroke="#f6f1e7" stroke-width="0.9" stroke-linejoin="round"/><line x1="-16" y1="2.2" x2="16" y2="2.2" stroke="#d4aa72" stroke-width="1.1"/></g>' +
        '<g class="map-interactive" data-map-boat="1" transform="translate(1392, 326)" pointer-events="all"><ellipse cx="0" cy="8" rx="9" ry="2.2" fill="none" stroke="rgba(225,244,255,0.75)" stroke-width="1.1"/><path d="M -4,6 L -6,2 M 3,6 L 6,2 M 0,5 L 0,1" stroke="rgba(235,248,255,0.85)" stroke-width="1" stroke-linecap="round"/><g transform="translate(0, -3) rotate(-26)"><path d="M -7,0 Q 0,-4.8 7.5,-0.5 Q 0,3.8 -7,0 Z" fill="#dbeafe" stroke="#1e3a5f" stroke-width="0.8"/><polygon points="-6.5,0 -10.5,-3.2 -10.5,3.2" fill="#93c5fd" stroke="#1e3a5f" stroke-width="0.7"/><circle cx="4.2" cy="-0.8" r="0.8" fill="#18222f"/></g></g>' +

        '<path d="M 0,530 C 120,445 275,355 435,272 C 535,218 615,164 670,148 C 728,162 818,220 935,268 C 986,282 1032,276 1082,296 C 1220,348 1395,418 1600,535 L 1600,960 L 0,960 Z" fill="url(#snowSlope)"/>' +
        '<path d="M 670,148 C 636,240 598,352 558,475 C 516,608 480,722 444,826 L 615,838 C 668,728 712,604 744,480 C 756,368 730,232 670,148 Z" fill="url(#snowShadow)" opacity="0.34"/>' +
        '<path d="M 0,530 C 135,442 292,354 452,268 C 350,368 232,486 140,624 C 82,714 38,790 0,842 Z" fill="url(#snowShadow)" opacity="0.44"/>' +
        '<path d="M 670,148 C 744,218 820,308 898,424 C 966,522 1020,602 1068,690 L 944,724 C 864,638 796,544 744,442 C 720,340 698,238 670,148 Z" fill="url(#snowShadow)" opacity="0.22"/>' +
        '<path d="M 1054,288 C 1185,342 1355,416 1515,522 L 1600,618 L 1600,775 L 1418,684 C 1324,570 1205,452 1054,288 Z" fill="url(#snowShadow)" opacity="0.28"/>' +
        '<path d="M 0,836 C 260,858 550,868 850,842 C 1110,816 1350,782 1600,758 L 1600,960 L 0,960 Z" fill="url(#valleySnow)"/>' +

        '<g clip-path="url(#mountainClip)">' + PRECOMPUTED_FOREST.winter + "</g>" +
        "<g>" + zoneElements + "</g>" +
        "<g>" + lineElements + "</g>" +

        '<path d="M 692,164 C 718,266 742,366 756,456 C 756,520 744,616 766,722 C 776,772 786,818 796,858" fill="none" stroke="#c84b89" stroke-width="3.2" stroke-dasharray="7 6" stroke-linecap="round"/>' +

        '<g class="map-interactive" data-map-lift="t-lift-1" transform="translate(758, 448)" pointer-events="all">' +
          (link1Selected ? '<circle class="shiki-pulse" r="13" fill="#e4ca93" opacity="0.85"/><rect x="-60" y="-33" width="120" height="25" rx="5" fill="none" stroke="#e4ca93" stroke-width="3" opacity="0.95"/>' : "") +
          '<circle r="9" fill="' + (link1Selected ? "#e4ca93" : "#c84b89") + '" stroke="' + (link1Selected ? "#18222f" : "#ffffff") + '" stroke-width="2.2"/>' +
          '<text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="' + (link1Selected ? "#18222f" : "#ffffff") + '" font-family="var(--font-sans)">1</text>' +
          '<rect x="-56" y="-29" width="112" height="17" rx="3" fill="' + (link1Selected ? "#cdae72" : "rgba(24,34,47,0.88)") + '" stroke="' + (link1Selected ? "#ffffff" : "#c84b89") + '" stroke-width="' + (link1Selected ? "1.8" : "1") + '"/>' +
          '<text y="-17" text-anchor="middle" font-size="9.5" font-weight="' + (link1Selected ? "800" : "700") + '" fill="' + (link1Selected ? "#141d28" : "#ffffff") + '" font-family="var(--font-sans)">' + escapeHtml(isJa ? "連絡口① 斑尾へ" : "Link 1 · To Madarao") + "</text>" +
        "</g>" +
        '<g class="map-interactive" data-map-lift="m-lift-15" transform="translate(736, 496)" pointer-events="all">' +
          (link2Selected ? '<circle class="shiki-pulse" r="13" fill="#e4ca93" opacity="0.85"/><rect x="-66" y="9" width="132" height="25" rx="5" fill="none" stroke="#e4ca93" stroke-width="3" opacity="0.95"/>' : "") +
          '<circle r="9" fill="' + (link2Selected ? "#e4ca93" : "#c84b89") + '" stroke="' + (link2Selected ? "#18222f" : "#ffffff") + '" stroke-width="2.2"/>' +
          '<text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="' + (link2Selected ? "#18222f" : "#ffffff") + '" font-family="var(--font-sans)">2</text>' +
          '<rect x="-62" y="13" width="124" height="17" rx="3" fill="' + (link2Selected ? "#cdae72" : "rgba(24,34,47,0.88)") + '" stroke="' + (link2Selected ? "#ffffff" : "#c84b89") + '" stroke-width="' + (link2Selected ? "1.8" : "1") + '"/>' +
          '<text y="25" text-anchor="middle" font-size="9.5" font-weight="' + (link2Selected ? "800" : "700") + '" fill="' + (link2Selected ? "#141d28" : "#ffffff") + '" font-family="var(--font-sans)">' + escapeHtml(isJa ? "連絡口② タングラムへ" : "Link 2 · To Tangram") + "</text>" +
        "</g>" +

        "<g>" + liftElements + "</g>" +
        "<g>" + zoneLabels.join("") + lineLabels.join("") + "</g>" +

        '<g><path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#64748b" stroke-width="10" stroke-linecap="round"/><path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#e2e8f0" stroke-width="6.5" stroke-linecap="round"/><path d="M 1252,774 C 1244,802 1230,826 1212,844" fill="none" stroke="#64748b" stroke-width="7.5" stroke-linecap="round"/><path d="M 1252,774 C 1244,802 1230,826 1212,844" fill="none" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/><g transform="translate(1352, 820)"><rect x="-18" y="-10" width="36" height="20" rx="5" fill="#2563a6" stroke="#ffffff" stroke-width="1.5"/><text y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff" font-family="var(--font-sans)">504</text></g></g>' +

        '<g transform="translate(670, 146)"><polygon points="0,-12 -7,2 7,2" fill="#cdae72" stroke="#18222f" stroke-width="1.5"/><text y="-32" text-anchor="middle" font-size="18" font-weight="700" letter-spacing="0.06em" fill="#f9f8f6" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(16,32,56,0.8);stroke-width:4px;">' + escapeHtml(isJa ? "斑尾山" : "MT. MADARAO") + '</text><text y="-17" text-anchor="middle" font-size="11.5" font-weight="600" letter-spacing="0.14em" fill="#e4ca93" font-family="var(--font-sans)">1,382 m</text></g>' +
        '<g transform="translate(1044, 290)"><path d="M -18,2 L 18,2 L 14,9 L -14,9 Z" fill="#8b633c" stroke="#18222f" stroke-width="1"/><line x1="-15" y1="2" x2="-15" y2="-6" stroke="#cdae72" stroke-width="1.5"/><line x1="15" y1="2" x2="15" y2="-6" stroke="#cdae72" stroke-width="1.5"/><line x1="-16" y1="-6" x2="16" y2="-6" stroke="#e4ca93" stroke-width="1.6" stroke-linecap="round"/><line x1="-8" y1="9" x2="-8" y2="15" stroke="#5e4024" stroke-width="2"/><line x1="8" y1="9" x2="8" y2="15" stroke="#5e4024" stroke-width="2"/><text x="26" y="-2" text-anchor="start" font-size="12.5" font-weight="700" fill="#f9f8f6" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(16,32,56,0.85);stroke-width:3.5px;">' + escapeHtml(isJa ? "野尻湖テラス" : "Nojiriko Terrace") + '</text><text x="26" y="10" text-anchor="start" font-size="9" font-weight="600" letter-spacing="0.08em" fill="#e4ca93" font-family="var(--font-sans)" style="paint-order:stroke;stroke:rgba(16,32,56,0.85);stroke-width:2.6px;">' + escapeHtml(isJa ? "展望デッキ 1,100 m" : "OUTLOOK · 1,100 m") + "</text></g>" +
        '<g transform="translate(132, 858)"><rect x="-30" y="-12" width="60" height="22" rx="1.5" fill="#f2ece1" stroke="#364659" stroke-width="1.2"/><polygon points="-35,-11 0,-26 35,-11" fill="#7c352f" stroke="#2c1d1b" stroke-width="1.2"/><path d="M -33,-11 L 0,-24.5 L 33,-11" fill="none" stroke="#f7fafd" stroke-width="2.2" stroke-linecap="round"/><rect x="-22" y="-6" width="6" height="6" fill="#e6b655"/><rect x="-11" y="-6" width="6" height="6" fill="#e6b655"/><rect x="5" y="-6" width="6" height="6" fill="#e6b655"/><rect x="16" y="-6" width="6" height="6" fill="#e6b655"/><rect x="-3" y="1" width="6" height="9" fill="#5e3a28"/><text y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#18222f" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.92);stroke-width:3.5px;">' + escapeHtml(isJa ? "斑尾高原ホテル" : "Madarao Kogen Hotel") + "</text></g>" +
        '<g transform="translate(598, 886)"><line x1="-88" y1="-14" x2="88" y2="-14" stroke="#b89763" stroke-width="1" opacity="0.8"/><text y="2" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="0.14em" fill="#18222f" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.88);stroke-width:3.6px;">' + escapeHtml(isJa ? "斑尾高原スキー場" : "MADARAO KOGEN") + '</text><line x1="-54" y1="10" x2="54" y2="10" stroke="#b89763" stroke-width="1" opacity="0.8"/></g>' +
        '<g transform="translate(884, 874)"><line x1="-70" y1="-13" x2="70" y2="-13" stroke="#6c4aa3" stroke-width="1" opacity="0.75"/><text y="2" text-anchor="middle" font-size="15.5" font-weight="700" letter-spacing="0.12em" fill="#2d1f47" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.88);stroke-width:3.6px;">' + escapeHtml(isJa ? "タングラム斑尾" : "TANGRAM SKI CIRCUS") + '</text><line x1="-44" y1="10" x2="44" y2="10" stroke="#6c4aa3" stroke-width="1" opacity="0.75"/></g>' +
        '<g transform="translate(1254, 754)"><rect x="-32" y="-14" width="64" height="24" rx="1.5" fill="#f5efe6" stroke="#364659" stroke-width="1.2"/><polygon points="-37,-13 0,-28 37,-13" fill="#465870" stroke="#18222f" stroke-width="1.2"/><path d="M -35,-13 L 0,-26.5 L 35,-13" fill="none" stroke="#f7fafd" stroke-width="2.4" stroke-linecap="round"/><rect x="-24" y="-8" width="6" height="5" fill="#e6b655"/><rect x="-13" y="-8" width="6" height="5" fill="#e6b655"/><rect x="-2" y="-8" width="6" height="5" fill="#e6b655"/><rect x="9" y="-8" width="6" height="5" fill="#e6b655"/><rect x="19" y="-8" width="5" height="5" fill="#e6b655"/><rect x="-24" y="0" width="6" height="5" fill="#e6b655"/><rect x="18" y="0" width="6" height="5" fill="#e6b655"/><rect x="-4" y="1" width="8" height="9" fill="#6b442c"/><text y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#18222f" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.92);stroke-width:3.6px;">' + escapeHtml(isJa ? "ホテルタングラム" : "Hotel Tangram") + "</text></g>" +
        '<g transform="translate(1414, 738)"><rect x="-18" y="-8" width="36" height="15" rx="1.5" fill="#ede6da" stroke="#364659" stroke-width="1"/><polygon points="-22,-7 0,-18 22,-7" fill="#5b6d82" stroke="#18222f" stroke-width="1"/><path d="M -20,-7 L 0,-16.8 L 20,-7" fill="none" stroke="#f7fafd" stroke-width="1.8" stroke-linecap="round"/><rect x="-11" y="-3" width="5" height="4" fill="#e6b655"/><rect x="6" y="-3" width="5" height="4" fill="#e6b655"/><text y="19" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e2d3f" font-family="var(--font-sans)" style="paint-order:stroke;stroke:rgba(255,255,255,0.9);stroke-width:3px;">' + escapeHtml(isJa ? "東急ハーヴェスト斑尾" : "Tokyu Harvest Club") + "</text></g>" +

        '<g class="map-interactive" data-map-skier="1" transform="translate(500, 526)" pointer-events="all"><circle r="20" fill="rgba(255,255,255,0.001)"/><path d="M 6,4 Q 15,-2 17,-10 Q 12,-4 5,-2 Z" fill="#ffffff" opacity="0.92"/><circle cx="15" cy="-11" r="2" fill="#ffffff" opacity="0.85"/><circle cx="19" cy="-6" r="1.6" fill="#ffffff" opacity="0.78"/><line x1="-6" y1="8" x2="7" y2="3" stroke="#18222f" stroke-width="2.2" stroke-linecap="round"/><path d="M 0,5 L -3,-3 L 2,-6" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1" cy="-9" r="2.5" fill="#f5c518"/><line x1="-3" y1="-2" x2="-10" y2="2" stroke="#18222f" stroke-width="1.1"/></g>' +
        '<g class="map-interactive" data-map-kamoshika="1" transform="translate(332, 616)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><line x1="-4.5" y1="4" x2="-5" y2="10" stroke="#2c2a29" stroke-width="1.5" stroke-linecap="round"/><line x1="-1.5" y1="4" x2="-1.5" y2="10" stroke="#2c2a29" stroke-width="1.4" stroke-linecap="round"/><line x1="2.5" y1="4" x2="2.5" y2="10" stroke="#2c2a29" stroke-width="1.4" stroke-linecap="round"/><line x1="5" y1="4" x2="5.5" y2="10" stroke="#2c2a29" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="0" cy="1" rx="7.5" ry="4.6" fill="#bfb9ae" stroke="#2c2a29" stroke-width="0.9"/><ellipse cx="6.2" cy="-3.5" rx="3.8" ry="3" fill="#d8d3c9" stroke="#2c2a29" stroke-width="0.9"/><path d="M 5,-6 Q 4,-10 2.5,-10.5 M 7,-6 Q 7.5,-10 6,-11" fill="none" stroke="#18222f" stroke-width="1.3" stroke-linecap="round"/><circle cx="7.4" cy="-4" r="0.8" fill="#18222f"/></g>' +
        '<g class="map-interactive" data-map-kamoshika="1" transform="translate(932, 348) scale(-0.92, 0.92)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><line x1="-4.5" y1="4" x2="-5" y2="10" stroke="#2c2a29" stroke-width="1.5" stroke-linecap="round"/><line x1="-1.5" y1="4" x2="-1.5" y2="10" stroke="#2c2a29" stroke-width="1.4" stroke-linecap="round"/><line x1="2.5" y1="4" x2="2.5" y2="10" stroke="#2c2a29" stroke-width="1.4" stroke-linecap="round"/><line x1="5" y1="4" x2="5.5" y2="10" stroke="#2c2a29" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="0" cy="1" rx="7.5" ry="4.6" fill="#c9c4ba" stroke="#2c2a29" stroke-width="0.9"/><ellipse cx="6.2" cy="-3.5" rx="3.8" ry="3" fill="#e2ddd4" stroke="#2c2a29" stroke-width="0.9"/><path d="M 5,-6 Q 4,-10 2.5,-10.5 M 7,-6 Q 7.5,-10 6,-11" fill="none" stroke="#18222f" stroke-width="1.3" stroke-linecap="round"/><circle cx="7.4" cy="-4" r="0.8" fill="#18222f"/></g>' +
        '<g class="map-interactive" data-map-fox="1" transform="translate(824, 774)" pointer-events="all"><circle r="18" fill="rgba(255,255,255,0.001)"/><path d="M -5,1 Q -13,-1 -15,-5 Q -11,-6 -6,-2 Z" fill="#cc6333" stroke="#18222f" stroke-width="0.7"/><path d="M -13,-3.8 Q -15.5,-4.8 -14.5,-6.2 Q -12,-5.5 -11.5,-3.8 Z" fill="#f9f8f6"/><line x1="-4" y1="3" x2="-4.5" y2="8.5" stroke="#18222f" stroke-width="1.3" stroke-linecap="round"/><line x1="3" y1="3" x2="4" y2="8.5" stroke="#18222f" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="0" cy="1.2" rx="6.2" ry="3.4" fill="#cc6333" stroke="#18222f" stroke-width="0.8"/><polygon points="4,-2 10.5,-1.5 6,-5.5" fill="#d9713f" stroke="#18222f" stroke-width="0.8" stroke-linejoin="round"/><polygon points="4.5,-4.5 3.8,-8.5 6.8,-5.5" fill="#cc6333" stroke="#18222f" stroke-width="0.7"/><circle cx="7.2" cy="-2.6" r="0.7" fill="#18222f"/><circle cx="10.4" cy="-1.5" r="0.8" fill="#18222f"/></g>' +
        '<g class="map-interactive" data-map-hare="1" transform="translate(178, 636)" pointer-events="all"><circle r="16" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="2" rx="5.2" ry="3.8" fill="#ffffff" stroke="#334155" stroke-width="0.9"/><circle cx="4" cy="-1.2" r="2.8" fill="#ffffff" stroke="#334155" stroke-width="0.9"/><ellipse cx="3" cy="-5.8" rx="1.1" ry="3.2" fill="#ffffff" stroke="#334155" stroke-width="0.8" transform="rotate(-12 3 -5.8)"/><ellipse cx="5" cy="-5.5" rx="1.1" ry="3" fill="#ffffff" stroke="#334155" stroke-width="0.8" transform="rotate(10 5 -5.5)"/><circle cx="2.5" cy="-8.2" r="0.9" fill="#18222f"/><circle cx="5.4" cy="-7.8" r="0.9" fill="#18222f"/><circle cx="5.2" cy="-1.6" r="0.7" fill="#18222f"/><circle cx="-5.2" cy="1.8" r="1.5" fill="#ffffff" stroke="#334155" stroke-width="0.7"/></g>' +

        '<g class="map-interactive" data-map-kuma="1" transform="translate(1118, 898)" pointer-events="all"><circle r="20" fill="rgba(255,255,255,0.001)"/><ellipse cx="0" cy="4" rx="7.5" ry="6.5" fill="#8b693c" stroke="#18222f" stroke-width="0.9"/><circle cx="0" cy="-4.5" r="5" fill="#9c7744" stroke="#18222f" stroke-width="0.9"/><circle cx="-4.2" cy="-8.2" r="2" fill="#8b693c" stroke="#18222f" stroke-width="0.8"/><circle cx="4.2" cy="-8.2" r="2" fill="#8b693c" stroke="#18222f" stroke-width="0.8"/><ellipse cx="0" cy="-3.2" rx="2.4" ry="1.8" fill="#d9c198"/><circle cx="0" cy="-3.8" r="0.9" fill="#18222f"/><circle cx="-1.8" cy="-5.4" r="0.7" fill="#18222f"/><circle cx="1.8" cy="-5.4" r="0.7" fill="#18222f"/><path d="M 6,1 Q 11,-2 10,-6" fill="none" stroke="#8b693c" stroke-width="2.8" stroke-linecap="round"/></g>' +
        '<g class="map-interactive" data-map-shiki="1" transform="translate(1158, 902)" pointer-events="all"><circle class="shiki-pulse" cy="-12" r="22" fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="4.2"/><circle class="shiki-pulse-delay" cy="-12" r="22" fill="rgba(254,240,138,0.28)" stroke="#fef08a" stroke-width="3.4"/><g transform="translate(0, -12)"><rect x="-15" y="-6" width="30" height="20" rx="2" fill="#18222f" stroke="#f6f1e7" stroke-width="1.8"/><polygon points="-19,-5 0,-20 19,-5" fill="#fbbf24" stroke="#18222f" stroke-width="1.5"/><rect x="7" y="-17" width="4" height="8" fill="#fbbf24" stroke="#18222f" stroke-width="1"/><rect x="-9" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/><rect x="3" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/><rect x="-2.5" y="6" width="5" height="8" fill="#fbbf24"/></g><g transform="translate(0, 8)"><rect class="shiki-pill-glow" x="-74" y="0" width="148" height="28" rx="4" fill="#18222f" stroke="#f59e0b" stroke-width="2.4"/><text x="0" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#fef08a" font-family="var(--font-sans)">&#9733; Shiki Enclave</text></g></g>';

      commitViewBox();

      svgEl.querySelectorAll("[data-map-lift]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (stageEl.dataset.justDragged) return;
          e.stopPropagation();
          const lift = TRAIL_MAP_DATA.lifts.find((l) => l.id === el.getAttribute("data-map-lift"));
          if (lift) { state.selectedFeature = { kind: "lift", item: lift }; renderMap(); }
        });
      });

      svgEl.querySelectorAll("[data-map-trail]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (stageEl.dataset.justDragged) return;
          e.stopPropagation();
          const trail = TRAIL_MAP_DATA.trails.find((it) => it.id === el.getAttribute("data-map-trail"));
          if (trail) { state.selectedFeature = { kind: "trail", item: trail }; renderMap(); }
        });
      });

      [
        ["[data-map-shiki]", "shiki"],
        ["[data-map-boat]", "boat"],
        ["[data-map-hiker]", "hiker"],
        ["[data-map-skier]", "skier"],
        ["[data-map-kuma]", "kuma"],
        ["[data-map-plane]", "plane"],
        ["[data-map-kamoshika]", "kamoshika"],
        ["[data-map-fox]", "fox"],
        ["[data-map-hare]", "hare"],
      ].forEach(([sel, kind]) => {
        svgEl.querySelectorAll(sel).forEach((el) => {
          el.addEventListener("click", (e) => {
            if (stageEl.dataset.justDragged) return;
            e.stopPropagation();
            state.selectedFeature = { kind };
            renderMap();
          });
        });
      });

      svgEl.onclick = () => {
        if (stageEl.dataset.justDragged) return;
        if (state.selectedFeature) { state.selectedFeature = null; renderMap(); }
      };

      document.getElementById("map-legend-bar").innerHTML =
        '<div class="map-legend-items">' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#1f9d55;"></span>' + escapeHtml(t.diffLabels.beginner) + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#d93829;"></span>' + escapeHtml(t.diffLabels.intermediate) + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#18222f;border:1px solid #94a3b8;"></span>' + escapeHtml(t.diffLabels.advanced) + "</span>" +
        '<span class="legend-item"><span class="legend-swatch tree"></span>' + escapeHtml(t.diffLabels.tree) + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#16a34a;"></span>' + escapeHtml(t.legendOpenLift) + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="border-top:2px dashed #64748b;height:0;"></span>' + escapeHtml(t.legendClosedLift) + "</span>" +
        '<span class="legend-item"><span class="legend-swatch border"></span>' + escapeHtml(t.legendBorder) + "</span>" +
        '<span class="legend-item"><span class="legend-swatch shiki"></span>' + escapeHtml(t.legendShiki) + "</span>" +
        "</div>";

      renderInspector();
      notifyHeight();
    }

    async function loadStatuses() {
      try {
        const r = await fetch("/api/status");
        if (!r.ok) return;
        const j = await r.json();
        if (j && j.statuses) {
          state.statuses = j.statuses;
          renderMap();
        }
      } catch {}
    }

    applyStaticText();
    setViewPreset(state.viewPreset);
    renderMap();
    loadStatuses();
    setInterval(loadStatuses, 15 * 60 * 1000);
    window.addEventListener("resize", () => {
      commitViewBox();
      notifyHeight();
    });
  </script>
</body>
</html>`;
}
