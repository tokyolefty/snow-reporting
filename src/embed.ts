export function renderCommercialEmbedHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <title>Madarao &amp; Tangram Snow Forecast — Maison de Kuma</title>
  <meta name="description" content="Live Madarao Kogen and Tangram Ski Circus snow forecast, freezing level, and trail map provided by Maison de Kuma." />
  <style>
    :root {
      color-scheme: light;
      --bg: oklch(0.975 0.005 242);
      --surface: oklch(0.996 0.002 240);
      --surface-subtle: oklch(0.948 0.008 242);
      --surface-hover: oklch(0.928 0.012 242);
      --border: oklch(0.875 0.012 242);
      --border-strong: oklch(0.785 0.018 242);
      --ink: oklch(0.21 0.024 252);
      --ink-secondary: oklch(0.45 0.02 250);
      --ink-muted: oklch(0.58 0.016 248);
      --snow: oklch(0.49 0.16 248);
      --snow-deep: oklch(0.39 0.18 255);
      --snow-tint: oklch(0.93 0.032 246);
      --freeze: oklch(0.46 0.10 192);
      --freeze-tint: oklch(0.93 0.026 192);
      --warn: oklch(0.58 0.14 68);
      --warn-tint: oklch(0.94 0.038 72);
      --rain: oklch(0.54 0.16 28);
      --radius-sm: 6px;
      --radius-md: 10px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Yu Gothic UI", system-ui, sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    }

    :root[data-theme="dark"] {
      color-scheme: dark;
      --bg: oklch(0.165 0.016 250);
      --surface: oklch(0.21 0.018 250);
      --surface-subtle: oklch(0.25 0.02 248);
      --surface-hover: oklch(0.285 0.022 248);
      --border: oklch(0.32 0.02 248);
      --border-strong: oklch(0.42 0.024 248);
      --ink: oklch(0.94 0.008 240);
      --ink-secondary: oklch(0.75 0.014 244);
      --ink-muted: oklch(0.59 0.015 246);
      --snow: oklch(0.72 0.13 242);
      --snow-deep: oklch(0.79 0.14 238);
      --snow-tint: oklch(0.28 0.048 248);
      --freeze: oklch(0.72 0.095 190);
      --freeze-tint: oklch(0.27 0.035 192);
      --warn: oklch(0.77 0.13 74);
      --warn-tint: oklch(0.29 0.045 72);
      --rain: oklch(0.72 0.14 30);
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

    .wrap {
      max-width: 1180px;
      margin: 0 auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .head h1 {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 700;
      letter-spacing: -0.015em;
    }

    .sub {
      font-size: 0.78rem;
      color: var(--ink-muted);
    }

    .controls {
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

    .segmented button,
    .btn {
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--ink-secondary);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 5px 9px;
      border-radius: 4px;
      cursor: pointer;
      white-space: nowrap;
    }

    .segmented button:hover,
    .btn:hover {
      color: var(--ink);
      background: var(--surface-hover);
    }

    .segmented button[aria-pressed="true"] {
      background: var(--surface);
      color: var(--ink);
      border-color: var(--border);
    }

    .btn {
      background: var(--surface);
      border-color: var(--border);
      color: var(--ink);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px 16px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .card.active {
      border-color: var(--snow);
      box-shadow: 0 0 0 1px var(--snow);
    }

    .card-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }

    .card-top h2 {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 700;
    }

    .badge {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--surface-subtle);
      color: var(--ink-secondary);
    }

    .badge.powder {
      background: var(--snow-tint);
      color: var(--snow-deep);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .metric {
      background: var(--surface-subtle);
      border-radius: var(--radius-sm);
      padding: 8px 10px;
    }

    .metric.snow {
      background: var(--snow-tint);
    }

    .metric-label {
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--ink-secondary);
    }

    .metric-val {
      font-size: 1.35rem;
      font-weight: 750;
      line-height: 1.2;
    }

    .metric.snow .metric-val {
      color: var(--snow-deep);
    }

    .fl-row {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 5px 9px;
      border-radius: var(--radius-sm);
      background: var(--freeze-tint);
      color: var(--freeze);
    }

    .fl-row.warm {
      background: var(--warn-tint);
      color: var(--warn);
    }

    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      overflow: hidden;
    }

    .panel-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      border-bottom: 1px solid var(--border);
    }

    .panel-head h3 {
      margin: 0;
      font-size: 0.94rem;
      font-weight: 700;
    }

    .table-scroll {
      overflow-x: auto;
    }

    table.sf {
      width: 100%;
      border-collapse: collapse;
      min-width: 780px;
      font-size: 0.78rem;
    }

    table.sf th, table.sf td {
      padding: 6px 5px;
      text-align: center;
      border-right: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    table.sf tr:last-child td { border-bottom: none; }
    table.sf th:last-child, table.sf td:last-child { border-right: none; }

    table.sf .row-label {
      text-align: left;
      padding-left: 12px;
      width: 110px;
      min-width: 110px;
      font-weight: 600;
      color: var(--ink-secondary);
      background: var(--surface-subtle);
      position: sticky;
      left: 0;
    }

    .day-head {
      background: var(--surface-subtle);
      font-weight: 700;
      border-right: 2px solid var(--border-strong) !important;
      padding: 0 !important;
    }

    .day-head.expanded { background: var(--snow-tint); }
    .day-head-btn {
      width: 100%;
      border: none;
      background: transparent;
      color: inherit;
      font: inherit;
      padding: 7px 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
    }

    .day-end { border-right: 2px solid var(--border-strong) !important; }
    .slot-head { font-size: 0.72rem; color: var(--ink-muted); }
    .slot-head.is-3h { background: var(--snow-tint); color: var(--snow-deep); font-family: var(--font-mono); }

    .bar-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      height: 46px;
      gap: 2px;
    }

    .bar {
      width: 20px;
      border-radius: 3px 3px 1px 1px;
      background: var(--snow);
      min-height: 2px;
    }

    .snow-num { font-weight: 700; color: var(--snow-deep); }
    .zero { color: var(--ink-muted); }
    .rain { font-weight: 700; color: var(--rain); }
    .fl-cold { color: var(--freeze); font-weight: 600; }
    .fl-warm { color: var(--warn); background: var(--warn-tint); font-weight: 600; }

    .obs-strip {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
      padding: 10px 14px;
    }

    .obs-cell {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .obs-title { font-weight: 700; font-size: 0.82rem; }
    .obs-meta { font-size: 0.72rem; color: var(--ink-muted); }
    .obs-vals { font-size: 0.86rem; font-weight: 700; }

    .map-box {
      width: 100%;
      height: 420px;
      border: 0;
      display: block;
    }

    .foot {
      font-size: 0.72rem;
      color: var(--ink-muted);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px;
    }

    .foot a { color: var(--ink-secondary); text-decoration: none; border-bottom: 1px solid var(--border); }

    @media (max-width: 760px) {
      .cards { grid-template-columns: 1fr; }
      .obs-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="head">
      <div>
        <h1 id="title">Madarao &amp; Tangram Snow Forecast</h1>
        <div class="sub" id="updated-sub">Loading live snow forecast...</div>
      </div>
      <div class="controls">
        <div class="segmented" id="lang-btns">
          <button type="button" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" data-lang="ja" aria-pressed="false">日本語</button>
        </div>
        <div class="segmented" id="unit-btns">
          <button type="button" data-temp-unit="C" aria-pressed="true">&deg;C</button>
          <button type="button" data-temp-unit="F" aria-pressed="false">&deg;F</button>
        </div>
        <div class="segmented" id="slr-btns">
          <button type="button" data-slr="madapow" aria-pressed="true">Madapow SLR</button>
          <button type="button" data-slr="conservative" aria-pressed="false">8:1 Base</button>
        </div>
      </div>
    </div>

    <div class="cards" id="cards"></div>
    <div class="panel" id="detail"></div>
    <div class="panel" id="obs-panel" style="display:none;"></div>
    <div class="panel" id="map-panel" style="display:none;">
      <div class="panel-head">
        <h3 id="map-heading">Mt. Madarao &amp; Tangram Trail Map</h3>
        <a class="btn" href="/embed/trail-map" target="_blank" rel="noreferrer" id="map-full-link">Open Full Map &#8599;</a>
      </div>
      <iframe
        id="trail-iframe"
        class="map-box"
        style="height: 680px;"
        title="Madarao and Tangram Interactive Trail Map"
        loading="lazy"
        src="/embed/trail-map"
      ></iframe>
    </div>

    <div class="foot" id="footer">
      <span>Curated by <a href="https://maisondekuma.com" target="_blank" rel="noopener">Maison de Kuma</a> &middot; Weather forecast from <a href="https://www.ecmwf.int/en/forecasts/datasets/open-data" target="_blank" rel="noreferrer">ECMWF Open Data</a> (CC BY 4.0) &amp; NOAA GFS &middot; Observations by Japan Meteorological Agency.</span>
    </div>
  </div>

  <script>
    const params = new URLSearchParams(window.location.search);
    if (params.get("theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    if (params.get("bg") === "transparent") {
      document.documentElement.setAttribute("data-bg", "transparent");
    }

    const TEXT = {
      en: {
        title: "Madarao & Tangram Snow Forecast",
        updated: "Updated",
        slrM: "Madapow SLR",
        slrC: "8:1 Base",
        n24: "Next 24h",
        n72: "Next 72h",
        n7d: "7 Days",
        top: "Top",
        mid: "Mid",
        base: "Base",
        custom: "Chalet",
        snowBase: "Snow to base",
        snowHigh: "Snow line above base",
        tap3h: "Tap any day for 3-hour view",
        official: "Official Lifts & Trails",
        metric: "Metric",
        snow: "Snow (cm)",
        rain: "Rain (mm)",
        temp: "Temp Max/Min",
        fl: "Freeze Lvl (m)",
        wind: "Wind (km/h)",
        slots: { AM: "AM", PM: "PM", Night: "Night" },
        days: { Sun: "Sun", Mon: "Mon", Tue: "Tue", Wed: "Wed", Thu: "Thu", Fri: "Fri", Sat: "Sat" },
        obsHead: "Nearby Live Snow Depth (JMA AMeDAS)",
        mapHead: "Mt. Madarao & Tangram Trail Map",
        openMap: "Open Full Map",
        credit:
          'Curated by <a href="https://maisondekuma.com" target="_blank" rel="noopener">Maison de Kuma</a> &middot; Weather forecast from <a href="https://www.ecmwf.int/en/forecasts/datasets/open-data" target="_blank" rel="noreferrer">ECMWF Open Data</a> (CC BY 4.0) &amp; NOAA GFS &middot; Observations by Japan Meteorological Agency &middot; Trail map by <a href="https://openskimap.org" target="_blank" rel="noreferrer">OpenSkiMap</a> / OpenStreetMap.',
      },
      ja: {
        title: "斑尾高原・タングラム 雪予報",
        updated: "更新",
        slrM: "マダパウ換算",
        slrC: "標準 8:1",
        n24: "24時間",
        n72: "72時間",
        n7d: "7日間",
        top: "山頂",
        mid: "中腹",
        base: "山麓",
        custom: "宿標高",
        snowBase: "山麓まで雪",
        snowHigh: "雪線は山麓より上",
        tap3h: "日付タップで3時間詳細",
        official: "公式リフト・コース",
        metric: "項目",
        snow: "降雪 (cm)",
        rain: "降雨 (mm)",
        temp: "気温 最高/最低",
        fl: "0℃高度 (m)",
        wind: "風速 (km/h)",
        slots: { AM: "午前", PM: "午後", Night: "夜間" },
        days: { Sun: "日", Mon: "月", Tue: "火", Wed: "水", Thu: "木", Fri: "金", Sat: "土" },
        obsHead: "周辺の積雪深・気温実況（気象庁アメダス）",
        mapHead: "斑尾高原・タングラム コースマップ",
        openMap: "全画面で開く",
        credit:
          '提供：<a href="https://maisondekuma.com" target="_blank" rel="noopener">メゾン・ド・クマ（Maison de Kuma）</a>・天気予報：<a href="https://www.ecmwf.int/en/forecasts/datasets/open-data" target="_blank" rel="noreferrer">ECMWF Open Data</a>（CC BY 4.0）および NOAA GFS・実況：気象庁アメダス・コースマップ：<a href="https://openskimap.org" target="_blank" rel="noreferrer">OpenSkiMap</a> / OpenStreetMap',
      },
    };

    const seasonParam = (params.get("season") || "").toLowerCase();
    function isGreenSeason() {
      if (seasonParam === "green") return true;
      if (seasonParam === "winter") return false;
      const nowJst = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
      const md = (nowJst.getMonth() + 1) * 100 + nowJst.getDate();
      return md >= 411 && md <= 1124;
    }

    const state = {
      lang: params.get("lang") === "ja" ? "ja" : "en",
      tempUnit: (params.get("unit") || "").toUpperCase() === "F" ? "F" : "C",
      slr: params.get("slr") === "conservative" ? "conservative" : "madapow",
      selectedId: params.get("resort") || "madarao",
      band: params.get("band") || "mid",
      elevation: params.get("elevation") ? Number(params.get("elevation")) : null,
      showMap: params.get("map") !== "0",
      expanded: new Set(),
      payload: null,
    };

    if (state.showMap) {
      document.getElementById("map-panel").style.display = "block";
    }

    const tr = () => TEXT[state.lang];
    const fmtCm = (v) => (v < 0.5 ? "0" : v < 10 ? v.toFixed(1).replace(/\\.0$/, "") : String(Math.round(v)));
    const fmtT = (v, compact = false) => {
      if (v === null || v === undefined) return "n/a";
      if (state.tempUnit === "F") {
        return Math.round((v * 9) / 5 + 32) + (compact ? "°" : "°F");
      }
      const r = Math.round(v);
      return (r > 0 ? "+" : "") + r + (compact ? "°" : "°C");
    };
    const sv = (o, k) => (state.slr === "conservative" && typeof o[k + "Conservative"] === "number" ? o[k + "Conservative"] : o[k] ?? 0);

    function notifyHeight() {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type: "madarao-snow-height", height: document.documentElement.scrollHeight },
          "*"
        );
      }
    }

    document.querySelectorAll("#lang-btns button").forEach((b) => {
      b.addEventListener("click", () => {
        state.lang = b.getAttribute("data-lang");
        render();
      });
    });

    document.querySelectorAll("#unit-btns button").forEach((b) => {
      b.addEventListener("click", () => {
        state.tempUnit = b.getAttribute("data-temp-unit") === "F" ? "F" : "C";
        render();
      });
    });

    document.querySelectorAll("#slr-btns button").forEach((b) => {
      b.addEventListener("click", () => {
        state.slr = b.getAttribute("data-slr");
        render();
      });
    });

    function render() {
      const t = tr();
      const green = isGreenSeason();
      const isJa = state.lang === "ja";
      document.documentElement.lang = state.lang;
      document.getElementById("title").textContent = green
        ? isJa ? "斑尾高原・野尻湖 グリーンシーズン天気予報" : "Madarao & Lake Nojiri Weather Forecast"
        : t.title;
      document.getElementById("slr-btns").style.display = green ? "none" : "inline-flex";
      document.querySelector('[data-slr="madapow"]').textContent = t.slrM;
      document.querySelector('[data-slr="conservative"]').textContent = t.slrC;
      document.querySelectorAll("#lang-btns button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang))
      );
      document.querySelectorAll("#unit-btns button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.getAttribute("data-temp-unit") === state.tempUnit))
      );
      document.querySelectorAll("#slr-btns button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.getAttribute("data-slr") === state.slr))
      );
      document.getElementById("map-heading").textContent = green
        ? isJa ? "斑尾山・タングラム・野尻湖 アウトドアマップ" : "Mt. Madarao, Tangram & Lake Nojiri Map"
        : t.mapHead;
      const mapUrl =
        "/embed/trail-map?lang=" +
        state.lang +
        (params.get("theme") === "dark" ? "&theme=dark" : "") +
        (seasonParam === "green" || seasonParam === "winter" ? "&season=" + seasonParam : "");
      const trailIframe = document.getElementById("trail-iframe");
      if (trailIframe && trailIframe.getAttribute("src") !== mapUrl) {
        trailIframe.setAttribute("src", mapUrl);
      }
      document.getElementById("map-full-link").href = mapUrl;
      document.getElementById("map-full-link").innerHTML = t.openMap + " &#8599;";
      document.getElementById("footer").innerHTML = "<span>" + t.credit + "</span>";

      if (!state.payload) return;
      const dt = new Date(state.payload.generatedAt);
      const hm = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(dt);
      document.getElementById("updated-sub").textContent = t.updated + " " + hm + " JST";

      const cardsEl = document.getElementById("cards");
      cardsEl.innerHTML = state.payload.resorts
        .map((rf) => {
          const mid = rf.bands.mid;
          const top = rf.bands.top;
          const base = rf.bands.base;
          const name = isJa ? rf.resort.japaneseName : rf.resort.shortName;
          if (green) {
            const r24 = mid.totals?.next24hRainMm ?? 0;
            const r72 = mid.totals?.next72hRainMm ?? 0;
            const wind = Math.round(mid.current.windKmh || 0);
            const greenName = rf.resort.id === "tangram"
              ? isJa ? "タングラム・野尻湖" : "Tangram & Lake Nojiri"
              : isJa ? "斑尾高原" : "Mt. Madarao";
            return (
              '<div class="card ' + (rf.resort.id === state.selectedId ? "active" : "") + '" data-id="' + rf.resort.id + '">' +
              '<div class="card-top"><h2>' + greenName + '</h2><span class="badge num">' + fmtT(mid.current.tempC) + " / " + fmtT(base.current.tempC) + "</span></div>" +
              '<div class="metrics">' +
              '<div class="metric"><div class="metric-label">' + (isJa ? "24h降水" : "24h Rain") + '</div><div class="metric-val num">' + r24.toFixed(1) + " mm</div></div>" +
              '<div class="metric"><div class="metric-label">' + (isJa ? "72h降水" : "72h Rain") + '</div><div class="metric-val num">' + r72.toFixed(1) + " mm</div></div>" +
              '<div class="metric"><div class="metric-label">' + (isJa ? "風速" : "Wind") + '</div><div class="metric-val num">' + wind + " km/h</div></div>" +
              "</div>" +
              '<div class="fl-row"><span>' + (isJa ? "釣り・ハイク・サイクリング" : "Fishing · Hiking · Cycling") + '</span><span class="num">' + mid.elevationM + "m</span></div>" +
              "</div>"
            );
          }
          const s24 = sv(mid.totals, "next24hSnowCm");
          const s72 = sv(mid.totals, "next72hSnowCm");
          const s7d = sv(mid.totals, "next7dSnowCm");
          const cold = mid.current.snowLineM <= base.elevationM;
          return (
            '<div class="card ' + (rf.resort.id === state.selectedId ? "active" : "") + '" data-id="' + rf.resort.id + '">' +
            '<div class="card-top"><h2>' + name + '</h2><span class="badge num">' + fmtT(top.current.tempC) + " / " + fmtT(base.current.tempC) + "</span></div>" +
            '<div class="metrics">' +
            '<div class="metric ' + (s24 >= 5 ? "snow" : "") + '"><div class="metric-label">' + t.n24 + '</div><div class="metric-val num">' + fmtCm(s24) + " cm</div></div>" +
            '<div class="metric ' + (s72 >= 15 ? "snow" : "") + '"><div class="metric-label">' + t.n72 + '</div><div class="metric-val num">' + fmtCm(s72) + " cm</div></div>" +
            '<div class="metric"><div class="metric-label">' + t.n7d + '</div><div class="metric-val num">' + fmtCm(s7d) + " cm</div></div>" +
            "</div>" +
            '<div class="fl-row ' + (cold ? "" : "warm") + '"><span>' + (cold ? t.snowBase : t.snowHigh) + '</span><span class="num">' + (state.tempUnit === "F" ? "32°F " : "0°C ") + mid.current.freezingLevelM + "m</span></div>" +
            "</div>"
          );
        })
        .join("");

      cardsEl.querySelectorAll("[data-id]").forEach((c) => {
        c.addEventListener("click", () => {
          state.selectedId = c.getAttribute("data-id");
          render();
        });
      });

      const active =
        state.payload.resorts.find((r) => r.resort.id === state.selectedId) ||
        state.payload.resorts[0];
      if (active) renderDetail(active);
      renderObs();
      requestAnimationFrame(notifyHeight);
    }

    function renderDetail(rf) {
      const t = tr();
      const green = isGreenSeason();
      const bands = green ? ["mid", "base"] : ["top", "mid", "base"];
      if (!green && rf.bands.custom) bands.push("custom");
      if (!bands.includes(state.band)) state.band = "mid";

      const band = rf.bands[state.band];
      const days = band.days.slice(0, 6);
      const colsByDay = days.map((d) => {
        const exp = state.expanded.has(d.date) && d.threeHourly?.length > 0;
        const slots = exp ? d.threeHourly : d.periods;
        return {
          d,
          exp,
          slots: slots.map((p, i) => ({
            ...p,
            is3h: exp,
            slotText: exp ? p.label : t.slots[p.slot] || p.slot,
            end: i === slots.length - 1,
          })),
        };
      });
      const flat = colsByDay.flatMap((x) => x.slots);
      const maxS = Math.max(10, ...flat.map((p) => sv(p, "snowCm")));
      const bLabels = { top: t.top, mid: t.mid, base: t.base, custom: t.custom };

      const detailEl = document.getElementById("detail");
      detailEl.innerHTML =
        '<div class="panel-head">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
        "<h3>" + (state.lang === "ja" ? rf.resort.japaneseName : rf.resort.name) + "</h3>" +
        '<div class="segmented">' +
        bands
          .map(
            (k) =>
              '<button type="button" data-band="' + k + '" aria-pressed="' + String(k === state.band) + '">' +
              bLabels[k] + " " + rf.bands[k].elevationM + "m</button>"
          )
          .join("") +
        "</div>" +
        "</div>" +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<span class="sub">' + t.tap3h + "</span>" +
        '<a class="btn" href="' + rf.resort.officialStatusUrl + '" target="_blank" rel="noreferrer">' + t.official + " &#8599;</a>" +
        "</div>" +
        "</div>" +
        '<div class="table-scroll"><table class="sf"><thead>' +
        '<tr><th class="row-label" rowspan="2">' + t.metric + "</th>" +
        colsByDay
          .map(({ d, exp, slots }) => {
            const ds = sv(d, "snowCm");
            const dr = d.rainMm || 0;
            const dow = t.days[d.dayOfWeek] || d.dayOfWeek;
            const dl = state.lang === "ja" ? Number(d.date.slice(5, 7)) + "/" + Number(d.date.slice(8, 10)) + "(" + dow + ")" : dow + " " + d.date.slice(5);
            return (
              '<th colspan="' + slots.length + '" class="day-head ' + (exp ? "expanded" : "") + '">' +
              '<button type="button" class="day-head-btn" data-day="' + d.date + '">' +
              dl +
              (green
                ? dr >= 1 ? ' <span class="rain num">' + dr.toFixed(0) + "mm</span>" : ""
                : ds >= 1 ? ' <span class="snow-num num">' + fmtCm(ds) + "cm</span>" : "") +
              (exp ? " &#9662;" : " &#9656;") + "</button></th>"
            );
          })
          .join("") +
        "</tr><tr>" +
        flat.map((p) => '<th class="slot-head ' + (p.is3h ? "is-3h " : "") + (p.end ? "day-end" : "") + '">' + p.slotText + "</th>").join("") +
        "</tr></thead><tbody>" +
        (green
          ? ""
          : '<tr><td class="row-label">' + t.snow + "</td>" +
            flat
              .map((p) => {
                const s = sv(p, "snowCm");
                const h = s >= 0.5 ? Math.max(4, Math.round((s / maxS) * 28)) : 0;
                return '<td class="' + (p.end ? "day-end" : "") + '"><div class="bar-wrap">' + (s >= 0.5 ? '<span class="snow-num num">' + fmtCm(s) + '</span><div class="bar" style="height:' + h + 'px;"></div>' : '<span class="zero">0</span>') + "</div></td>";
              })
              .join("") +
            "</tr>") +
        '<tr><td class="row-label">' + t.rain + "</td>" +
        flat.map((p) => '<td class="num ' + (p.end ? "day-end" : "") + '">' + (p.rainMm >= 0.5 ? '<span class="rain">' + p.rainMm.toFixed(1) + "</span>" : '<span class="zero">0</span>') + "</td>").join("") +
        "</tr>" +
        '<tr><td class="row-label">' + t.temp + " (°" + state.tempUnit + ")</td>" +
        flat.map((p) => '<td class="num ' + (p.end ? "day-end" : "") + '"><strong>' + fmtT(p.tempMaxC, true) + '</strong><div class="zero">' + fmtT(p.tempMinC, true) + "</div></td>").join("") +
        "</tr>" +
        (green
          ? ""
          : '<tr><td class="row-label">' + t.fl + "</td>" +
            flat.map((p) => '<td class="num ' + (p.snowLineMaxM > band.elevationM ? "fl-warm" : "fl-cold") + " " + (p.end ? "day-end" : "") + '">' + p.freezingLevelMaxM + "</td>").join("") +
            "</tr>") +
        '<tr><td class="row-label">' + t.wind + "</td>" +
        flat.map((p) => '<td class="num ' + (p.end ? "day-end" : "") + '">' + Math.round(p.windAvgKmh) + "</td>").join("") +
        "</tr></tbody></table></div>";

      detailEl.querySelectorAll("[data-band]").forEach((b) => {
        b.addEventListener("click", () => {
          state.band = b.getAttribute("data-band");
          renderDetail(rf);
        });
      });
      detailEl.querySelectorAll("[data-day]").forEach((b) => {
        b.addEventListener("click", () => {
          const d = b.getAttribute("data-day");
          if (state.expanded.has(d)) state.expanded.delete(d);
          else state.expanded.add(d);
          renderDetail(rf);
          requestAnimationFrame(notifyHeight);
        });
      });
    }

    function renderObs() {
      const obs = state.payload?.observations || [];
      const panel = document.getElementById("obs-panel");
      if (!obs.length) {
        panel.style.display = "none";
        return;
      }
      panel.style.display = "block";
      const t = tr();
      const green = isGreenSeason();
      panel.innerHTML =
        '<div class="panel-head"><h3>' + (green ? (state.lang === "ja" ? "周辺の気温実況（気象庁アメダス）" : "Nearby Live Valley Temps (JMA AMeDAS)") : t.obsHead) + "</h3></div>" +
        '<div class="obs-strip">' +
        obs
          .map(
            (s) =>
              '<div class="obs-cell"><div class="obs-title">' +
              (state.lang === "ja" ? s.japaneseName : s.name) +
              '</div><div class="obs-meta">' + s.elevationM + " m</div>" +
              '<div class="obs-vals num">' + fmtT(s.tempC) +
              (green
                ? (s.windKmh !== null ? " &middot; " + Math.round(s.windKmh) + " km/h" : "")
                : ' &middot; <span style="color:var(--snow-deep);">' + (s.snowDepthCm !== null ? s.snowDepthCm + " cm" : "n/a") + "</span>") +
              "</div></div>"
          )
          .join("") +
        "</div>";
    }

    async function load() {
      const u = new URL("/api/commercial/forecast", window.location.origin);
      u.searchParams.set("resorts", params.get("resorts") || "madarao,tangram");
      if (state.elevation) u.searchParams.set("elevation", String(state.elevation));
      const r = await fetch(u.toString());
      state.payload = await r.json();
      render();
    }

    load();
    setInterval(load, 30 * 60 * 1000);
  </script>
</body>
</html>`;
}
