export function renderDashboardHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="theme-color" content="#2563a6" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/favicon.svg" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <title>Japan Snow</title>
  <style>
    :root {
      color-scheme: light;
      /* Alpine Paper (Daylight chalet viewing) */
      --bg: oklch(0.968 0.006 242);
      --surface: oklch(0.993 0.002 240);
      --surface-subtle: oklch(0.945 0.009 242);
      --surface-hover: oklch(0.925 0.013 242);
      --border: oklch(0.87 0.012 242);
      --border-strong: oklch(0.78 0.018 242);

      --ink: oklch(0.21 0.024 252);
      --ink-secondary: oklch(0.45 0.02 250);
      --ink-muted: oklch(0.58 0.016 248);

      /* Data-viz & semantic roles */
      --snow: oklch(0.49 0.16 248);
      --snow-deep: oklch(0.39 0.18 255);
      --snow-tint: oklch(0.93 0.032 246);
      --snow-tint-strong: oklch(0.88 0.055 247);

      --freeze: oklch(0.46 0.10 192);
      --freeze-tint: oklch(0.93 0.026 192);

      --warn: oklch(0.58 0.14 68);
      --warn-tint: oklch(0.94 0.038 72);

      --rain: oklch(0.54 0.16 28);
      --rain-tint: oklch(0.94 0.032 28);

      --radius-sm: 6px;
      --radius-md: 10px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Noto Sans JP", system-ui, sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    }

    :root[data-theme="dark"] {
      color-scheme: dark;
      /* Timber Evening (Low-glare night viewing) */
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
      --snow-tint-strong: oklch(0.34 0.075 248);

      --freeze: oklch(0.72 0.095 190);
      --freeze-tint: oklch(0.27 0.035 192);

      --warn: oklch(0.77 0.13 74);
      --warn-tint: oklch(0.29 0.045 72);

      --rain: oklch(0.72 0.14 30);
      --rain-tint: oklch(0.29 0.045 30);
    }

    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--font-sans);
      font-size: 15px;
      line-height: 1.45;
      -webkit-font-smoothing: antialiased;
    }

    .num {
      font-variant-numeric: tabular-nums;
    }

    .shell {
      max-width: 1480px;
      margin: 0 auto;
      padding: 18px 22px 28px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    /* Top utility bar */
    .topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border);
    }

    .brand {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .brand h1 {
      margin: 0;
      font-size: 1.35rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--ink);
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-sub {
      font-size: 0.85rem;
      color: var(--ink-secondary);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }

    .dot-live {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: var(--freeze);
      display: inline-block;
      margin-right: 5px;
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .clock-pill {
      font-family: var(--font-mono);
      font-size: 0.88rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: var(--radius-sm);
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--ink);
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
      font-size: 0.82rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 160ms ease-out, color 160ms ease-out, border-color 160ms ease-out;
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
    }

    .btn:focus-visible,
    .segmented button:focus-visible,
    .elev-input:focus-visible,
    .search-input:focus-visible {
      outline: 2px solid var(--snow);
      outline-offset: 2px;
    }

    .elev-control {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 4px 8px;
      font-size: 0.82rem;
      color: var(--ink-secondary);
    }

    .elev-input {
      width: 62px;
      border: none;
      background: transparent;
      color: var(--ink);
      font-family: var(--font-mono);
      font-size: 0.84rem;
      font-weight: 600;
      text-align: right;
    }

    /* Alert ribbon */
    .alert-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 14px;
      border-radius: var(--radius-md);
      background: var(--snow-tint);
      border: 1px solid var(--snow-tint-strong);
      color: var(--ink);
      font-size: 0.92rem;
      font-weight: 600;
    }

    .alert-bar.quiet {
      background: var(--surface);
      border-color: var(--border);
      font-weight: 500;
      color: var(--ink-secondary);
    }

    .alert-tag {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 3px 7px;
      border-radius: 4px;
      background: var(--snow);
      color: oklch(0.99 0.002 240);
      white-space: nowrap;
    }

    .alert-bar.quiet .alert-tag {
      background: var(--surface-subtle);
      color: var(--ink-secondary);
    }

    .leader-link {
      appearance: none;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 999px;
      cursor: pointer;
      transition: border-color 150ms ease-out, background-color 150ms ease-out;
    }

    .leader-link:hover {
      border-color: var(--snow);
      background: var(--surface-hover);
    }

    /* Home mountain twin panels (Madarao + Tangram) */
    .home-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }

    .mountain-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 16px 18px;
      cursor: pointer;
      transition: border-color 160ms ease-out, background-color 160ms ease-out;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .mountain-panel:hover {
      border-color: var(--border-strong);
    }

    .mountain-panel.active {
      border-color: var(--snow);
      box-shadow: 0 0 0 1px var(--snow);
    }

    .mp-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    .mp-title {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mp-title h2 {
      margin: 0;
      font-size: 1.18rem;
      font-weight: 700;
      letter-spacing: -0.015em;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .mp-jp {
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--ink-muted);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      font-size: 0.76rem;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 999px;
      background: var(--surface-subtle);
      color: var(--ink-secondary);
      white-space: nowrap;
    }

    .badge.powder {
      background: var(--snow-tint);
      color: var(--snow-deep);
    }

    .badge.warn {
      background: var(--warn-tint);
      color: var(--warn);
    }

    .badge.rain {
      background: var(--rain-tint);
      color: var(--rain);
    }

    .mp-body {
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 16px;
      align-items: stretch;
    }

    .totals-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .total-cell {
      padding: 10px 11px;
      border-radius: var(--radius-sm);
      background: var(--surface-subtle);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .total-cell.has-snow {
      background: var(--snow-tint);
    }

    .total-label {
      font-size: 0.74rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--ink-secondary);
    }

    .total-val {
      font-size: 1.55rem;
      font-weight: 750;
      letter-spacing: -0.025em;
      color: var(--ink);
      line-height: 1.15;
    }

    .total-cell.has-snow .total-val {
      color: var(--snow-deep);
    }

    .total-sub {
      font-size: 0.74rem;
      color: var(--ink-muted);
    }

    /* Elevation stack table inside home panel */
    .elev-stack {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      overflow: hidden;
      font-size: 0.84rem;
    }

    .elev-row {
      display: grid;
      grid-template-columns: 74px 1fr 52px 62px;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-bottom: 1px solid var(--border);
    }

    .elev-row:last-child {
      border-bottom: none;
    }

    .elev-name {
      font-weight: 600;
      color: var(--ink);
    }

    .elev-m {
      color: var(--ink-muted);
      font-size: 0.78rem;
    }

    .elev-temp {
      font-weight: 700;
      text-align: right;
    }

    .elev-wind {
      text-align: right;
      color: var(--ink-secondary);
      font-size: 0.78rem;
    }

    .fl-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 10px;
      border-radius: var(--radius-sm);
      background: var(--freeze-tint);
      color: var(--freeze);
      font-size: 0.81rem;
      font-weight: 600;
    }

    .fl-strip.high {
      background: var(--warn-tint);
      color: var(--warn);
    }

    .ops-mini {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid var(--border);
      font-size: 0.79rem;
      color: var(--ink-secondary);
    }

    .ops-mini-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.72rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--surface-subtle);
      color: var(--ink-secondary);
      white-space: nowrap;
    }

    .status-pill.open {
      background: var(--freeze-tint);
      color: var(--freeze);
    }

    .status-pill.partial,
    .status-pill.standby {
      background: var(--warn-tint);
      color: var(--warn);
    }

    .status-pill.closed {
      background: var(--surface-subtle);
      color: var(--ink-muted);
    }

    .groom-tag {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--surface-subtle);
      color: var(--ink-secondary);
      white-space: nowrap;
    }

    .groom-tag.tree-run,
    .groom-tag.ungroomed {
      background: var(--snow-tint);
      color: var(--snow-deep);
    }

    /* Live Lifts & Trails panel */
    .ops-body {
      padding: 14px 18px 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .ops-notice {
      padding: 9px 12px;
      border-radius: var(--radius-sm);
      background: var(--warn-tint);
      color: var(--warn);
      font-size: 0.83rem;
      font-weight: 600;
      line-height: 1.5;
    }

    .ops-columns {
      display: grid;
      grid-template-columns: 1fr 1.65fr;
      gap: 16px;
      align-items: start;
    }

    .ops-subhead {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }

    .ops-subhead h4 {
      margin: 0;
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ink-secondary);
    }

    .ops-list {
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      overflow: hidden;
    }

    .ops-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 7px 11px;
      border-bottom: 1px solid var(--border);
      font-size: 0.83rem;
    }

    .ops-item:last-child {
      border-bottom: none;
    }

    .ops-item-name {
      font-weight: 600;
      color: var(--ink);
    }

    .ops-item-sub {
      font-size: 0.74rem;
      color: var(--ink-muted);
    }

    .ops-item-right {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .trail-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      overflow: hidden;
    }

    .trail-grid .ops-item {
      border-right: 1px solid var(--border);
    }

    .trail-grid .ops-item:nth-child(2n) {
      border-right: none;
    }

    .status-link-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      text-decoration: none;
      font-size: 0.8rem;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 4px;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--ink);
    }

    .status-link-btn:hover {
      background: var(--surface-hover);
      border-color: var(--snow);
    }

    /* Detailed Snow-Forecast 6-day section */
    .section-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      overflow: hidden;
    }

    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 13px 18px;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
    }

    .section-head h3 {
      margin: 0;
      font-size: 1.02rem;
      font-weight: 700;
      letter-spacing: -0.01em;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .region-pill {
      font-size: 0.74rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--surface-subtle);
      color: var(--ink-secondary);
      border: 1px solid var(--border);
    }

    .model-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      font-size: 0.8rem;
      color: var(--ink-secondary);
    }

    .model-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 8px;
      border-radius: 4px;
      background: var(--surface-subtle);
      font-weight: 500;
    }

    .model-chip strong {
      color: var(--ink);
      font-weight: 700;
    }

    .table-scroll {
      overflow-x: auto;
    }

    table.sf-grid {
      width: 100%;
      border-collapse: collapse;
      min-width: 920px;
      font-size: 0.82rem;
    }

    table.sf-grid th,
    table.sf-grid td {
      padding: 7px 6px;
      text-align: center;
      border-right: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    table.sf-grid th:last-child,
    table.sf-grid td:last-child {
      border-right: none;
    }

    table.sf-grid tr:last-child td {
      border-bottom: none;
    }

    table.sf-grid th.row-label,
    table.sf-grid td.row-label {
      text-align: left;
      padding-left: 14px;
      padding-right: 12px;
      width: 124px;
      min-width: 124px;
      font-weight: 600;
      color: var(--ink-secondary);
      background: var(--surface-subtle);
      position: sticky;
      left: 0;
      z-index: 1;
    }

    .day-head {
      background: var(--surface-subtle);
      font-weight: 700;
      color: var(--ink);
      border-right: 2px solid var(--border-strong) !important;
      padding: 0 !important;
    }

    .day-head-btn {
      appearance: none;
      width: 100%;
      border: none;
      background: transparent;
      color: inherit;
      font: inherit;
      padding: 8px 8px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: background-color 140ms ease-out;
    }

    .day-head-btn:hover {
      background: var(--surface-hover);
    }

    .day-head.expanded {
      background: var(--snow-tint);
    }

    .day-caret {
      font-size: 0.72rem;
      color: var(--ink-muted);
    }

    .day-head.expanded .day-caret {
      color: var(--snow-deep);
    }

    .slot-head.is-3h {
      background: var(--snow-tint);
      color: var(--snow-deep);
      font-family: var(--font-mono);
      font-size: 0.71rem;
    }

    .day-end {
      border-right: 2px solid var(--border-strong) !important;
    }

    .slot-head {
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--ink-muted);
      background: var(--surface);
    }

    /* Live weather & trail map panel */
    .map-frame-wrap {
      position: relative;
      width: 100%;
      height: 440px;
      background: var(--surface-subtle);
    }

    .map-frame-wrap.trail-mode {
      height: 520px;
    }

    .map-frame-wrap.collapsed {
      display: none;
    }

    .map-frame {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }

    .map-frame.hidden {
      display: none;
    }

    .map-hint {
      font-size: 0.78rem;
      color: var(--ink-muted);
    }

    .snow-bar-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      height: 54px;
      gap: 3px;
    }

    .snow-bar {
      width: 24px;
      border-radius: 3px 3px 1px 1px;
      background: var(--snow);
      min-height: 2px;
    }

    .snow-bar.heavy {
      background: var(--snow-deep);
    }

    .snow-num {
      font-weight: 700;
      font-size: 0.86rem;
      color: var(--snow-deep);
    }

    .snow-zero {
      color: var(--ink-muted);
      font-size: 0.78rem;
    }

    .rain-num {
      font-weight: 700;
      color: var(--rain);
    }

    .fl-cell {
      font-weight: 600;
    }

    .fl-cell.cold {
      color: var(--freeze);
    }

    .fl-cell.warm {
      color: var(--warn);
      background: var(--warn-tint);
    }

    .wind-cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1px;
      line-height: 1.15;
    }

    .wind-arrow {
      display: inline-block;
      font-size: 0.9rem;
      color: var(--ink-secondary);
    }

    .cond-cell {
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--ink-secondary);
      line-height: 1.2;
    }

    /* Resort filter toolbar */
    .filter-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--border);
      background: var(--surface-subtle);
    }

    .toolbar-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .search-box {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .search-input {
      width: 190px;
      padding: 6px 28px 6px 10px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      font-family: inherit;
      font-size: 0.84rem;
    }

    .search-input::placeholder {
      color: var(--ink-muted);
    }

    .search-clear {
      position: absolute;
      right: 5px;
      appearance: none;
      border: none;
      background: transparent;
      color: var(--ink-muted);
      font-size: 1rem;
      line-height: 1;
      padding: 2px 5px;
      cursor: pointer;
      display: none;
    }

    .search-clear.visible {
      display: inline-block;
    }

    .search-clear:hover {
      color: var(--ink);
    }

    /* Bottom split: Japan resorts + Live AMeDAS */
    .lower-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 16px;
      align-items: start;
    }

    table.area-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.87rem;
    }

    table.area-table th {
      text-align: left;
      font-size: 0.74rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--ink-muted);
      padding: 9px 12px;
      border-bottom: 1px solid var(--border);
      background: var(--surface-subtle);
    }

    table.area-table th.num-col,
    table.area-table td.num-col {
      text-align: right;
    }

    table.area-table td {
      padding: 11px 12px;
      border-bottom: 1px solid var(--border);
    }

    table.area-table tbody tr {
      cursor: pointer;
      transition: background-color 140ms ease-out;
    }

    table.area-table tbody tr:hover {
      background: var(--surface-hover);
    }

    table.area-table tbody tr.selected {
      background: var(--snow-tint);
    }

    table.area-table tbody tr:last-child td {
      border-bottom: none;
    }

    .resort-cell-name {
      font-weight: 700;
      color: var(--ink);
    }

    .resort-cell-meta {
      font-size: 0.76rem;
      color: var(--ink-muted);
    }

    .snow-pill {
      display: inline-block;
      min-width: 44px;
      text-align: right;
      font-weight: 700;
      color: var(--ink);
    }

    .snow-pill.strong {
      color: var(--snow-deep);
    }

    /* AMeDAS live station rows */
    .obs-list {
      display: flex;
      flex-direction: column;
    }

    .obs-row {
      display: grid;
      grid-template-columns: 1fr auto auto;
      gap: 12px;
      align-items: center;
      padding: 11px 16px;
      border-bottom: 1px solid var(--border);
    }

    .obs-row:last-child {
      border-bottom: none;
    }

    .obs-name {
      font-weight: 700;
      font-size: 0.9rem;
    }

    .obs-sub {
      font-size: 0.76rem;
      color: var(--ink-muted);
    }

    .obs-metric {
      text-align: right;
    }

    .obs-metric-val {
      font-size: 1.05rem;
      font-weight: 750;
      color: var(--ink);
    }

    .obs-metric-label {
      font-size: 0.72rem;
      color: var(--ink-muted);
    }

    .footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding-top: 6px;
      font-size: 0.78rem;
      color: var(--ink-muted);
    }

    .footer a {
      color: var(--ink-secondary);
      text-decoration: none;
      border-bottom: 1px solid var(--border);
    }

    .footer a:hover {
      color: var(--ink);
      border-bottom-color: var(--ink);
    }

    .skeleton-block {
      height: 180px;
      border-radius: var(--radius-md);
      background: var(--surface-subtle);
      border: 1px solid var(--border);
    }

    .error-banner {
      padding: 14px 16px;
      border-radius: var(--radius-md);
      background: var(--rain-tint);
      border: 1px solid var(--rain);
      color: var(--rain);
      font-weight: 600;
    }

    body.kiosk .footer,
    body.kiosk .elev-control {
      display: none;
    }

    @media (max-width: 1080px) {
      .home-grid,
      .lower-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 900px) {
      .ops-columns,
      .trail-grid {
        grid-template-columns: 1fr;
      }
      .trail-grid .ops-item {
        border-right: none;
      }
    }

    @media (max-width: 680px) {
      .shell {
        padding: 12px 12px 20px;
      }
      .mp-body {
        grid-template-columns: 1fr;
      }
      .search-input {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <div class="brand">
        <h1 id="app-title">Japan Snow</h1>
        <div class="brand-sub">
          <span id="status-line"><span class="dot-live"></span>Loading live mountain forecast...</span>
          <span id="model-line">JMA MSM 5 km + ECMWF + GFS</span>
        </div>
      </div>

      <div class="controls">
        <div class="clock-pill num" id="jst-clock">--:-- JST</div>

        <div class="segmented" id="lang-toggle" role="group" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" data-lang="ja" aria-pressed="false">日本語</button>
        </div>

        <label class="elev-control" title="Optional house or custom elevation in meters">
          <span id="house-label">House</span>
          <input
            id="house-elev-input"
            class="elev-input num"
            type="number"
            min="100"
            max="2500"
            step="10"
            placeholder="1000"
          />
          <span>m</span>
        </label>

        <div class="segmented" role="group" aria-label="Snow-to-liquid ratio mode">
          <button type="button" id="slr-madapow" aria-pressed="true">Madapow SLR</button>
          <button type="button" id="slr-conservative" aria-pressed="false">8:1 Base</button>
        </div>

        <button type="button" class="btn" id="theme-toggle">Night</button>
        <button type="button" class="btn" id="refresh-btn">Refresh</button>
      </div>
    </header>

    <div id="alert-container"></div>

    <section class="home-grid" id="home-grid" aria-label="Madarao and Tangram conditions">
      <div class="skeleton-block"></div>
      <div class="skeleton-block"></div>
    </section>

    <section class="section-panel" id="detail-panel" aria-label="Six-day elevation forecast">
      <div class="section-head">
        <h3 id="detail-title">Loading 6-day snow table...</h3>
      </div>
      <div style="padding: 20px;">
        <div class="skeleton-block" style="height: 220px;"></div>
      </div>
    </section>

    <section class="section-panel" id="ops-panel" aria-label="Live lift and trail status" style="display:none;"></section>

    <section class="lower-grid">
      <div class="section-panel">
        <div class="section-head">
          <h3 id="resorts-heading">Japan Resorts</h3>
          <span id="resort-count-label" style="font-size: 0.78rem; color: var(--ink-muted);">Tap any resort to load its 6-day table</span>
        </div>

        <div class="filter-toolbar">
          <div class="segmented" id="region-tabs" role="group" aria-label="Filter resorts by region">
            <button type="button" data-region="nearby" aria-pressed="true">Nearby</button>
            <button type="button" data-region="honshu" aria-pressed="false">Nagano &amp; Niigata</button>
            <button type="button" data-region="north" aria-pressed="false">Hokkaido &amp; Tohoku</button>
            <button type="button" data-region="all" aria-pressed="false">All Japan</button>
          </div>

          <div class="toolbar-right">
            <div class="segmented" id="sort-controls" role="group" aria-label="Sort resorts">
              <button type="button" data-sort="default" aria-pressed="true">Default</button>
              <button type="button" data-sort="24h" aria-pressed="false">Top 24h</button>
              <button type="button" data-sort="72h" aria-pressed="false">Top 72h</button>
            </div>

            <div class="search-box">
              <input
                id="resort-search"
                class="search-input"
                type="search"
                placeholder="Search resort..."
                aria-label="Search resorts"
                autocomplete="off"
              />
              <button type="button" id="search-clear" class="search-clear" aria-label="Clear search">&times;</button>
            </div>
          </div>
        </div>

        <div class="table-scroll">
          <table class="area-table" id="area-table">
            <thead>
              <tr id="area-thead-row">
                <th>Resort</th>
                <th class="num-col">24h Snow</th>
                <th class="num-col">72h Snow</th>
                <th class="num-col">7d Snow</th>
                <th class="num-col">Top / Base</th>
                <th class="num-col">Snow Line</th>
                <th>Conditions</th>
              </tr>
            </thead>
            <tbody id="area-tbody">
              <tr><td colspan="7" style="color: var(--ink-muted);">Loading Japan resorts...</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-panel">
        <div class="section-head">
          <h3 id="amedas-heading">JMA AMeDAS Live</h3>
          <span id="amedas-time" style="font-size: 0.78rem; color: var(--ink-muted);">Near Madarao</span>
        </div>
        <div class="obs-list" id="obs-list">
          <div class="obs-row" style="color: var(--ink-muted);">Loading live ground stations...</div>
        </div>
      </div>
    </section>

    <section class="section-panel" id="map-panel" aria-label="Live weather and interactive trail map">
      <div class="section-head">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <h3 id="map-title">Interactive Trail Map</h3>
          <span class="region-pill" id="map-resort-pill">Madarao</span>
          <div class="segmented" id="map-mode-toggle" role="group" aria-label="Map mode">
            <button type="button" data-map-mode="trails" aria-pressed="true">Trail Map</button>
            <button type="button" data-map-mode="weather" aria-pressed="false">Snow &amp; Radar</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="segmented" id="map-layers" role="group" aria-label="Weather map layer" style="display:none;">
            <button type="button" data-layer="rain" aria-pressed="true">Rain / Snow</button>
            <button type="button" data-layer="snowAccu" aria-pressed="false">New Snow</button>
            <button type="button" data-layer="radar" aria-pressed="false">Live Radar</button>
            <button type="button" data-layer="wind" aria-pressed="false">Wind</button>
            <button type="button" data-layer="temp850" aria-pressed="false">Cold Air 850hPa</button>
          </div>
          <div id="trail-map-controls" style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="map-hint" id="trail-map-hint">Tap any trail or lift for difficulty &amp; elevation</span>
            <a id="trail-map-open-link" class="status-link-btn" href="https://openskimap.org/" target="_blank" rel="noreferrer">Open Full Map &#8599;</a>
          </div>
          <button type="button" class="btn" id="map-toggle-btn">Hide</button>
        </div>
      </div>
      <div class="map-frame-wrap trail-mode" id="map-frame-wrap">
        <iframe
          id="weather-map-iframe"
          class="map-frame hidden"
          title="Live Japan snow and radar map"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
        <iframe
          id="trail-map-iframe"
          class="map-frame"
          title="Interactive resort trail and lift map"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>

    <footer class="footer">
      <div id="footer-credit">
        Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> (JMA MSM, ECMWF, GFS) and Japan Meteorological Agency AMeDAS. Personal use.
      </div>
      <div>
        API: <a href="/api/dashboard">/api/dashboard</a> &middot;
        <a href="/api/status">/api/status</a> &middot;
        <a href="/api/forecast?resort=madarao">/api/forecast?resort=madarao</a> &middot;
        <a href="/api/observations">/api/observations</a>
      </div>
    </footer>
  </div>

  <script>
    const I18N = {
      en: {
        pageTitle: "Japan Snow",
        appTitle: "Japan Snow",
        loading: "Loading live mountain forecast...",
        updated: "Updated",
        refreshing: " (refreshing)",
        house: "House",
        slrMadapow: "Madapow SLR",
        slrBase: "8:1 Base",
        night: "Night",
        day: "Day",
        refresh: "Refresh",
        updating: "Updating...",
        alertEpic: "Madapow Alert",
        alertPowder: "Powder Day",
        alertFresh: "Fresh Snow",
        alertQuiet: "Outlook",
        japanLeader: "Japan leader",
        next24h: "Next 24h",
        next72h: "Next 72h",
        next7d: "7 Days",
        top: "Top",
        mid: "Mid",
        base: "Base",
        custom: "House",
        aspect: "Aspect",
        snowToBase: "Snow all the way to base",
        snowAboveBase: "Snow line above base",
        freezeShort: "0°C",
        snowLineShort: "Snow",
        lifts: "Lifts",
        trails: "Trails",
        treeParks: "Tree & Parks",
        liveOps: "Live resort ops",
        baseLabel: "Base",
        all3h: "All 3-Hour View",
        compactView: "Compact View",
        collapse3h: "Collapse 3h",
        officialBtn: "Official Lifts & Trails",
        tapDayHint: "Tap any day header for 3-hour detail",
        agreement: "Agreement",
        conf: { high: "high", medium: "medium", low: "low" },
        metric: "Metric",
        rowSnow: "Snow (cm)",
        rowRain: "Rain (mm)",
        rowTemp: "Temp Max/Min",
        rowChill: "Wind Chill",
        rowFl: "Freeze Lvl (m)",
        rowWind: "Wind (km/h)",
        rowCond: "Conditions",
        slots: { AM: "AM", PM: "PM", Night: "Night" },
        days: { Sun: "Sun", Mon: "Mon", Tue: "Tue", Wed: "Wed", Thu: "Thu", Fri: "Fri", Sat: "Sat" },
        cond: {
          "Blower Powder": "Blower Powder",
          "Dry Powder": "Dry Powder",
          "Fresh Snow": "Fresh Snow",
          "Heavy Snow": "Heavy Snow",
          "Mixed / Sleet": "Mixed / Sleet",
          Rain: "Rain",
          Overcast: "Overcast",
          "Partly Cloudy": "Partly Cloudy",
          Bluebird: "Bluebird",
        },
        condShort: {
          "Partly Cloudy": "Pt Cloudy",
        },
        resortsHeading: "Japan Resorts",
        regionNearby: "Nearby",
        regionHonshu: "Nagano & Niigata",
        regionNorth: "Hokkaido & Tohoku",
        regionAll: "All Japan",
        sortDefault: "Default",
        sort24h: "Top 24h",
        sort72h: "Top 72h",
        searchPlaceholder: "Search resort...",
        thResort: "Resort",
        th24h: "24h Snow",
        th72h: "72h Snow",
        th7d: "7d Snow",
        thTopBase: "Top / Base",
        thSnowLine: "Snow Line",
        thCond: "Conditions",
        homeMountain: "Home mountain",
        minDrive: "min drive",
        minShort: "min",
        showingMatches: (n) => "Showing " + n + " match" + (n === 1 ? "" : "es") + " across all Japan",
        showingCount: (n) => "Showing " + n + " resorts · Tap any row for 6-day table",
        noMatches: (q) => 'No resorts matched "' + q + '". Try Niseko, Hakuba, Shiga, or Zao.',
        amedasHeading: "JMA AMeDAS Live",
        amedasNear: "Near Madarao",
        amedasUnavailable: "JMA AMeDAS observations currently unavailable.",
        observed: "Observed",
        airTemp: "Air temp",
        baseDepth: "Base depth",
        opsTitleSuffix: "Live Lifts & Trails",
        resortBase: "Resort Base",
        quality: "Quality",
        synced: "Synced",
        officialBoard: "Official Board",
        liftsOpenLabel: (o, t) => "Lifts (" + o + "/" + t + " open)",
        tangramTrailsHead: "Trails, Grooming & Tree Runs",
        madaraoTrailsHead: "Tree Runs & Parks",
        filterAll: "All",
        filterOpen: "Open",
        filterGroomed: "Groomed",
        filterUngroomed: "Ungroomed",
        filterTree: "Tree Runs",
        filterParks: "Parks",
        noTrailsMatch: "No trails match this filter right now.",
        groom: { groomed: "Groomed", ungroomed: "Ungroomed", "tree-run": "Tree Run", park: "Park" },
        mapTitle: "Live Snow & Radar Map",
        trailMapTitle: "Interactive Trail Map",
        mapModeWeather: "Snow & Radar",
        mapModeTrails: "Trail Map",
        trailMapHint: "Tap any trail or lift for difficulty, pitch & elevation",
        openFullMap: "Open Full Map",
        mapSnow: "New Snow",
        mapRadar: "Live Radar",
        mapRain: "Rain / Snow",
        mapWind: "Wind",
        mapTemp850: "Cold Air 850hPa",
        hideMap: "Hide",
        showMap: "Show Map",
        footerCredit:
          'Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> (JMA MSM, ECMWF, GFS) and Japan Meteorological Agency AMeDAS. Personal use.',
        pref: {
          Nagano: "Nagano",
          Niigata: "Niigata",
          Hokkaido: "Hokkaido",
          Yamagata: "Yamagata",
          Iwate: "Iwate",
        },
        cardinals: {
          N: "N", NNE: "NNE", NE: "NE", ENE: "ENE", E: "E", ESE: "ESE", SE: "SE", SSE: "SSE",
          S: "S", SSW: "SSW", SW: "SW", WSW: "WSW", W: "W", WNW: "WNW", NW: "NW", NNW: "NNW",
        },
      },
      ja: {
        pageTitle: "日本の雪・スキー場予報",
        appTitle: "日本の雪・スキー場予報",
        loading: "最新の雪予報を読み込み中...",
        updated: "更新",
        refreshing: "（更新中）",
        house: "自宅標高",
        slrMadapow: "マダパウ換算",
        slrBase: "標準 8:1",
        night: "ダーク",
        day: "ライト",
        refresh: "更新",
        updating: "更新中...",
        alertEpic: "大雪アラート",
        alertPowder: "パウダー日和",
        alertFresh: "新雪予報",
        alertQuiet: "概況",
        japanLeader: "全国最多",
        next24h: "24時間",
        next72h: "72時間",
        next7d: "7日間",
        top: "山頂",
        mid: "中腹",
        base: "山麓",
        custom: "自宅",
        aspect: "斜面",
        snowToBase: "山麓まで雪（全面雪）",
        snowAboveBase: "雪線は山麓より上",
        freezeShort: "0℃",
        snowLineShort: "雪線",
        lifts: "リフト",
        trails: "コース",
        treeParks: "ツリー・パーク",
        liveOps: "公式運行状況",
        baseLabel: "積雪",
        all3h: "全3時間表示",
        compactView: "標準表示",
        collapse3h: "3時間表示を閉じる",
        officialBtn: "公式リフト・コース",
        tapDayHint: "日付をタップで3時間ごとの詳細",
        agreement: "モデル一致度",
        conf: { high: "高", medium: "中", low: "低" },
        metric: "項目",
        rowSnow: "降雪量 (cm)",
        rowRain: "降雨量 (mm)",
        rowTemp: "気温 最高/最低",
        rowChill: "体感温度",
        rowFl: "0℃高度 (m)",
        rowWind: "風速 (km/h)",
        rowCond: "天気・雪質",
        slots: { AM: "午前", PM: "午後", Night: "夜間" },
        days: { Sun: "日", Mon: "月", Tue: "火", Wed: "水", Thu: "木", Fri: "金", Sat: "土" },
        cond: {
          "Blower Powder": "極上パウダー",
          "Dry Powder": "ドライパウダー",
          "Fresh Snow": "新雪",
          "Heavy Snow": "湿雪・重雪",
          "Mixed / Sleet": "みぞれ",
          Rain: "雨",
          Overcast: "くもり",
          "Partly Cloudy": "晴れ時々くもり",
          Bluebird: "快晴",
        },
        condShort: {
          "Partly Cloudy": "晴時々曇",
          "Dry Powder": "パウダー",
          "Blower Powder": "極上パウ",
        },
        resortsHeading: "全国主要スキー場",
        regionNearby: "周辺エリア",
        regionHonshu: "長野・新潟",
        regionNorth: "北海道・東北",
        regionAll: "全国",
        sortDefault: "標準",
        sort24h: "24h降雪順",
        sort72h: "72h降雪順",
        searchPlaceholder: "スキー場を検索...",
        thResort: "スキー場",
        th24h: "24h降雪",
        th72h: "72h降雪",
        th7d: "7日間",
        thTopBase: "山頂 / 山麓",
        thSnowLine: "雪線",
        thCond: "コンディション",
        homeMountain: "ホームゲレンデ",
        minDrive: "分（車）",
        minShort: "分",
        showingMatches: (n) => "全国から " + n + " 件ヒット",
        showingCount: (n) => n + " ゲレンデ表示中・タップで6日間予報を表示",
        noMatches: (q) => '「' + q + '」に一致するスキー場がありません（例：ニセコ、白馬、志賀、蔵王）',
        amedasHeading: "気象庁アメダス実況",
        amedasNear: "斑尾周辺",
        amedasUnavailable: "気象庁アメダスデータを取得できませんでした。",
        observed: "観測",
        airTemp: "気温",
        baseDepth: "積雪深",
        opsTitleSuffix: "リフト・コース実況",
        resortBase: "公式積雪",
        quality: "雪質",
        synced: "取得",
        officialBoard: "公式サイト",
        liftsOpenLabel: (o, t) => "リフト（" + o + "/" + t + " 運行）",
        tangramTrailsHead: "コース・圧雪・ツリーラン",
        madaraoTrailsHead: "ツリーラン・パーク",
        filterAll: "すべて",
        filterOpen: "滑走可",
        filterGroomed: "圧雪",
        filterUngroomed: "非圧雪",
        filterTree: "ツリーラン",
        filterParks: "パーク",
        noTrailsMatch: "該当するコースはありません。",
        groom: { groomed: "圧雪", ungroomed: "非圧雪", "tree-run": "ツリーラン", park: "パーク" },
        mapTitle: "積雪・雨雲レーダーマップ",
        trailMapTitle: "インタラクティブ・コースマップ",
        mapModeWeather: "積雪・レーダー",
        mapModeTrails: "コースマップ",
        trailMapHint: "コースやリフトをタップで難易度・斜度・標高を表示",
        openFullMap: "全画面で開く",
        mapSnow: "降雪量",
        mapRadar: "雨雲レーダー",
        mapRain: "降水・雪",
        mapWind: "風速・風向",
        mapTemp850: "上空寒気 850hPa",
        hideMap: "隠す",
        showMap: "マップを表示",
        footerCredit:
          '気象データ：<a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>（気象庁MSM・ECMWF・GFS）および気象庁アメダス・各スキー場公式情報（個人利用）',
        pref: {
          Nagano: "長野",
          Niigata: "新潟",
          Hokkaido: "北海道",
          Yamagata: "山形",
          Iwate: "岩手",
        },
        cardinals: {
          N: "北", NNE: "北北東", NE: "北東", ENE: "東北東", E: "東", ESE: "東南東", SE: "南東", SSE: "南南東",
          S: "南", SSW: "南南西", SW: "南西", WSW: "西南西", W: "西", WNW: "西北西", NW: "北西", NNW: "北北西",
        },
      },
    };

    const params = new URLSearchParams(window.location.search);
    const validRegions = ["nearby", "honshu", "north", "all"];
    const validSorts = ["default", "24h", "72h"];
    const validMapLayers = ["snowAccu", "radar", "rain", "wind", "temp850"];
    const initialLang =
      params.get("lang") === "ja" || params.get("lang") === "en"
        ? params.get("lang")
        : localStorage.getItem("madarao-snow-lang") === "ja"
        ? "ja"
        : "en";

    const state = {
      lang: initialLang,
      data: null,
      forecastCache: new Map(),
      selectedResortId: params.get("resort") || "madarao",
      selectedBand: params.get("band") || "mid",
      selectedRegion: validRegions.includes(params.get("region")) ? params.get("region") : "nearby",
      sortBy: validSorts.includes(params.get("sort")) ? params.get("sort") : "default",
      searchQuery: "",
      slrMode: params.get("slr") === "conservative" ? "conservative" : "madapow",
      houseElevation: params.get("elevation") ? Number(params.get("elevation")) : null,
      expandedDays: new Set(),
      trailFilter: "all",
      mapMode: params.get("mapMode") === "weather" ? "weather" : "trails",
      mapLayer: validMapLayers.includes(params.get("mapLayer")) ? params.get("mapLayer") : "rain",
      mapVisible: params.get("map") !== "0",
      lastWeatherMapUrl: "",
      lastTrailMapUrl: "",
    };

    if (params.get("kiosk") === "1") {
      document.body.classList.add("kiosk");
    }

    function tr() {
      return I18N[state.lang] || I18N.en;
    }

    function resortPrimaryName(r, preferFull = false) {
      if (state.lang === "ja") return r.japaneseName;
      return preferFull ? r.name : r.shortName;
    }

    function resortSecondaryName(r) {
      if (state.lang === "ja") return r.shortName;
      return r.japaneseName;
    }

    function prefLabel(pref) {
      return tr().pref[pref] || pref;
    }

    function condLabel(c, compact = false) {
      const dict = tr();
      if (compact && dict.condShort && dict.condShort[c]) return dict.condShort[c];
      return dict.cond[c] || c;
    }

    function cardinalLabel(card) {
      return tr().cardinals[card] || card;
    }

    function applyStaticTranslations() {
      const t = tr();
      document.documentElement.lang = state.lang;
      document.title = t.pageTitle;
      document.getElementById("app-title").textContent = t.appTitle;
      document.getElementById("house-label").textContent = t.house;
      document.getElementById("slr-madapow").textContent = t.slrMadapow;
      document.getElementById("slr-conservative").textContent = t.slrBase;

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      document.getElementById("theme-toggle").textContent = isDark ? t.day : t.night;

      const refreshBtn = document.getElementById("refresh-btn");
      if (!refreshBtn.disabled) refreshBtn.textContent = t.refresh;

      document.getElementById("resorts-heading").textContent = t.resortsHeading;
      document.querySelector('[data-region="nearby"]').textContent = t.regionNearby;
      document.querySelector('[data-region="honshu"]').textContent = t.regionHonshu;
      document.querySelector('[data-region="north"]').textContent = t.regionNorth;
      document.querySelector('[data-region="all"]').textContent = t.regionAll;

      document.querySelector('[data-sort="default"]').textContent = t.sortDefault;
      document.querySelector('[data-sort="24h"]').textContent = t.sort24h;
      document.querySelector('[data-sort="72h"]').textContent = t.sort72h;
      document.getElementById("resort-search").placeholder = t.searchPlaceholder;

      document.getElementById("area-thead-row").innerHTML =
        "<th>" + t.thResort + "</th>" +
        '<th class="num-col">' + t.th24h + "</th>" +
        '<th class="num-col">' + t.th72h + "</th>" +
        '<th class="num-col">' + t.th7d + "</th>" +
        '<th class="num-col">' + t.thTopBase + "</th>" +
        '<th class="num-col">' + t.thSnowLine + "</th>" +
        "<th>" + t.thCond + "</th>";

      document.getElementById("amedas-heading").textContent = t.amedasHeading;
      document.getElementById("map-title").textContent =
        state.mapMode === "trails" ? t.trailMapTitle : t.mapTitle;
      document.querySelector('[data-map-mode="weather"]').textContent = t.mapModeWeather;
      document.querySelector('[data-map-mode="trails"]').textContent = t.mapModeTrails;
      document.getElementById("trail-map-hint").textContent = t.trailMapHint;
      document.getElementById("trail-map-open-link").innerHTML =
        escapeHtml(t.openFullMap) + " &#8599;";
      document.querySelector('[data-layer="snowAccu"]').textContent = t.mapSnow;
      document.querySelector('[data-layer="radar"]').textContent = t.mapRadar;
      document.querySelector('[data-layer="rain"]').textContent = t.mapRain;
      document.querySelector('[data-layer="wind"]').textContent = t.mapWind;
      document.querySelector('[data-layer="temp850"]').textContent = t.mapTemp850;
      document.getElementById("map-toggle-btn").textContent = state.mapVisible ? t.hideMap : t.showMap;
      document.getElementById("footer-credit").innerHTML = t.footerCredit;

      document.querySelectorAll("#lang-toggle [data-lang]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === state.lang));
      });
      updateClock();
    }

    function setLanguage(lang) {
      state.lang = lang === "ja" ? "ja" : "en";
      localStorage.setItem("madarao-snow-lang", state.lang);
      applyStaticTranslations();
      renderAll();
    }

    document.querySelectorAll("#lang-toggle [data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
    });

    // Theme setup
    function applyTheme(theme) {
      if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      localStorage.setItem("madarao-snow-theme", theme);
      applyStaticTranslations();
    }

    const initialTheme =
      params.get("theme") ||
      localStorage.getItem("madarao-snow-theme") ||
      "light";
    applyTheme(initialTheme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });

    // House elevation input
    const elevInput = document.getElementById("house-elev-input");
    const savedElev = localStorage.getItem("madarao-house-elev");
    if (!state.houseElevation && savedElev) {
      state.houseElevation = Number(savedElev);
    }
    if (state.houseElevation) {
      elevInput.value = String(state.houseElevation);
    }

    elevInput.addEventListener("change", async () => {
      const val = Number(elevInput.value);
      if (Number.isFinite(val) && val >= 100 && val <= 2500) {
        state.houseElevation = Math.round(val);
        localStorage.setItem("madarao-house-elev", String(state.houseElevation));
        await ensureForecastLoaded(state.selectedResortId);
        renderAll();
      } else {
        state.houseElevation = null;
        localStorage.removeItem("madarao-house-elev");
        if (state.selectedBand === "custom") state.selectedBand = "mid";
        await ensureForecastLoaded(state.selectedResortId);
        renderAll();
      }
    });

    // SLR toggle
    const slrMadapowBtn = document.getElementById("slr-madapow");
    const slrConsBtn = document.getElementById("slr-conservative");
    function setSlrMode(mode) {
      state.slrMode = mode;
      slrMadapowBtn.setAttribute("aria-pressed", String(mode === "madapow"));
      slrConsBtn.setAttribute("aria-pressed", String(mode === "conservative"));
      renderAll();
    }
    slrMadapowBtn.addEventListener("click", () => setSlrMode("madapow"));
    slrConsBtn.addEventListener("click", () => setSlrMode("conservative"));
    setSlrMode(state.slrMode);

    // Region tabs
    const regionTabs = document.getElementById("region-tabs");
    function setRegion(region) {
      state.selectedRegion = region;
      regionTabs.querySelectorAll("[data-region]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-region") === region));
      });
      renderAreaTable();
    }
    regionTabs.querySelectorAll("[data-region]").forEach((btn) => {
      btn.addEventListener("click", () => setRegion(btn.getAttribute("data-region")));
    });
    setRegion(state.selectedRegion);

    // Sort controls
    const sortControls = document.getElementById("sort-controls");
    function setSort(sortBy) {
      state.sortBy = sortBy;
      sortControls.querySelectorAll("[data-sort]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-sort") === sortBy));
      });
      renderAreaTable();
    }
    sortControls.querySelectorAll("[data-sort]").forEach((btn) => {
      btn.addEventListener("click", () => setSort(btn.getAttribute("data-sort")));
    });
    setSort(state.sortBy);

    // Search filter
    const searchInput = document.getElementById("resort-search");
    const searchClear = document.getElementById("search-clear");
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value.trim().toLowerCase();
      searchClear.classList.toggle("visible", state.searchQuery.length > 0);
      renderAreaTable();
    });
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      searchClear.classList.remove("visible");
      renderAreaTable();
      searchInput.focus();
    });

    document.getElementById("refresh-btn").addEventListener("click", () => {
      fetchForecasts(true);
    });

    // Live weather & trail map controls
    const mapModeEl = document.getElementById("map-mode-toggle");
    const mapLayersEl = document.getElementById("map-layers");
    const trailControlsEl = document.getElementById("trail-map-controls");
    const mapWrapEl = document.getElementById("map-frame-wrap");
    const mapToggleBtn = document.getElementById("map-toggle-btn");
    const weatherIframeEl = document.getElementById("weather-map-iframe");
    const trailIframeEl = document.getElementById("trail-map-iframe");

    function setMapMode(mode) {
      state.mapMode = mode === "trails" ? "trails" : "weather";
      mapModeEl.querySelectorAll("[data-map-mode]").forEach((btn) => {
        btn.setAttribute(
          "aria-pressed",
          String(btn.getAttribute("data-map-mode") === state.mapMode)
        );
      });
      const isTrails = state.mapMode === "trails";
      mapLayersEl.style.display = isTrails ? "none" : "inline-flex";
      trailControlsEl.style.display = isTrails ? "inline-flex" : "none";
      weatherIframeEl.classList.toggle("hidden", isTrails);
      trailIframeEl.classList.toggle("hidden", !isTrails);
      mapWrapEl.classList.toggle("trail-mode", isTrails);
      document.getElementById("map-title").textContent = isTrails
        ? tr().trailMapTitle
        : tr().mapTitle;
      if (!state.mapVisible) setMapVisible(true);
      renderWeatherMap();
    }

    function setMapLayer(layer) {
      state.mapLayer = layer;
      mapLayersEl.querySelectorAll("[data-layer]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-layer") === layer));
      });
      renderWeatherMap();
    }

    function setMapVisible(visible) {
      state.mapVisible = visible;
      mapWrapEl.classList.toggle("collapsed", !visible);
      mapToggleBtn.textContent = visible ? tr().hideMap : tr().showMap;
      if (visible) renderWeatherMap();
    }

    mapModeEl.querySelectorAll("[data-map-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setMapMode(btn.getAttribute("data-map-mode")));
    });
    mapLayersEl.querySelectorAll("[data-layer]").forEach((btn) => {
      btn.addEventListener("click", () => setMapLayer(btn.getAttribute("data-layer")));
    });
    mapToggleBtn.addEventListener("click", () => setMapVisible(!state.mapVisible));
    setMapLayer(state.mapLayer);
    setMapMode(state.mapMode);
    setMapVisible(state.mapVisible);

    // Live JST clock
    function updateClock() {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat(state.lang === "ja" ? "ja-JP" : "en-GB", {
        timeZone: "Asia/Tokyo",
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      document.getElementById("jst-clock").textContent = fmt.format(now) + " JST";
    }
    updateClock();
    setInterval(updateClock, 30000);

    function snowVal(obj, key) {
      if (state.slrMode === "conservative") {
        const cKey = key + "Conservative";
        if (typeof obj[cKey] === "number") return obj[cKey];
      }
      return obj[key] ?? 0;
    }

    function fmtCm(val) {
      if (val < 0.5) return "0";
      if (val < 10) return val.toFixed(1).replace(/\\.0$/, "");
      return String(Math.round(val));
    }

    function fmtTemp(val) {
      if (val === null || val === undefined) return "n/a";
      const r = Math.round(val);
      return (r > 0 ? "+" : "") + r + "°";
    }

    function badgeClass(condition) {
      if (condition === "Blower Powder" || condition === "Dry Powder" || condition === "Fresh Snow") {
        return "badge powder";
      }
      if (condition === "Rain") return "badge rain";
      if (condition === "Mixed / Sleet" || condition === "Heavy Snow") return "badge warn";
      return "badge";
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function matchesRegion(resort, region) {
      if (region === "all") return true;
      if (region === "nearby") {
        return resort.group === "home" || resort.group === "nearby";
      }
      if (region === "honshu") {
        return resort.group === "honshu" || resort.group === "home" || resort.group === "nearby";
      }
      if (region === "north") {
        return resort.group === "hokkaido" || resort.group === "tohoku";
      }
      return true;
    }

    function resortLocationSubtitle(resort) {
      const t = tr();
      if (resort.driveMinutesFromMadarao === 0) return t.homeMountain;
      if (resort.group === "home" || resort.group === "nearby") {
        return state.lang === "ja"
          ? "車 " + resort.driveMinutesFromMadarao + t.minShort
          : resort.driveMinutesFromMadarao + " " + t.minDrive;
      }
      if (resort.driveMinutesFromMadarao !== null) {
        return state.lang === "ja"
          ? prefLabel(resort.prefecture) + "（車 " + resort.driveMinutesFromMadarao + t.minShort + "）"
          : prefLabel(resort.prefecture) + " (" + resort.driveMinutesFromMadarao + " " + t.minShort + ")";
      }
      return prefLabel(resort.prefecture);
    }

    function cacheKey(resortId, elevation) {
      return resortId + "|" + (elevation || "");
    }

    async function ensureForecastLoaded(resortId, forceRefresh = false) {
      const key = cacheKey(resortId, state.houseElevation);
      if (!forceRefresh && state.forecastCache.has(key)) {
        return state.forecastCache.get(key);
      }
      const u = new URL("/api/forecast", window.location.origin);
      u.searchParams.set("resort", resortId);
      if (state.houseElevation) {
        u.searchParams.set("elevation", String(state.houseElevation));
      }
      if (forceRefresh) u.searchParams.set("refresh", "1");
      const r = await fetch(u.toString());
      if (!r.ok) throw new Error("Forecast API returned " + r.status);
      const j = await r.json();
      if (j.forecast) {
        state.forecastCache.set(key, j.forecast);
        return j.forecast;
      }
      return null;
    }

    async function fetchForecasts(forceRefresh = false) {
      const btn = document.getElementById("refresh-btn");
      btn.textContent = tr().updating;
      btn.disabled = true;
      try {
        if (forceRefresh) state.forecastCache.clear();
        const u = new URL("/api/dashboard", window.location.origin);
        u.searchParams.set("resort", state.selectedResortId);
        if (state.houseElevation) {
          u.searchParams.set("elevation", String(state.houseElevation));
        }
        if (forceRefresh) u.searchParams.set("refresh", "1");
        const resp = await fetch(u.toString());
        if (!resp.ok) throw new Error("API returned " + resp.status);
        state.data = await resp.json();
        if (state.data.selectedForecast) {
          const sf = state.data.selectedForecast;
          state.forecastCache.set(
            cacheKey(sf.resort.id, state.houseElevation),
            sf
          );
        }
        renderAll();
      } catch (err) {
        document.getElementById("alert-container").innerHTML =
          '<div class="error-banner">' +
          escapeHtml(err.message || String(err)) +
          "</div>";
      } finally {
        btn.textContent = tr().refresh;
        btn.disabled = false;
      }
    }

    function getActiveResort() {
      const key = cacheKey(state.selectedResortId, state.houseElevation);
      if (state.forecastCache.has(key)) {
        return state.forecastCache.get(key);
      }
      return state.data?.selectedForecast || null;
    }

    function renderAll() {
      if (!state.data) return;
      const t = tr();

      const updated = new Date(state.data.generatedAt);
      const timeStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(updated);

      document.getElementById("status-line").innerHTML =
        '<span class="dot-live"></span>' +
        t.updated +
        " " +
        timeStr +
        " JST" +
        (state.data.stale ? t.refreshing : "");

      renderAlertBanner();
      renderHomeMountains();
      renderDetailForecast();
      renderOpsPanel();
      renderAreaTable();
      renderObservations();
      renderWeatherMap();
    }

    function buildWindyEmbedUrl(resort, layer) {
      const overlay = layer === "temp850" ? "temp" : layer;
      const product = layer === "radar" ? "radar" : "ecmwf";
      const level = layer === "temp850" ? "850h" : "surface";
      const zoom = resort.group === "hokkaido" || resort.group === "tohoku" ? 7 : 8;
      const u = new URL("https://embed.windy.com/embed.html");
      u.searchParams.set("type", "map");
      u.searchParams.set("location", "coordinates");
      u.searchParams.set("metricRain", "mm");
      u.searchParams.set("metricTemp", "°C");
      u.searchParams.set("metricWind", "km/h");
      u.searchParams.set("zoom", String(zoom));
      u.searchParams.set("overlay", overlay);
      u.searchParams.set("product", product);
      u.searchParams.set("level", level);
      u.searchParams.set("lat", resort.latitude.toFixed(4));
      u.searchParams.set("lon", resort.longitude.toFixed(4));
      u.searchParams.set("detailLat", resort.latitude.toFixed(4));
      u.searchParams.set("detailLon", resort.longitude.toFixed(4));
      u.searchParams.set("marker", "true");
      u.searchParams.set("message", "true");
      return u.toString();
    }

    function buildOpenSkiMapUrl(resort, includeCacheBust = true) {
      // Frame Madarao & Tangram together across Mt. Madarao summit ridge
      let lat = resort.latitude;
      let lon = resort.longitude;
      let zoom = 13.6;
      if (resort.id === "madarao" || resort.id === "tangram") {
        lat = 36.8515;
        lon = 138.2775;
        zoom = 13.4;
      } else if (resort.id === "shiga") {
        zoom = 12.2;
      } else if (resort.id === "niseko" || resort.id === "nozawa" || resort.id === "hakuba") {
        zoom = 12.9;
      }
      const qs = includeCacheBust ? "?r=" + encodeURIComponent(resort.id) : "";
      return (
        "https://openskimap.org/" +
        qs +
        "#" +
        zoom +
        "/" +
        lat.toFixed(4) +
        "/" +
        lon.toFixed(4)
      );
    }

    function renderWeatherMap() {
      const summary =
        state.data?.summaries?.find((s) => s.resort.id === state.selectedResortId) ||
        getActiveResort();
      if (!summary) return;
      document.getElementById("map-resort-pill").textContent =
        resortPrimaryName(summary.resort) + " · " + prefLabel(summary.resort.prefecture);
      document.getElementById("trail-map-open-link").href = buildOpenSkiMapUrl(
        summary.resort,
        false
      );
      if (!state.mapVisible) return;
      if (state.mapMode === "trails") {
        const nextTrailUrl = buildOpenSkiMapUrl(summary.resort, true);
        if (nextTrailUrl !== state.lastTrailMapUrl) {
          state.lastTrailMapUrl = nextTrailUrl;
          trailIframeEl.src = nextTrailUrl;
        }
      } else {
        const nextWeatherUrl = buildWindyEmbedUrl(summary.resort, state.mapLayer);
        if (nextWeatherUrl !== state.lastWeatherMapUrl) {
          state.lastWeatherMapUrl = nextWeatherUrl;
          weatherIframeEl.src = nextWeatherUrl;
        }
      }
    }

    function renderAlertBanner() {
      const t = tr();
      const summaries = state.data.summaries || [];
      const home = summaries.filter((r) => r.resort.group === "home");
      const madarao = home[0] || summaries[0];
      if (!madarao) return;
      const topJapan24 = [...summaries].sort(
        (a, b) =>
          snowVal(b.bands.mid.totals, "next24hSnowCm") -
          snowVal(a.bands.mid.totals, "next24hSnowCm")
      )[0];
      const topJapan72 = [...summaries].sort(
        (a, b) =>
          snowVal(b.bands.mid.totals, "next72hSnowCm") -
          snowVal(a.bands.mid.totals, "next72hSnowCm")
      )[0];

      const m24 = snowVal(madarao.bands.mid.totals, "next24hSnowCm");
      const m72 = snowVal(madarao.bands.mid.totals, "next72hSnowCm");
      const isAlert = m24 >= 5 || m72 >= 15;

      const tag =
        m24 >= 25
          ? t.alertEpic
          : m24 >= 12
          ? t.alertPowder
          : m24 >= 5
          ? t.alertFresh
          : t.alertQuiet;

      const leaderResort =
        snowVal(topJapan24.bands.mid.totals, "next24hSnowCm") >= 5
          ? topJapan24
          : topJapan72;
      const leaderMetric =
        snowVal(topJapan24.bands.mid.totals, "next24hSnowCm") >= 5
          ? fmtCm(snowVal(topJapan24.bands.mid.totals, "next24hSnowCm")) + " cm / 24h"
          : fmtCm(snowVal(topJapan72.bands.mid.totals, "next72hSnowCm")) + " cm / 72h";

      const headline =
        state.lang === "ja" && madarao.powderAlert.headlineJa
          ? madarao.powderAlert.headlineJa
          : madarao.powderAlert.headline;

      const container = document.getElementById("alert-container");
      container.innerHTML =
        '<div class="alert-bar ' +
        (isAlert ? "" : "quiet") +
        '">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        '<span class="alert-tag">' +
        escapeHtml(tag) +
        "</span>" +
        "<span>" +
        escapeHtml(headline) +
        "</span>" +
        "</div>" +
        '<button type="button" class="leader-link num" data-jump-resort="' +
        leaderResort.resort.id +
        '">' +
        escapeHtml(t.japanLeader) +
        ": " +
        escapeHtml(resortPrimaryName(leaderResort.resort)) +
        " (" +
        leaderMetric +
        ")</button>" +
        "</div>";

      const jumpBtn = container.querySelector("[data-jump-resort]");
      if (jumpBtn) {
        jumpBtn.addEventListener("click", () =>
          selectResort(jumpBtn.getAttribute("data-jump-resort"), true)
        );
      }
    }

    function renderHomeMountains() {
      const t = tr();
      const summaries = state.data.summaries || [];
      const home = summaries.filter((r) => r.resort.group === "home");
      const statuses = state.data.resortStatuses || {};
      const html = home
        .map((rf) => {
          const isActive = rf.resort.id === state.selectedResortId;
          const mid = rf.bands.mid;
          const top = rf.bands.top;
          const base = rf.bands.base;
          const ops = statuses[rf.resort.id];

          const s24 = snowVal(mid.totals, "next24hSnowCm");
          const s72 = snowVal(mid.totals, "next72hSnowCm");
          const s7d = snowVal(mid.totals, "next7dSnowCm");
          const top24 = snowVal(top.totals, "next24hSnowCm");

          const fl = mid.current.freezingLevelM;
          const snowLine = mid.current.snowLineM;
          const snowToBase = snowLine <= base.elevationM;

          const snowQualText =
            state.lang === "ja" ? ops?.snowQualityJa || ops?.snowQuality : ops?.snowQuality;

          const opsStrip = ops
            ? '<div class="ops-mini">' +
              '<div class="ops-mini-pills">' +
              '<span class="status-pill ' +
              (ops.lifts.openCount > 0 ? "open" : "closed") +
              ' num">' +
              escapeHtml(t.lifts) +
              " " +
              ops.lifts.openCount +
              "/" +
              ops.lifts.totalCount +
              "</span>" +
              '<span class="status-pill ' +
              (ops.trails.openCount > 0 ? "open" : "closed") +
              ' num">' +
              escapeHtml(rf.resort.id === "madarao" ? t.treeParks : t.trails) +
              " " +
              ops.trails.openCount +
              "/" +
              ops.trails.totalCount +
              "</span>" +
              (ops.reportedSnowDepthCm !== null
                ? '<span class="status-pill num">' +
                  escapeHtml(t.baseLabel) +
                  " " +
                  ops.reportedSnowDepthCm +
                  " cm</span>"
                : "") +
              (snowQualText
                ? '<span class="status-pill">' +
                  escapeHtml(snowQualText) +
                  "</span>"
                : "") +
              "</div>" +
              '<span style="font-size:0.74rem;color:var(--ink-muted);">' +
              escapeHtml(t.liveOps) +
              "</span>" +
              "</div>"
            : "";

          return (
            '<article class="mountain-panel ' +
            (isActive ? "active" : "") +
            '" data-resort="' +
            rf.resort.id +
            '">' +
            '<div class="mp-header">' +
            '<div class="mp-title">' +
            "<h2>" +
            escapeHtml(resortPrimaryName(rf.resort)) +
            ' <span class="mp-jp">' +
            escapeHtml(resortSecondaryName(rf.resort)) +
            "</span></h2>" +
            '<span style="font-size:0.79rem;color:var(--ink-muted);">' +
            base.elevationM +
            "m-" +
            top.elevationM +
            "m &middot; " +
            escapeHtml(t.aspect) +
            " " +
            escapeHtml(cardinalLabel(rf.resort.aspect)) +
            "</span>" +
            "</div>" +
            '<span class="' +
            badgeClass(mid.current.condition) +
            '">' +
            escapeHtml(condLabel(mid.current.condition)) +
            "</span>" +
            "</div>" +
            '<div class="mp-body">' +
            '<div style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">' +
            '<div class="totals-row">' +
            '<div class="total-cell ' +
            (s24 >= 5 ? "has-snow" : "") +
            '">' +
            '<span class="total-label">' +
            escapeHtml(t.next24h) +
            "</span>" +
            '<span class="total-val num">' +
            fmtCm(s24) +
            '<span style="font-size:0.9rem;font-weight:600;"> cm</span></span>' +
            '<span class="total-sub num">' +
            escapeHtml(t.top) +
            " " +
            fmtCm(top24) +
            " cm</span>" +
            "</div>" +
            '<div class="total-cell ' +
            (s72 >= 15 ? "has-snow" : "") +
            '">' +
            '<span class="total-label">' +
            escapeHtml(t.next72h) +
            "</span>" +
            '<span class="total-val num">' +
            fmtCm(s72) +
            '<span style="font-size:0.9rem;font-weight:600;"> cm</span></span>' +
            '<span class="total-sub num">' +
            escapeHtml(t.mid) +
            " " +
            mid.elevationM +
            " m</span>" +
            "</div>" +
            '<div class="total-cell">' +
            '<span class="total-label">' +
            escapeHtml(t.next7d) +
            "</span>" +
            '<span class="total-val num">' +
            fmtCm(s7d) +
            '<span style="font-size:0.9rem;font-weight:600;"> cm</span></span>' +
            '<span class="total-sub num">' +
            escapeHtml(state.slrMode === "madapow" ? t.slrMadapow : t.slrBase) +
            "</span>" +
            "</div>" +
            "</div>" +
            '<div class="fl-strip ' +
            (snowToBase ? "" : "high") +
            '">' +
            "<span>" +
            escapeHtml(snowToBase ? t.snowToBase : t.snowAboveBase) +
            "</span>" +
            '<span class="num">' +
            escapeHtml(t.freezeShort) +
            " " +
            fl +
            "m &middot; " +
            escapeHtml(t.snowLineShort) +
            " " +
            snowLine +
            "m</span>" +
            "</div>" +
            "</div>" +
            '<div class="elev-stack">' +
            renderElevRow(t.top, top) +
            renderElevRow(t.mid, mid) +
            renderElevRow(t.base, base) +
            "</div>" +
            "</div>" +
            opsStrip +
            "</article>"
          );
        })
        .join("");

      const grid = document.getElementById("home-grid");
      grid.innerHTML = html;
      grid.querySelectorAll("[data-resort]").forEach((el) => {
        el.addEventListener("click", () => selectResort(el.getAttribute("data-resort"), false));
      });
    }

    function renderElevRow(name, band) {
      return (
        '<div class="elev-row">' +
        '<span class="elev-name">' +
        escapeHtml(name) +
        "</span>" +
        '<span class="elev-m num">' +
        band.elevationM +
        " m</span>" +
        '<span class="elev-temp num">' +
        fmtTemp(band.current.tempC) +
        "</span>" +
        '<span class="elev-wind num">' +
        Math.round(band.current.windKmh) +
        " " +
        escapeHtml(cardinalLabel(band.current.windCardinal)) +
        "</span>" +
        "</div>"
      );
    }

    function renderDetailForecast() {
      const rf = getActiveResort();
      if (!rf) return;
      const t = tr();

      const availableBands = ["top", "mid", "base"];
      if (rf.bands.custom) availableBands.push("custom");
      if (!availableBands.includes(state.selectedBand)) {
        state.selectedBand = "mid";
      }

      const band = rf.bands[state.selectedBand];
      const days = band.days.slice(0, 6);

      const expandedColsByDay = days.map((d) => {
        const isExpanded =
          state.expandedDays.has(d.date) &&
          Array.isArray(d.threeHourly) &&
          d.threeHourly.length > 0;
        const slots = isExpanded ? d.threeHourly : d.periods;
        return {
          day: d,
          isExpanded,
          slots: slots.map((p, idx) => ({
            ...p,
            is3h: isExpanded,
            displaySlot: isExpanded ? p.label : t.slots[p.slot] || p.slot,
            isDayEnd: idx === slots.length - 1,
          })),
        };
      });

      const allPeriods = expandedColsByDay.flatMap((entry) => entry.slots);
      const anyExpanded = expandedColsByDay.some((e) => e.isExpanded);
      const allExpanded = expandedColsByDay.every((e) => e.isExpanded);

      const maxSnow = Math.max(
        10,
        ...allPeriods.map((p) => snowVal(p, "snowCm"))
      );

      const mc = rf.modelComparison;
      const modelChips = [
        mc.byModelMidElevation.jma_msm.available
          ? '<span class="model-chip num">JMA MSM 5km <strong>' +
            fmtCm(mc.byModelMidElevation.jma_msm.next24hSnowCm) +
            " cm</strong> / 24h</span>"
          : "",
        mc.byModelMidElevation.ecmwf.available
          ? '<span class="model-chip num">ECMWF <strong>' +
            fmtCm(mc.byModelMidElevation.ecmwf.next24hSnowCm) +
            " cm</strong> / 24h</span>"
          : "",
        mc.byModelMidElevation.gfs.available
          ? '<span class="model-chip num">GFS <strong>' +
            fmtCm(mc.byModelMidElevation.gfs.next24hSnowCm) +
            " cm</strong> / 24h</span>"
          : "",
        '<span class="model-chip">' +
          escapeHtml(t.agreement) +
          ": <strong>" +
          escapeHtml(t.conf[mc.confidence] || mc.confidence) +
          "</strong></span>",
      ].join("");

      const bandLabelMap = { top: t.top, mid: t.mid, base: t.base, custom: t.custom };
      const bandButtons = availableBands
        .map((key) => {
          const b = rf.bands[key];
          return (
            '<button type="button" data-band="' +
            key +
            '" aria-pressed="' +
            String(key === state.selectedBand) +
            '">' +
            escapeHtml(bandLabelMap[key] || b.label) +
            " " +
            b.elevationM +
            "m</button>"
          );
        })
        .join("");

      const dayHeaders = expandedColsByDay
        .map(({ day: d, isExpanded, slots }) => {
          const dSnow = snowVal(d, "snowCm");
          const dow = t.days[d.dayOfWeek] || d.dayOfWeek;
          const dateLabel =
            state.lang === "ja"
              ? Number(d.date.slice(5, 7)) + "/" + Number(d.date.slice(8, 10)) + "(" + dow + ")"
              : dow + " " + d.date.slice(5);
          return (
            '<th colspan="' +
            slots.length +
            '" class="day-head ' +
            (isExpanded ? "expanded" : "") +
            '">' +
            '<button type="button" class="day-head-btn" data-toggle-day="' +
            d.date +
            '">' +
            "<span>" +
            escapeHtml(dateLabel) +
            "</span>" +
            (dSnow >= 1
              ? '<span class="num" style="color:var(--snow-deep);">' +
                fmtCm(dSnow) +
                " cm</span>"
              : "") +
            '<span class="day-caret">' +
            (isExpanded ? "&#9662; 3h" : "&#9656;") +
            "</span>" +
            "</button></th>"
          );
        })
        .join("");

      const slotHeaders = allPeriods
        .map(
          (p) =>
            '<th class="slot-head ' +
            (p.is3h ? "is-3h " : "") +
            (p.isDayEnd ? "day-end" : "") +
            '">' +
            escapeHtml(p.displaySlot) +
            "</th>"
        )
        .join("");

      const snowRow = allPeriods
        .map((p) => {
          const s = snowVal(p, "snowCm");
          const h = s >= 0.5 ? Math.max(5, Math.round((s / maxSnow) * 34)) : 0;
          return (
            '<td class="' +
            (p.isDayEnd ? "day-end" : "") +
            '">' +
            '<div class="snow-bar-wrap">' +
            (s >= 0.5
              ? '<span class="snow-num num">' +
                fmtCm(s) +
                '</span><div class="snow-bar ' +
                (s >= 10 ? "heavy" : "") +
                '" style="height:' +
                h +
                'px;"></div>'
              : '<span class="snow-zero num">0</span>') +
            "</div></td>"
          );
        })
        .join("");

      const rainRow = allPeriods
        .map(
          (p) =>
            '<td class="num ' +
            (p.isDayEnd ? "day-end" : "") +
            '">' +
            (p.rainMm >= 0.5
              ? '<span class="rain-num">' + p.rainMm.toFixed(1) + "</span>"
              : '<span class="snow-zero">0</span>') +
            "</td>"
        )
        .join("");

      const tempRow = allPeriods
        .map(
          (p) =>
            '<td class="num ' +
            (p.isDayEnd ? "day-end" : "") +
            '"><strong>' +
            fmtTemp(p.tempMaxC) +
            '</strong><div style="font-size:0.72rem;color:var(--ink-muted);">' +
            fmtTemp(p.tempMinC) +
            "</div></td>"
        )
        .join("");

      const chillRow = allPeriods
        .map(
          (p) =>
            '<td class="num ' +
            (p.isDayEnd ? "day-end" : "") +
            '" style="color:var(--ink-secondary);">' +
            fmtTemp(p.windChillMinC) +
            "</td>"
        )
        .join("");

      const flRow = allPeriods
        .map((p) => {
          const isWarm = p.snowLineMaxM > band.elevationM;
          return (
            '<td class="num fl-cell ' +
            (isWarm ? "warm" : "cold") +
            " " +
            (p.isDayEnd ? "day-end" : "") +
            '">' +
            p.freezingLevelMaxM +
            "</td>"
          );
        })
        .join("");

      const windRow = allPeriods
        .map((p) => {
          const rot = (p.windDirectionDeg + 180) % 360;
          return (
            '<td class="num ' +
            (p.isDayEnd ? "day-end" : "") +
            '">' +
            '<div class="wind-cell">' +
            '<span class="wind-arrow" style="transform:rotate(' +
            rot +
            'deg);" title="' +
            escapeHtml(cardinalLabel(p.windCardinal)) +
            '">&uarr;</span>' +
            "<span>" +
            Math.round(p.windAvgKmh) +
            "</span>" +
            "</div></td>"
          );
        })
        .join("");

      const condRow = allPeriods
        .map(
          (p) =>
            '<td class="cond-cell ' +
            (p.isDayEnd ? "day-end" : "") +
            '">' +
            escapeHtml(condLabel(p.condition, true)) +
            "</td>"
        )
        .join("");

      const panel = document.getElementById("detail-panel");
      panel.innerHTML =
        '<div class="section-head">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        "<h3>" +
        escapeHtml(resortPrimaryName(rf.resort, true)) +
        ' <span class="region-pill">' +
        escapeHtml(prefLabel(rf.resort.prefecture)) +
        "</span></h3>" +
        '<div class="segmented" role="group" aria-label="Elevation band">' +
        bandButtons +
        "</div>" +
        '<button type="button" class="btn" id="toggle-all-3h-btn">' +
        escapeHtml(allExpanded ? t.compactView : anyExpanded ? t.collapse3h : t.all3h) +
        "</button>" +
        (rf.resort.officialStatusUrl
          ? '<a class="status-link-btn" href="' +
            escapeHtml(rf.resort.officialStatusUrl) +
            '" target="_blank" rel="noreferrer">' +
            escapeHtml(t.officialBtn) +
            " &#8599;</a>"
          : "") +
        '<span style="font-size:0.76rem;color:var(--ink-muted);">' +
        escapeHtml(t.tapDayHint) +
        "</span>" +
        "</div>" +
        '<div class="model-strip">' +
        modelChips +
        "</div>" +
        "</div>" +
        '<div class="table-scroll">' +
        '<table class="sf-grid">' +
        "<thead>" +
        '<tr><th class="row-label" rowspan="2">' +
        escapeHtml(t.metric) +
        "</th>" +
        dayHeaders +
        "</tr>" +
        "<tr>" +
        slotHeaders +
        "</tr>" +
        "</thead>" +
        "<tbody>" +
        '<tr><td class="row-label">' + escapeHtml(t.rowSnow) + "</td>" + snowRow + "</tr>" +
        '<tr><td class="row-label">' + escapeHtml(t.rowRain) + "</td>" + rainRow + "</tr>" +
        '<tr><td class="row-label">' + escapeHtml(t.rowTemp) + "</td>" + tempRow + "</tr>" +
        '<tr><td class="row-label">' + escapeHtml(t.rowChill) + "</td>" + chillRow + "</tr>" +
        '<tr><td class="row-label">' + escapeHtml(t.rowFl) + "</td>" + flRow + "</tr>" +
        '<tr><td class="row-label">' + escapeHtml(t.rowWind) + "</td>" + windRow + "</tr>" +
        '<tr><td class="row-label">' + escapeHtml(t.rowCond) + "</td>" + condRow + "</tr>" +
        "</tbody>" +
        "</table>" +
        "</div>";

      panel.querySelectorAll("[data-band]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedBand = btn.getAttribute("data-band");
          renderDetailForecast();
        });
      });

      panel.querySelectorAll("[data-toggle-day]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const date = btn.getAttribute("data-toggle-day");
          if (state.expandedDays.has(date)) state.expandedDays.delete(date);
          else state.expandedDays.add(date);
          renderDetailForecast();
        });
      });

      const toggleAllBtn = document.getElementById("toggle-all-3h-btn");
      if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", () => {
          if (anyExpanded) {
            state.expandedDays.clear();
          } else {
            days.forEach((d) => state.expandedDays.add(d.date));
          }
          renderDetailForecast();
        });
      }
    }

    function renderOpsPanel() {
      const panel = document.getElementById("ops-panel");
      const ops = state.data?.resortStatuses?.[state.selectedResortId];
      if (!ops) {
        panel.style.display = "none";
        return;
      }

      const t = tr();
      const isJa = state.lang === "ja";
      panel.style.display = "block";
      const isTangram = ops.resortId === "tangram";
      const trailHeading = isTangram ? t.tangramTrailsHead : t.madaraoTrailsHead;

      const filterBtns = (
        isTangram
          ? [
              ["all", t.filterAll],
              ["open", t.filterOpen],
              ["groomed", t.filterGroomed],
              ["ungroomed", t.filterUngroomed],
              ["tree-run", t.filterTree],
            ]
          : [
              ["all", t.filterAll],
              ["open", t.filterOpen],
              ["tree-run", t.filterTree],
              ["park", t.filterParks],
            ]
      )
        .map(
          ([k, label]) =>
            '<button type="button" data-trail-filter="' +
            k +
            '" aria-pressed="' +
            String(state.trailFilter === k) +
            '">' +
            escapeHtml(label) +
            "</button>"
        )
        .join("");

      const filteredTrails = ops.trails.items.filter((item) => {
        if (state.trailFilter === "all") return true;
        if (state.trailFilter === "open")
          return item.status === "open" || item.status === "partial";
        return item.grooming === state.trailFilter;
      });

      const liftHtml = ops.lifts.items
        .map((l) => {
          const primary = isJa ? l.japaneseName : l.name;
          const secondary = isJa ? l.name : l.japaneseName;
          const note = isJa ? l.noteJa || l.note : l.noteEn || l.note;
          const statusText = isJa ? l.statusLabelJa || l.statusLabel : l.statusLabel;
          return (
            '<div class="ops-item">' +
            "<div>" +
            '<div class="ops-item-name">' +
            escapeHtml(primary) +
            "</div>" +
            '<div class="ops-item-sub">' +
            escapeHtml(secondary) +
            (note ? " &middot; " + escapeHtml(note) : "") +
            "</div>" +
            "</div>" +
            '<span class="status-pill ' +
            l.status +
            '">' +
            escapeHtml(statusText) +
            "</span>" +
            "</div>"
          );
        })
        .join("");

      const trailHtml =
        filteredTrails.length > 0
          ? filteredTrails
              .map((item) => {
                const primary = isJa ? item.japaneseName : item.name;
                const secondary = isJa ? item.name : item.japaneseName;
                const note = isJa ? item.noteJa || item.note : item.noteEn || item.note;
                const statusText = isJa
                  ? item.statusLabelJa || item.statusLabel
                  : item.statusLabel;
                const gLabel = t.groom[item.grooming] || "";
                return (
                  '<div class="ops-item">' +
                  "<div>" +
                  '<div class="ops-item-name">' +
                  escapeHtml(primary) +
                  "</div>" +
                  '<div class="ops-item-sub">' +
                  escapeHtml(secondary) +
                  (note ? " &middot; " + escapeHtml(note) : "") +
                  "</div>" +
                  "</div>" +
                  '<div class="ops-item-right">' +
                  (gLabel
                    ? '<span class="groom-tag ' +
                      item.grooming +
                      '">' +
                      escapeHtml(gLabel) +
                      "</span>"
                    : "") +
                  '<span class="status-pill ' +
                  item.status +
                  '">' +
                  escapeHtml(statusText) +
                  "</span>" +
                  "</div>" +
                  "</div>"
                );
              })
              .join("")
          : '<div class="ops-item" style="grid-column:1/-1;color:var(--ink-muted);">' +
            escapeHtml(t.noTrailsMatch) +
            "</div>";

      const fetchedFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(ops.fetchedAt));

      const noticeText = isJa
        ? ops.noticeJa || ops.notice
        : ops.noticeEn || ops.notice || ops.noticeJa;
      const qualText = isJa
        ? ops.snowQualityJa || ops.snowQuality
        : ops.snowQuality;
      const resortHeadingName = isJa ? ops.resortNameJa || ops.resortName : ops.resortName;

      panel.innerHTML =
        '<div class="section-head">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        "<h3>" +
        escapeHtml(resortHeadingName + " " + t.opsTitleSuffix) +
        "</h3>" +
        '<span class="status-pill ' +
        (ops.lifts.openCount > 0 ? "open" : "closed") +
        ' num">' +
        escapeHtml(t.lifts) +
        " " +
        ops.lifts.openCount +
        "/" +
        ops.lifts.totalCount +
        "</span>" +
        '<span class="status-pill ' +
        (ops.trails.openCount > 0 ? "open" : "closed") +
        ' num">' +
        escapeHtml(isTangram ? t.trails : t.treeParks) +
        " " +
        ops.trails.openCount +
        "/" +
        ops.trails.totalCount +
        "</span>" +
        (ops.reportedSnowDepthCm !== null
          ? '<span class="region-pill num">' +
            escapeHtml(t.resortBase) +
            ": " +
            ops.reportedSnowDepthCm +
            " cm</span>"
          : "") +
        (qualText
          ? '<span class="region-pill">' +
            escapeHtml(t.quality) +
            ": " +
            escapeHtml(qualText) +
            "</span>"
          : "") +
        "</div>" +
        '<div style="display:flex;align-items:center;gap:10px;">' +
        '<span style="font-size:0.76rem;color:var(--ink-muted);">' +
        escapeHtml(t.synced) +
        " " +
        fetchedFmt +
        " JST</span>" +
        '<a class="status-link-btn" href="' +
        escapeHtml(ops.sourceUrl) +
        '" target="_blank" rel="noreferrer">' +
        escapeHtml(t.officialBoard) +
        " &#8599;</a>" +
        "</div>" +
        "</div>" +
        '<div class="ops-body">' +
        (noticeText
          ? '<div class="ops-notice">' + escapeHtml(noticeText) + "</div>"
          : "") +
        '<div class="ops-columns">' +
        "<div>" +
        '<div class="ops-subhead"><h4>' +
        escapeHtml(t.liftsOpenLabel(ops.lifts.openCount, ops.lifts.totalCount)) +
        "</h4></div>" +
        '<div class="ops-list">' +
        liftHtml +
        "</div>" +
        "</div>" +
        "<div>" +
        '<div class="ops-subhead">' +
        "<h4>" +
        escapeHtml(trailHeading) +
        "</h4>" +
        '<div class="segmented" role="group" aria-label="Filter trails">' +
        filterBtns +
        "</div>" +
        "</div>" +
        '<div class="trail-grid">' +
        trailHtml +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>";

      panel.querySelectorAll("[data-trail-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.trailFilter = btn.getAttribute("data-trail-filter");
          renderOpsPanel();
        });
      });
    }

    function renderAreaTable() {
      if (!state.data?.summaries) return;
      const t = tr();
      const q = state.searchQuery;

      let list = state.data.summaries.filter((rf) => {
        if (q.length > 0) {
          const hay = (
            rf.resort.name +
            " " +
            rf.resort.shortName +
            " " +
            rf.resort.japaneseName +
            " " +
            rf.resort.region +
            " " +
            rf.resort.prefecture +
            " " +
            prefLabel(rf.resort.prefecture)
          ).toLowerCase();
          return hay.includes(q);
        }
        return matchesRegion(rf.resort, state.selectedRegion);
      });

      if (state.sortBy === "24h") {
        list = [...list].sort(
          (a, b) =>
            snowVal(b.bands.mid.totals, "next24hSnowCm") -
            snowVal(a.bands.mid.totals, "next24hSnowCm")
        );
      } else if (state.sortBy === "72h") {
        list = [...list].sort(
          (a, b) =>
            snowVal(b.bands.mid.totals, "next72hSnowCm") -
            snowVal(a.bands.mid.totals, "next72hSnowCm")
        );
      }

      const countLabel = document.getElementById("resort-count-label");
      countLabel.textContent =
        q.length > 0 ? t.showingMatches(list.length) : t.showingCount(list.length);

      const tbody = document.getElementById("area-tbody");
      if (list.length === 0) {
        tbody.innerHTML =
          '<tr><td colspan="7" style="color:var(--ink-muted);padding:16px 12px;">' +
          escapeHtml(t.noMatches(state.searchQuery)) +
          "</td></tr>";
        return;
      }

      tbody.innerHTML = list
        .map((rf) => {
          const mid = rf.bands.mid;
          const top = rf.bands.top;
          const base = rf.bands.base;
          const s24 = snowVal(mid.totals, "next24hSnowCm");
          const s72 = snowVal(mid.totals, "next72hSnowCm");
          const s7d = snowVal(mid.totals, "next7dSnowCm");
          const selected = rf.resort.id === state.selectedResortId;

          return (
            '<tr data-resort="' +
            rf.resort.id +
            '" class="' +
            (selected ? "selected" : "") +
            '">' +
            "<td>" +
            '<div class="resort-cell-name">' +
            escapeHtml(resortPrimaryName(rf.resort)) +
            "</div>" +
            '<div class="resort-cell-meta">' +
            escapeHtml(resortLocationSubtitle(rf.resort)) +
            " &middot; " +
            base.elevationM +
            "-" +
            top.elevationM +
            " m</div>" +
            "</td>" +
            '<td class="num-col num"><span class="snow-pill ' +
            (s24 >= 10 ? "strong" : "") +
            '">' +
            fmtCm(s24) +
            " cm</span></td>" +
            '<td class="num-col num"><span class="snow-pill ' +
            (s72 >= 25 ? "strong" : "") +
            '">' +
            fmtCm(s72) +
            " cm</span></td>" +
            '<td class="num-col num">' +
            fmtCm(s7d) +
            " cm</td>" +
            '<td class="num-col num">' +
            fmtTemp(top.current.tempC) +
            " / " +
            fmtTemp(base.current.tempC) +
            "</td>" +
            '<td class="num-col num">' +
            mid.current.snowLineM +
            " m</td>" +
            '<td><span class="' +
            badgeClass(mid.current.condition) +
            '">' +
            escapeHtml(condLabel(mid.current.condition)) +
            "</span></td>" +
            "</tr>"
          );
        })
        .join("");

      tbody.querySelectorAll("[data-resort]").forEach((tr) => {
        tr.addEventListener("click", () =>
          selectResort(tr.getAttribute("data-resort"), true)
        );
      });
    }

    function renderObservations() {
      const t = tr();
      const isJa = state.lang === "ja";
      const obs = state.data.observations || [];
      const list = document.getElementById("obs-list");
      const timeEl = document.getElementById("amedas-time");

      if (!obs.length) {
        timeEl.textContent = t.amedasNear;
        list.innerHTML =
          '<div class="obs-row" style="color:var(--ink-muted);">' +
          escapeHtml(t.amedasUnavailable) +
          "</div>";
        return;
      }

      if (obs[0].observedAt) {
        const dt = new Date(obs[0].observedAt);
        timeEl.textContent =
          t.observed +
          " " +
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Tokyo",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(dt) +
          " JST";
      }

      list.innerHTML = obs
        .map((st) => {
          const depth =
            st.snowDepthCm !== null ? st.snowDepthCm + " cm" : "n/a";
          const delta =
            st.snow24hCm !== null && st.snow24hCm > 0
              ? "+" + st.snow24hCm + " cm / 24h"
              : st.snow6hCm !== null && st.snow6hCm > 0
              ? "+" + st.snow6hCm + " cm / 6h"
              : t.baseDepth;

          return (
            '<div class="obs-row">' +
            "<div>" +
            '<div class="obs-name">' +
            escapeHtml(isJa ? st.japaneseName : st.name) +
            "</div>" +
            '<div class="obs-sub">' +
            escapeHtml(isJa ? st.name : st.japaneseName) +
            " &middot; " +
            st.elevationM +
            " m &middot; " +
            st.distanceKmFromMadarao +
            " km</div>" +
            "</div>" +
            '<div class="obs-metric">' +
            '<div class="obs-metric-val num">' +
            fmtTemp(st.tempC) +
            "</div>" +
            '<div class="obs-metric-label">' +
            escapeHtml(t.airTemp) +
            "</div>" +
            "</div>" +
            '<div class="obs-metric">' +
            '<div class="obs-metric-val num" style="color:var(--snow-deep);">' +
            depth +
            "</div>" +
            '<div class="obs-metric-label">' +
            escapeHtml(delta) +
            "</div>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    async function selectResort(resortId, scrollToDetail = false) {
      if (!resortId) return;
      state.selectedResortId = resortId;
      state.trailFilter = "all";
      renderHomeMountains();
      renderAreaTable();
      renderOpsPanel();
      renderWeatherMap();
      try {
        await ensureForecastLoaded(resortId, false);
        renderDetailForecast();
      } catch (err) {
        document.getElementById("detail-panel").innerHTML =
          '<div class="error-banner">' +
          escapeHtml(err.message || String(err)) +
          "</div>";
      }
      if (scrollToDetail) {
        document.getElementById("detail-panel").scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    }

    applyStaticTranslations();
    fetchForecasts(false);
    setInterval(() => fetchForecasts(false), 15 * 60 * 1000);
  </script>
</body>
</html>`;
}
