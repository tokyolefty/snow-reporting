export function renderDashboardHtml(): string {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="theme-color" content="#18222f" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/logo.png" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Sans+JP:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Shippori+Mincho:wght@500;600&display=swap" />
  <title>Shiki 4 · Maison de Kuma — Snowball Family</title>
  <style>
    :root {
      color-scheme: light;
      /* Maison de Kuma brand palette (maisondekuma.com) */
      --kuma-navy: #18222f;
      --kuma-slate: #2b3d52;
      --powder-white: #f9f8f6;
      --washi-stone: #efece6;
      --hinoki-gold: #b89763;
      --hinoki-gold-bright: #cdae72;
      --aged-bronze: #9a7b4c;
      --charcoal-ink: #1e2631;
      --alpine-slate: #5c6672;

      /* Day mode: Powder White & Washi Stone */
      --bg: var(--powder-white);
      --surface: #ffffff;
      --surface-subtle: var(--washi-stone);
      --surface-hover: #e6e1d7;
      --border: #ded8cc;
      --border-strong: #c8bca7;

      --ink: var(--kuma-navy);
      --ink-secondary: var(--alpine-slate);
      --ink-muted: #78808a;

      --gold: var(--hinoki-gold);
      --gold-deep: var(--aged-bronze);
      --gold-tint: #f5efe3;
      --gold-tint-strong: #e7d9bf;

      /* Data-viz & semantic roles harmonized with Kuma Navy & Hinoki Gold */
      --snow: #2b4c73;
      --snow-deep: #18222f;
      --snow-tint: #eaeff5;
      --snow-tint-strong: #d3deec;

      --freeze: #2d6860;
      --freeze-tint: #e8f1ef;

      --warn: #9a6b2f;
      --warn-tint: #f6efe2;

      --rain: #9e473b;
      --rain-tint: #f6eae8;

      --radius-sm: 3px;
      --radius-md: 4px;
      --font-display: "Cormorant Garamond", "Shippori Mincho", Georgia, "Hiragino Mincho ProN", serif;
      --font-sans: "Plus Jakarta Sans", "Noto Sans JP", -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Yu Gothic UI", system-ui, sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    }

    :root[data-theme="dark"] {
      color-scheme: dark;
      /* Night mode: Kuma Navy & Hinoki Gold (low-glare chalet evening) */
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
      --gold-tint: rgba(184, 151, 99, 0.16);
      --gold-tint-strong: rgba(184, 151, 99, 0.34);

      --snow: #8bb4dc;
      --snow-deep: #c4ddf4;
      --snow-tint: rgba(139, 180, 220, 0.15);
      --snow-tint-strong: rgba(139, 180, 220, 0.3);

      --freeze: #75b8ae;
      --freeze-tint: rgba(117, 184, 174, 0.15);

      --warn: #d8a962;
      --warn-tint: rgba(216, 169, 98, 0.16);

      --rain: #d98276;
      --rain-tint: rgba(217, 130, 118, 0.16);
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
      padding: 14px 20px 22px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    /* Full-bleed Kuma Navy architectural header bar (matching maisondekuma.com) */
    .topbar {
      background: var(--kuma-navy);
      color: var(--powder-white);
      border-bottom: 2px solid rgba(184, 151, 99, 0.65);
    }

    .topbar-inner {
      max-width: 1480px;
      margin: 0 auto;
      padding: 10px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 18px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 0;
    }

    .brand-logo-link {
      display: block;
      flex-shrink: 0;
      line-height: 0;
      transition: opacity 150ms ease-out;
    }

    .brand-logo-link:hover {
      opacity: 0.92;
    }

    .brand-logo {
      display: block;
      height: 58px;
      width: auto;
      border: 2px solid rgba(184, 151, 99, 0.78);
      background: #1d2733;
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }

    .brand-eyebrow-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px 10px;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--hinoki-gold-bright);
    }

    .brand-family {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.13em;
      text-transform: uppercase;
      color: var(--hinoki-gold-bright);
      text-decoration: none;
      border-bottom: 1px solid rgba(205, 174, 114, 0.35);
      padding-bottom: 1px;
      white-space: nowrap;
      transition: color 150ms ease-out, border-color 150ms ease-out;
    }

    .brand-family:hover {
      color: var(--powder-white);
      border-bottom-color: var(--powder-white);
    }

    .brand-family:focus-visible,
    .brand-logo-link:focus-visible {
      outline: 2px solid var(--hinoki-gold-bright);
      outline-offset: 2px;
    }

    .brand h1 {
      margin: 0;
      font-family: var(--font-display);
      font-size: 1.58rem;
      font-weight: 600;
      line-height: 1.08;
      letter-spacing: 0.005em;
      color: var(--powder-white);
    }

    .brand-sub {
      font-size: 0.78rem;
      color: rgba(249, 248, 246, 0.72);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
      margin-top: 1px;
    }

    .dot-live {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--hinoki-gold-bright);
      display: inline-block;
      margin-right: 6px;
      vertical-align: middle;
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .btn-icon {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .icon-svg {
      display: inline-block;
      vertical-align: middle;
      flex-shrink: 0;
    }

    .clock-pill {
      font-family: var(--font-mono);
      font-size: 0.85rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: var(--radius-sm);
      background: rgba(43, 61, 82, 0.65);
      border: 1px solid rgba(184, 151, 99, 0.45);
      color: var(--powder-white);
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
      font-size: 0.8rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: 2px;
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
      border-color: var(--border-strong);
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
      outline: 2px solid var(--gold);
      outline-offset: 2px;
    }

    /* Controls inside the Kuma Navy topbar */
    .topbar .segmented {
      background: rgba(15, 22, 31, 0.45);
      border-color: rgba(184, 151, 99, 0.32);
    }

    .topbar .segmented button {
      color: rgba(249, 248, 246, 0.72);
    }

    .topbar .segmented button:hover {
      color: var(--powder-white);
      background: rgba(43, 61, 82, 0.65);
    }

    .topbar .segmented button[aria-pressed="true"] {
      background: rgba(184, 151, 99, 0.24);
      color: var(--powder-white);
      border-color: rgba(205, 174, 114, 0.65);
    }

    .topbar .btn {
      background: rgba(43, 61, 82, 0.55);
      border-color: rgba(184, 151, 99, 0.38);
      color: var(--powder-white);
    }

    .topbar .btn:hover {
      background: rgba(184, 151, 99, 0.24);
      border-color: rgba(205, 174, 114, 0.7);
      color: var(--powder-white);
    }

    .elev-control {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(43, 61, 82, 0.55);
      border: 1px solid rgba(184, 151, 99, 0.38);
      border-radius: var(--radius-sm);
      padding: 4px 9px;
      font-size: 0.8rem;
      color: rgba(249, 248, 246, 0.78);
    }

    .elev-input {
      width: 58px;
      border: none;
      background: transparent;
      color: var(--powder-white);
      font-family: var(--font-mono);
      font-size: 0.84rem;
      font-weight: 600;
      text-align: right;
    }

    /* Alert & Morning Briefing ribbon */
    .alert-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px 14px;
      padding: 9px 14px;
      border-radius: var(--radius-md);
      background: var(--gold-tint);
      border: 1px solid var(--gold-tint-strong);
      color: var(--ink);
      font-size: 0.88rem;
      font-weight: 600;
    }

    .alert-bar.quiet {
      background: var(--surface);
      border-color: var(--border);
      font-weight: 500;
      color: var(--ink-secondary);
    }

    .alert-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .gear-cue {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.79rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 999px;
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      color: var(--ink);
    }

    .alert-tag {
      font-size: 0.68rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      padding: 4px 8px;
      border-radius: 2px;
      background: var(--kuma-navy);
      color: var(--hinoki-gold-bright);
      border: 1px solid rgba(184, 151, 99, 0.45);
      white-space: nowrap;
    }

    .alert-bar.quiet .alert-tag {
      background: var(--surface-subtle);
      color: var(--gold-deep);
      border-color: var(--border);
    }

    .leader-link {
      appearance: none;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--ink);
      font-family: inherit;
      font-size: 0.79rem;
      font-weight: 600;
      padding: 4px 11px;
      border-radius: 999px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: border-color 150ms ease-out, background-color 150ms ease-out;
    }

    .leader-link:hover {
      border-color: var(--gold);
      background: var(--surface-hover);
    }

    /* Home mountain twin panels (Tangram + Madarao) */
    .home-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .mountain-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 13px 15px;
      cursor: pointer;
      transition: border-color 160ms ease-out, background-color 160ms ease-out;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .mountain-panel:hover {
      border-color: var(--border-strong);
    }

    .mountain-panel.active {
      border-color: var(--gold);
      box-shadow: 0 0 0 1px var(--gold);
    }

    .mp-proximity {
      display: inline-flex;
      align-items: center;
      font-family: var(--font-sans);
      font-size: 0.66rem;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      padding: 2px 7px;
      border-radius: 2px;
      background: var(--gold-tint);
      color: var(--gold-deep);
      border: 1px solid var(--gold-tint-strong);
    }

    .ops-kpi-clickable {
      cursor: pointer;
      transition: border-color 140ms ease-out, transform 140ms ease-out;
    }

    .ops-kpi-clickable:hover {
      border-color: var(--gold);
    }

    /* Tactile Main-Stage Action Buttons for Stand Tablet (clear tap affordance without hover) */
    .stage-tabs {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }

    .stage-tab {
      appearance: none;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--ink);
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      min-height: 48px;
      padding: 10px 14px;
      border-radius: var(--radius-md);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 2px 5px rgba(24, 34, 47, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.65);
      transition: background-color 140ms ease-out, color 140ms ease-out, border-color 140ms ease-out, transform 90ms ease-out, box-shadow 140ms ease-out;
      -webkit-tap-highlight-color: transparent;
    }

    :root[data-theme="dark"] .stage-tab {
      background: linear-gradient(180deg, #25364b 0%, #1e2c3e 100%);
      border-color: #485f7a;
      color: var(--powder-white);
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.09);
    }

    .stage-tab .icon-svg {
      color: var(--gold-deep);
    }

    :root[data-theme="dark"] .stage-tab .icon-svg {
      color: var(--hinoki-gold-bright);
    }

    .stage-tab .tab-chevron {
      font-size: 0.95rem;
      line-height: 1;
      color: var(--ink-muted);
      margin-left: 2px;
      opacity: 0.8;
    }

    .stage-tab:hover {
      border-color: var(--gold);
      background: var(--surface-subtle);
    }

    :root[data-theme="dark"] .stage-tab:hover {
      border-color: var(--hinoki-gold-bright);
      background: linear-gradient(180deg, #2c4058 0%, #24354a 100%);
    }

    .stage-tab:active {
      transform: translateY(1px);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    }

    .stage-tab[aria-selected="true"] {
      background: var(--kuma-navy);
      color: var(--powder-white);
      border-color: var(--gold);
      font-weight: 700;
      box-shadow: 0 2px 10px rgba(24, 34, 47, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.12);
    }

    .stage-tab[aria-selected="true"] .icon-svg {
      color: var(--hinoki-gold-bright);
    }

    :root[data-theme="dark"] .stage-tab[aria-selected="true"] {
      background: linear-gradient(180deg, #d3b579 0%, #b89763 100%);
      color: #141d28;
      border-color: #e4ca93;
      box-shadow: 0 3px 12px rgba(184, 151, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.35);
    }

    :root[data-theme="dark"] .stage-tab[aria-selected="true"] .icon-svg {
      color: #141d28;
    }

    .stage-tab[aria-selected="true"] .tab-chevron {
      display: none;
    }

    .stage-tab:focus-visible {
      outline: 2px solid var(--gold);
      outline-offset: 2px;
    }

    .tab-pill {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(184, 151, 99, 0.18);
      border: 1px solid rgba(205, 174, 114, 0.45);
      color: var(--gold-deep);
    }

    :root[data-theme="dark"] .tab-pill {
      color: var(--hinoki-gold-bright);
    }

    .stage-tab[aria-selected="true"] .tab-pill {
      background: rgba(255, 255, 255, 0.16);
      border-color: rgba(205, 174, 114, 0.55);
      color: var(--powder-white);
    }

    :root[data-theme="dark"] .stage-tab[aria-selected="true"] .tab-pill {
      background: rgba(20, 29, 40, 0.18);
      border-color: rgba(20, 29, 40, 0.32);
      color: #141d28;
    }

    .stage-pane {
      display: none;
    }

    .stage-pane.active {
      display: block;
    }

    .stage-pane.lower-grid.active {
      display: grid;
    }

    .mp-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .mp-title {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .mp-title h2 {
      margin: 0;
      font-family: var(--font-display);
      font-size: 1.52rem;
      font-weight: 600;
      line-height: 1.12;
      letter-spacing: 0.005em;
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 8px;
    }

    .mp-jp {
      font-family: var(--font-sans);
      font-size: 0.78rem;
      font-weight: 500;
      color: var(--ink-muted);
    }

    .mp-hero-weather {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
      padding: 6px 11px;
      border-radius: var(--radius-sm);
      background: var(--surface-subtle);
      border: 1px solid var(--border);
    }

    .mp-hero-temp-col {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2px;
    }

    .mp-hero-temp {
      font-size: 1.6rem;
      font-weight: 700;
      line-height: 1;
      letter-spacing: -0.02em;
      color: var(--ink);
    }

    .mp-hero-cond {
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--ink-secondary);
      white-space: nowrap;
    }

    /* Prominent Live Lifts / Trails / Base strip inside home cards */
    .ops-hero-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .ops-kpi {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 9px 11px;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .ops-kpi.is-open {
      border-color: rgba(117, 184, 174, 0.42);
      background: var(--freeze-tint);
    }

    .ops-kpi-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 0.67rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--ink-secondary);
    }

    .ops-kpi.is-open .ops-kpi-top {
      color: var(--freeze);
    }

    .ops-kpi-val {
      display: flex;
      align-items: baseline;
      gap: 5px;
      font-size: 1.32rem;
      font-weight: 750;
      line-height: 1.1;
      color: var(--ink);
    }

    .ops-kpi.is-open .ops-kpi-val {
      color: var(--freeze);
    }

    .ops-kpi-sub {
      font-size: 0.72rem;
      font-weight: 500;
      color: var(--ink-muted);
    }

    .ops-progress {
      height: 4px;
      width: 100%;
      border-radius: 999px;
      background: var(--border);
      overflow: hidden;
    }

    .ops-progress-fill {
      height: 100%;
      border-radius: 999px;
      background: var(--freeze);
      transition: width 240ms ease-out;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.76rem;
      font-weight: 600;
      padding: 3px 9px;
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

    .totals-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .total-cell {
      padding: 8px 11px;
      border-radius: var(--radius-sm);
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .total-cell.has-snow {
      background: var(--snow-tint);
      border-color: var(--snow-tint-strong);
    }

    .total-label {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.68rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--ink-secondary);
    }

    .total-val {
      font-size: 1.42rem;
      font-weight: 750;
      letter-spacing: -0.025em;
      color: var(--ink);
      line-height: 1.15;
    }

    .total-cell.has-snow .total-val {
      color: var(--snow-deep);
    }

    .total-sub {
      font-size: 0.73rem;
      color: var(--ink-muted);
    }

    /* Compact 3-column elevation glance bar inside home panel */
    .elev-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      overflow: hidden;
      font-size: 0.8rem;
    }

    .elev-chip {
      padding: 7px 10px;
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 2px;
      background: var(--surface);
    }

    .elev-chip:last-child {
      border-right: none;
    }

    .elev-chip-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 4px;
    }

    .elev-name {
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--ink-secondary);
    }

    .elev-m {
      color: var(--ink-muted);
      font-size: 0.72rem;
    }

    .elev-chip-vals {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 6px;
    }

    .elev-temp {
      font-size: 0.96rem;
      font-weight: 700;
      color: var(--ink);
    }

    .elev-wind {
      color: var(--ink-secondary);
      font-size: 0.74rem;
    }

    .fl-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 11px;
      border-radius: var(--radius-sm);
      background: var(--freeze-tint);
      color: var(--freeze);
      font-size: 0.8rem;
      font-weight: 600;
    }

    .fl-strip-left {
      display: inline-flex;
      align-items: center;
      gap: 6px;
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
      font-size: 0.74rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--gold-deep);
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
      border-color: var(--gold);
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
      font-family: var(--font-display);
      font-size: 1.26rem;
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: 0.005em;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .region-pill {
      font-family: var(--font-sans);
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 3px 9px;
      border-radius: 999px;
      background: var(--gold-tint);
      color: var(--gold-deep);
      border: 1px solid var(--gold-tint-strong);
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
      background: linear-gradient(180deg, var(--snow-deep) 0%, var(--snow) 100%);
      min-height: 2px;
    }

    .snow-bar.heavy {
      background: linear-gradient(180deg, var(--gold) 0%, var(--snow-deep) 45%, var(--snow) 100%);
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
      display: inline-flex;
      align-items: center;
      gap: 3px;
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
      font-size: 0.7rem;
      font-weight: 600;
      color: var(--ink-secondary);
      line-height: 1.2;
      padding: 7px 4px !important;
    }

    .cond-stack {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
    }

    .row-label-inner {
      display: inline-flex;
      align-items: center;
      gap: 6px;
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
      font-size: 0.69rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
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
    body.kiosk .elev-control,
    body.kiosk .kiosk-hide {
      display: none !important;
    }

    @media (max-width: 1080px) {
      .home-grid,
      .lower-grid {
        grid-template-columns: 1fr;
      }
      .stage-tabs {
        grid-template-columns: repeat(2, minmax(0, 1fr));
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
      .topbar-inner {
        padding: 12px;
      }
      .brand-logo {
        height: 54px;
      }
      .brand h1 {
        font-size: 1.42rem;
      }
      .shell {
        padding: 12px 12px 20px;
      }
      .ops-hero-grid,
      .elev-bar {
        grid-template-columns: 1fr;
      }
      .elev-chip {
        border-right: none;
        border-bottom: 1px solid var(--border);
      }
      .elev-chip:last-child {
        border-bottom: none;
      }
      .search-input {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <a
          class="brand-logo-link"
          href="https://maisondekuma.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Maison de Kuma"
        >
          <img
            class="brand-logo"
            src="/logo.png"
            alt="Maison de Kuma — Madarao, Nagano"
            width="400"
            height="350"
          />
        </a>
        <div class="brand-text">
          <div class="brand-eyebrow-row">
            <a
              class="brand-family"
              id="brand-family"
              href="https://www.snowballjapan.com/properties"
              target="_blank"
              rel="noreferrer"
            >Part of the Snowball Family</a>
          </div>
          <h1 id="app-title">Shiki 4 · Maison de Kuma</h1>
          <div class="brand-sub">
            <span id="status-line"><span class="dot-live"></span>Loading live mountain forecast...</span>
          </div>
        </div>
      </div>

      <div class="controls">
        <div class="clock-pill num" id="jst-clock">--:-- JST</div>

        <div class="segmented" id="lang-toggle" role="group" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" data-lang="ja" aria-pressed="false">日本語</button>
        </div>

        <button type="button" class="btn btn-icon" id="theme-toggle">Light</button>
        <button type="button" class="btn btn-icon" id="refresh-btn">Refresh</button>
      </div>
    </div>
  </header>

  <div class="shell">

    <div id="alert-container"></div>

    <section class="home-grid" id="home-grid" aria-label="Tangram and Madarao conditions">
      <div class="skeleton-block"></div>
      <div class="skeleton-block"></div>
    </section>

    <nav class="stage-tabs" id="stage-tabs" role="tablist" aria-label="Dashboard views">
      <button type="button" class="stage-tab" role="tab" data-tab="forecast" aria-selected="true" id="tab-btn-forecast">
        <span class="tab-label">6-Day Forecast</span>
      </button>
      <button type="button" class="stage-tab" role="tab" data-tab="map" aria-selected="false" id="tab-btn-map">
        <span class="tab-label">Trail &amp; Radar Map</span>
      </button>
      <button type="button" class="stage-tab" role="tab" data-tab="ops" aria-selected="false" id="tab-btn-ops">
        <span class="tab-label">Lifts &amp; Trails</span>
        <span class="tab-pill num" id="tab-ops-badge" style="display:none;"></span>
      </button>
      <button type="button" class="stage-tab" role="tab" data-tab="trips" aria-selected="false" id="tab-btn-trips">
        <span class="tab-label">Day Trips &amp; Roads</span>
      </button>
    </nav>

    <section class="section-panel stage-pane active" id="detail-panel" data-pane="forecast" role="tabpanel" aria-label="Six-day elevation forecast">
      <div class="section-head">
        <h3 id="detail-title">Loading 6-day snow table...</h3>
      </div>
      <div style="padding: 20px;">
        <div class="skeleton-block" style="height: 200px;"></div>
      </div>
    </section>

    <section class="section-panel stage-pane" id="map-panel" data-pane="map" role="tabpanel" aria-label="Live weather and interactive trail map">
      <div class="section-head">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <h3 id="map-title">Interactive Trail Map</h3>
          <span class="region-pill" id="map-resort-pill">Tangram</span>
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
            <a id="trail-map-open-link" class="status-link-btn kiosk-hide" href="https://openskimap.org/" target="_blank" rel="noreferrer">Open Full Map &#8599;</a>
          </div>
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

    <section class="section-panel stage-pane" id="ops-panel" data-pane="ops" role="tabpanel" aria-label="Live lift and trail status"></section>

    <section class="lower-grid stage-pane" id="trips-panel" data-pane="trips" role="tabpanel" aria-label="Nearby day trips and road conditions">
      <div class="section-panel">
        <div class="section-head">
          <h3 id="resorts-heading">Day-Trip Resorts</h3>
          <span id="resort-count-label" style="font-size: 0.78rem; color: var(--ink-muted);">Tap any resort to load its 6-day forecast</span>
        </div>

        <div class="filter-toolbar">
          <div class="segmented" id="region-tabs" role="group" aria-label="Filter resorts by region">
            <button type="button" data-region="nearby" aria-pressed="true">&lt;45 min</button>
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
              <tr><td colspan="7" style="color: var(--ink-muted);">Loading resorts...</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-panel">
        <div class="section-head">
          <h3 id="amedas-heading">Valley &amp; Road Temps</h3>
          <span id="amedas-time" style="font-size: 0.78rem; color: var(--ink-muted);">Iiyama &amp; Shinano-machi</span>
        </div>
        <div class="obs-list" id="obs-list">
          <div class="obs-row" style="color: var(--ink-muted);">Loading live valley stations...</div>
        </div>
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
        pageTitle: "Shiki 4 · Maison de Kuma — Snowball Family",
        appTitle: "Shiki 4 · Maison de Kuma",
        brandFamily: "Part of the Snowball Family",
        loading: "Loading live mountain forecast...",
        updated: "Updated",
        refreshing: " (refreshing)",
        house: "House",
        slrMadapow: "Powder Est.",
        slrBase: "Conservative",
        slrTip: "Powder Est. adjusts for cold fluffy Nagano powder (up to 15:1 snow-to-water). Conservative uses a flat 8:1 ratio.",
        night: "Dark",
        day: "Light",
        refresh: "Refresh",
        updating: "Updating...",
        openSuffix: "open",
        closedLabel: "Closed",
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
        snowAboveElev: (m) => "Snow above " + m + " m",
        confidenceLabel: "Confidence",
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
        resortsHeading: "Day-Trip Resorts",
        regionNearby: "<45 min",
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
        tangramTag: "6 min walk",
        madaraoTag: "Interconnected · 10 min",
        tabForecast: "6-Day Forecast",
        tabMap: "Trail & Radar Map",
        tabOps: "Lifts & Trails",
        tabTrips: "Day Trips & Roads",
        backToTangram: "Tangram",
        opsSelectPrompt: "Live lift & trail status is tracked for Tangram and Madarao.",
        minDrive: "min drive",
        minShort: "min",
        showingMatches: (n) => "Showing " + n + " match" + (n === 1 ? "" : "es") + " across all Japan",
        showingCount: (n) => "Showing " + n + " resorts · Tap any row for 6-day forecast",
        noMatches: (q) => 'No resorts matched "' + q + '". Try Niseko, Hakuba, Shiga, or Zao.',
        amedasHeading: "Valley & Road Temps",
        amedasNear: "Iiyama & Shinano-machi",
        amedasUnavailable: "Live valley observations currently unavailable.",
        stationNotes: {
          "48066": "22 min · Shinkansen & 4WD",
          "48061": "Nearest village · Route 18",
          "48031": "35 min · Village base",
          "54816": "25 min · Myoko approach",
        },
        gearDeepPowder: "Deep powder · Low-light goggles",
        gearFreshSnow: "Fresh snow · Low-light lens",
        gearBluebird: "Bluebird · Sunglasses",
        gearWindy: "Breezy ridge · Warm shell",
        gearCold: "Crisp cold · Extra mid-layer",
        gearWet: "Warm base · Waterproof shell",
        gearStandard: "Groomers · All-conditions lens",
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
          '<a href="https://maisondekuma.com" target="_blank" rel="noreferrer">Maison de Kuma</a> · <a href="https://www.snowballjapan.com/properties" target="_blank" rel="noreferrer">Snowball Japan</a> &middot; Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> (JMA MSM, ECMWF, GFS) and JMA AMeDAS.',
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
        pageTitle: "四季 Shiki 4 · メゾン・ド・クマ — Snowball Japan",
        appTitle: "四季 Shiki 4 · メゾン・ド・クマ",
        brandFamily: "Snowball Japan ファミリー",
        loading: "最新の雪予報を読み込み中...",
        updated: "更新",
        refreshing: "（更新中）",
        house: "自宅標高",
        slrMadapow: "パウダー換算",
        slrBase: "控えめ (8:1)",
        slrTip: "パウダー換算は冷涼な斑尾の軽い新雪（最大15:1）を考慮。控えめは標準の8:1換算。",
        night: "ダーク",
        day: "ライト",
        refresh: "更新",
        updating: "更新中...",
        openSuffix: "運行",
        closedLabel: "運休",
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
        snowAboveElev: (m) => "雪線 " + m + " m 以上",
        confidenceLabel: "予報信頼度",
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
        resortsHeading: "周辺・日帰りスキー場",
        regionNearby: "45分圏内",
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
        tangramTag: "徒歩6分",
        madaraoTag: "連絡コース・車10分",
        tabForecast: "6日間予報",
        tabMap: "コース・レーダー地図",
        tabOps: "リフト・コース",
        tabTrips: "周辺リゾート・道路",
        backToTangram: "タングラム",
        opsSelectPrompt: "リフト・コース実況はタングラムと斑尾高原に対応しています。",
        minDrive: "分（車）",
        minShort: "分",
        showingMatches: (n) => "全国から " + n + " 件ヒット",
        showingCount: (n) => n + " ゲレンデ表示中・タップで6日間予報を表示",
        noMatches: (q) => '「' + q + '」に一致するスキー場がありません（例：ニセコ、白馬、志賀、蔵王）',
        amedasHeading: "周辺エリア・道路気温",
        amedasNear: "飯山・信濃町",
        amedasUnavailable: "周辺の気温実況データを取得できませんでした。",
        stationNotes: {
          "48066": "車22分・飯山駅（新幹線）",
          "48061": "最寄り・信濃町エリア",
          "48031": "車35分・温泉街ベース",
          "54816": "車25分・妙高アクセス",
        },
        gearDeepPowder: "極上パウダー・悪天候レンズ推奨",
        gearFreshSnow: "新雪日和・視界重視ゴーグル",
        gearBluebird: "快晴・サングラス日和",
        gearWindy: "稜線強風・防風シェル推奨",
        gearCold: "厳冬冷え込み・保温レイヤー推奨",
        gearWet: "山麓やや暖か・防水ウェア推奨",
        gearStandard: "圧雪良好・オールラウンドレンズ",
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
          '<a href="https://maisondekuma.com/ja" target="_blank" rel="noreferrer">メゾン・ド・クマ</a> · <a href="https://www.snowballjapan.com/properties" target="_blank" rel="noreferrer">Snowball Japan</a>・気象データ：<a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>（気象庁MSM・ECMWF・GFS）および気象庁アメダス・各スキー場公式情報',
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
    const validTabs = ["forecast", "map", "ops", "trips"];
    const validRegions = ["nearby", "honshu", "north", "all"];
    const validSorts = ["default", "24h", "72h"];
    const validMapLayers = ["snowAccu", "radar", "rain", "wind", "temp850"];
    const initialLang =
      params.get("lang") === "ja" || params.get("lang") === "en"
        ? params.get("lang")
        : localStorage.getItem("madarao-snow-lang") === "ja"
        ? "ja"
        : "en";

    const DEFAULT_RESORT_ID = params.get("resort") || "tangram";
    const isKiosk = params.get("kiosk") === "1";

    const state = {
      lang: initialLang,
      data: null,
      forecastCache: new Map(),
      activeTab: validTabs.includes(params.get("tab")) ? params.get("tab") : "forecast",
      selectedResortId: DEFAULT_RESORT_ID,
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
      lastWeatherMapUrl: "",
      lastTrailMapUrl: "",
    };

    if (isKiosk) {
      document.body.classList.add("kiosk");
      document.addEventListener("click", (e) => {
        const a = e.target && e.target.closest ? e.target.closest("a[target='_blank']") : null;
        if (a) e.preventDefault();
      });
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

    function uiIcon(name, size = 15) {
      const s = 'width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" aria-hidden="true"';
      switch (name) {
        case "snowflake":
          return "<svg " + s + '><line x1="12" y1="2.5" x2="12" y2="21.5"/><polyline points="8.5,6 12,9.5 15.5,6"/><polyline points="8.5,18 12,14.5 15.5,18"/><line x1="3.8" y1="7.2" x2="20.2" y2="16.8"/><polyline points="6.2,11.2 9.4,10.5 8.2,7.5"/><polyline points="17.8,12.8 14.6,13.5 15.8,16.5"/><line x1="20.2" y1="7.2" x2="3.8" y2="16.8"/><polyline points="15.8,7.5 14.6,10.5 17.8,11.2"/><polyline points="8.2,16.5 9.4,13.5 6.2,12.8"/></svg>';
        case "raindrop":
          return "<svg " + s + '><path d="M12 3.2C12 3.2 6.5 10 6.5 14.3a5.5 5.5 0 0 0 11 0C17.5 10 12 3.2 12 3.2z" fill="currentColor" fill-opacity="0.22"/></svg>';
        case "lift":
          return "<svg " + s + '><line x1="3" y1="7" x2="21" y2="3.5"/><line x1="12" y1="5.2" x2="12" y2="12"/><rect x="7.5" y="12" width="9" height="6.5" rx="1.6" fill="currentColor" fill-opacity="0.16"/><line x1="7.5" y1="15.5" x2="16.5" y2="15.5"/><line x1="9.5" y1="18.5" x2="8.5" y2="21"/><line x1="14.5" y1="18.5" x2="15.5" y2="21"/></svg>';
        case "trails":
          return "<svg " + s + '><path d="M3 19l6.5-11 4.2 6.5 2.8-3.8L21 19H3z" fill="currentColor" fill-opacity="0.15"/><path d="M9.5 8l-1.5 3 2 .8 1.4-1.2"/></svg>';
        case "depth":
          return "<svg " + s + '><path d="M4 17c2.5-1.6 5.5-1.6 8 0s5.5 1.6 8 0"/><path d="M4 20.5h16"/><line x1="12" y1="4" x2="12" y2="14"/><polyline points="9,7 12,4 15,7"/><polyline points="9,11 12,14 15,11"/></svg>';
        case "temp":
          return "<svg " + s + '><path d="M14 14.8V5.5a2 2 0 1 0-4 0v9.3a4 4 0 1 0 4 0z"/><circle cx="12" cy="17.5" r="1.4" fill="currentColor"/></svg>';
        case "freeze":
          return "<svg " + s + '><line x1="3" y1="12" x2="21" y2="12" stroke-dasharray="3 2.5"/><polyline points="8,7 12,3 16,7"/><polyline points="8,17 12,21 16,17"/></svg>';
        case "wind":
          return "<svg " + s + '><path d="M3 9h11.5a2.5 2.5 0 1 0-2.3-3.5"/><path d="M3 13.5h15a2.5 2.5 0 1 1-2.2 3.6"/><path d="M3 18h7.5"/></svg>';
        case "sun":
          return "<svg " + s + '><circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.2"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.8" y1="4.8" x2="6.6" y2="6.6"/><line x1="17.4" y1="17.4" x2="19.2" y2="19.2"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.8" y1="19.2" x2="6.6" y2="17.4"/><line x1="17.4" y1="6.6" x2="19.2" y2="4.8"/></svg>';
        case "moon":
          return "<svg " + s + '><path d="M20 14.5A8.2 8.2 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5z" fill="currentColor" fill-opacity="0.18"/></svg>';
        case "refresh":
          return "<svg " + s + '><path d="M20 11a8 8 0 1 0 2 5.3"/><polyline points="20 4 20 11 13 11"/></svg>';
        case "map":
          return "<svg " + s + '><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6" fill="currentColor" fill-opacity="0.12"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>';
        case "car":
          return "<svg " + s + '><path d="M5 17H3v-5l2.2-5h13.6L21 12v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><line x1="9.5" y1="17" x2="14.5" y2="17"/><line x1="4" y1="12" x2="20" y2="12"/></svg>';
        case "calendar":
          return "<svg " + s + '><rect x="3" y="5" width="18" height="16" rx="2" fill="currentColor" fill-opacity="0.1"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
        default:
          return "";
      }
    }

    function weatherIcon(condition, size = 28) {
      const wrap = (inner) =>
        '<svg width="' +
        size +
        '" height="' +
        size +
        '" viewBox="0 0 32 32" fill="none" class="icon-svg" aria-hidden="true">' +
        inner +
        "</svg>";
      const cloudPath =
        '<path d="M9.5 20.5h13.5a4.5 4.5 0 0 0 .8-8.9A6.5 6.5 0 0 0 11.2 9.4 4.8 4.8 0 0 0 9.5 20.5z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>';
      const flake = (cx, cy, r, col) =>
        '<g stroke="' + col + '" stroke-width="1.45" stroke-linecap="round">' +
        '<line x1="' + cx + '" y1="' + (cy - r) + '" x2="' + cx + '" y2="' + (cy + r) + '"/>' +
        '<line x1="' + (cx - r * 0.86) + '" y1="' + (cy - r * 0.5) + '" x2="' + (cx + r * 0.86) + '" y2="' + (cy + r * 0.5) + '"/>' +
        '<line x1="' + (cx + r * 0.86) + '" y1="' + (cy - r * 0.5) + '" x2="' + (cx - r * 0.86) + '" y2="' + (cy + r * 0.5) + '"/>' +
        "</g>";

      switch (condition) {
        case "Blower Powder":
          return wrap(
            '<g stroke="var(--snow-deep)" stroke-width="1.9" stroke-linecap="round">' +
              '<line x1="16" y1="4.5" x2="16" y2="27.5"/>' +
              '<line x1="6" y1="10.2" x2="26" y2="21.8"/>' +
              '<line x1="26" y1="10.2" x2="6" y2="21.8"/>' +
              '<polyline points="12.8,7.4 16,10.2 19.2,7.4" fill="none"/>' +
              '<polyline points="12.8,24.6 16,21.8 19.2,24.6" fill="none"/>' +
            "</g>" +
            '<circle cx="16" cy="16" r="2.6" fill="var(--gold)"/>' +
            '<path d="M25.5 5.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="var(--gold)"/>' +
            '<path d="M6.5 22.5l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" fill="var(--gold)"/>'
          );
        case "Dry Powder":
          return wrap(
            '<g stroke="var(--snow-deep)" stroke-width="1.85" stroke-linecap="round">' +
              '<line x1="16" y1="5" x2="16" y2="27"/>' +
              '<line x1="6.5" y1="10.5" x2="25.5" y2="21.5"/>' +
              '<line x1="25.5" y1="10.5" x2="6.5" y2="21.5"/>' +
              '<polyline points="13,8 16,10.6 19,8" fill="none"/>' +
              '<polyline points="13,24 16,21.4 19,24" fill="none"/>' +
              '<polyline points="8.6,14.3 11.4,13.4 10.6,10.6" fill="none"/>' +
              '<polyline points="23.4,17.7 20.6,18.6 21.4,21.4" fill="none"/>' +
            "</g>" +
            '<circle cx="16" cy="16" r="2.2" fill="var(--snow)"/>'
          );
        case "Fresh Snow":
        case "Heavy Snow":
          return wrap(
            '<g color="var(--ink-secondary)">' + cloudPath + "</g>" +
            flake(10.5, 25.5, 2.3, "var(--snow-deep)") +
            flake(16.5, 27.2, 2.5, "var(--snow-deep)") +
            flake(22.5, 25.5, 2.3, "var(--snow-deep)") +
            (condition === "Heavy Snow" ? '<circle cx="13.5" cy="23.5" r="1.1" fill="var(--snow)"/><circle cx="19.5" cy="23.5" r="1.1" fill="var(--snow)"/>' : "")
          );
        case "Mixed / Sleet":
          return wrap(
            '<g color="var(--ink-secondary)">' + cloudPath + "</g>" +
            flake(11.5, 25.8, 2.4, "var(--snow-deep)") +
            '<path d="M18.5 23.2c0 0-2 2.5-2 3.8a2 2 0 0 0 4 0c0-1.3-2-3.8-2-3.8z" fill="var(--rain)"/>' +
            '<path d="M23.5 22.5c0 0-1.6 2-1.6 3.1a1.6 1.6 0 0 0 3.2 0c0-1.1-1.6-3.1-1.6-3.1z" fill="var(--rain)" opacity="0.82"/>'
          );
        case "Rain":
          return wrap(
            '<g color="var(--ink-secondary)">' + cloudPath + "</g>" +
            '<path d="M11 23c0 0-2 2.6-2 4a2 2 0 0 0 4 0c0-1.4-2-4-2-4z" fill="var(--rain)"/>' +
            '<path d="M16.5 24c0 0-2 2.6-2 4a2 2 0 0 0 4 0c0-1.4-2-4-2-4z" fill="var(--rain)"/>' +
            '<path d="M22 23c0 0-2 2.6-2 4a2 2 0 0 0 4 0c0-1.4-2-4-2-4z" fill="var(--rain)"/>'
          );
        case "Partly Cloudy":
          return wrap(
            '<circle cx="11.5" cy="11.5" r="4.6" fill="var(--gold)" fill-opacity="0.28" stroke="var(--gold)" stroke-width="1.6"/>' +
            '<g stroke="var(--gold)" stroke-width="1.5" stroke-linecap="round">' +
              '<line x1="11.5" y1="3.8" x2="11.5" y2="5.4"/>' +
              '<line x1="4.8" y1="11.5" x2="6.4" y2="11.5"/>' +
              '<line x1="6.4" y1="6.4" x2="7.5" y2="7.5"/>' +
              '<line x1="16.6" y1="6.4" x2="15.5" y2="7.5"/>' +
            "</g>" +
            '<path d="M11 23.5h13a4.2 4.2 0 0 0 .7-8.3 5.8 5.8 0 0 0-11-1.7 4.4 4.4 0 0 0-2.7 10z" fill="var(--surface)" stroke="var(--ink-secondary)" stroke-width="1.6" stroke-linejoin="round"/>'
          );
        case "Bluebird":
          return wrap(
            '<circle cx="16" cy="16" r="5.6" fill="var(--gold)" fill-opacity="0.26" stroke="var(--gold)" stroke-width="1.8"/>' +
            '<g stroke="var(--gold)" stroke-width="1.8" stroke-linecap="round">' +
              '<line x1="16" y1="4.5" x2="16" y2="7.5"/>' +
              '<line x1="16" y1="24.5" x2="16" y2="27.5"/>' +
              '<line x1="4.5" y1="16" x2="7.5" y2="16"/>' +
              '<line x1="24.5" y1="16" x2="27.5" y2="16"/>' +
              '<line x1="7.9" y1="7.9" x2="10" y2="10"/>' +
              '<line x1="22" y1="22" x2="24.1" y2="24.1"/>' +
              '<line x1="24.1" y1="7.9" x2="22" y2="10"/>' +
              '<line x1="10" y1="22" x2="7.9" y2="24.1"/>' +
            "</g>"
          );
        default:
          return wrap(
            '<path d="M12.5 16h10.8a3.6 3.6 0 0 0 .6-7.1A5.2 5.2 0 0 0 13.8 7.3 3.9 3.9 0 0 0 12.5 16z" fill="var(--ink-muted)" fill-opacity="0.18" stroke="var(--ink-muted)" stroke-width="1.4" stroke-linejoin="round"/>' +
            '<path d="M8.5 23h13a4.3 4.3 0 0 0 .7-8.5 6 6 0 0 0-11.4-2A4.5 4.5 0 0 0 8.5 23z" fill="var(--surface)" stroke="var(--ink-secondary)" stroke-width="1.65" stroke-linejoin="round"/>'
          );
      }
    }

    function applyStaticTranslations() {
      const t = tr();
      document.documentElement.lang = state.lang;
      document.title = t.pageTitle;
      document.getElementById("app-title").textContent = t.appTitle;
      document.getElementById("brand-family").textContent = t.brandFamily;

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      document.getElementById("theme-toggle").innerHTML =
        uiIcon(isDark ? "sun" : "moon", 14) +
        "<span>" +
        escapeHtml(isDark ? t.day : t.night) +
        "</span>";

      const refreshBtn = document.getElementById("refresh-btn");
      if (!refreshBtn.disabled) {
        refreshBtn.innerHTML =
          uiIcon("refresh", 14) + "<span>" + escapeHtml(t.refresh) + "</span>";
      }

      document.getElementById("tab-btn-forecast").innerHTML =
        uiIcon("calendar", 16) +
        '<span class="tab-label">' +
        escapeHtml(t.tabForecast) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';
      document.getElementById("tab-btn-map").innerHTML =
        uiIcon("map", 16) +
        '<span class="tab-label">' +
        escapeHtml(t.tabMap) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';
      const existingOpsBadge = document.getElementById("tab-ops-badge")?.textContent || "";
      document.getElementById("tab-btn-ops").innerHTML =
        uiIcon("lift", 16) +
        '<span class="tab-label">' +
        escapeHtml(t.tabOps) +
        '</span><span class="tab-pill num" id="tab-ops-badge"' +
        (existingOpsBadge ? "" : ' style="display:none;"') +
        ">" +
        escapeHtml(existingOpsBadge) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';
      document.getElementById("tab-btn-trips").innerHTML =
        uiIcon("car", 16) +
        '<span class="tab-label">' +
        escapeHtml(t.tabTrips) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';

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

    // Theme setup (defaults to dark Kuma Navy chalet theme)
    function applyTheme(theme) {
      if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      localStorage.setItem("mdk-snow-theme", theme);
      applyStaticTranslations();
    }

    const initialTheme =
      params.get("theme") ||
      localStorage.getItem("mdk-snow-theme") ||
      "dark";
    applyTheme(initialTheme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });

    function setSlrMode(mode) {
      state.slrMode = mode === "conservative" ? "conservative" : "madapow";
      renderAll();
    }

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

    // Main-stage tab switcher
    const stageTabsEl = document.getElementById("stage-tabs");
    function setActiveTab(tab) {
      if (!validTabs.includes(tab)) tab = "forecast";
      state.activeTab = tab;
      stageTabsEl.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.setAttribute("aria-selected", String(btn.getAttribute("data-tab") === tab));
      });
      document.querySelectorAll("[data-pane]").forEach((pane) => {
        pane.classList.toggle("active", pane.getAttribute("data-pane") === tab);
      });
      if (tab === "map") {
        renderWeatherMap();
      }
    }
    stageTabsEl.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => setActiveTab(btn.getAttribute("data-tab")));
    });

    // Live weather & trail map controls (iframe lazy-loads only when Map tab is active)
    const mapModeEl = document.getElementById("map-mode-toggle");
    const mapLayersEl = document.getElementById("map-layers");
    const trailControlsEl = document.getElementById("trail-map-controls");
    const mapWrapEl = document.getElementById("map-frame-wrap");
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
      renderWeatherMap();
    }

    function setMapLayer(layer) {
      state.mapLayer = layer;
      mapLayersEl.querySelectorAll("[data-layer]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-layer") === layer));
      });
      renderWeatherMap();
    }

    mapModeEl.querySelectorAll("[data-map-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setMapMode(btn.getAttribute("data-map-mode")));
    });
    mapLayersEl.querySelectorAll("[data-layer]").forEach((btn) => {
      btn.addEventListener("click", () => setMapLayer(btn.getAttribute("data-layer")));
    });
    setMapLayer(state.mapLayer);
    setMapMode(state.mapMode);
    setActiveTab(state.activeTab);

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
      btn.innerHTML = uiIcon("refresh", 14) + "<span>" + escapeHtml(tr().updating) + "</span>";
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
        btn.innerHTML = uiIcon("refresh", 14) + "<span>" + escapeHtml(tr().refresh) + "</span>";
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
      if (state.activeTab !== "map") return;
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

    function buildGearCue(rf) {
      const t = tr();
      const mid = rf.bands.mid;
      const top = rf.bands.top;
      const base = rf.bands.base;
      const s24 = snowVal(mid.totals, "next24hSnowCm");
      const cond = mid.current.condition;
      const wind = top.current.windKmh;
      const tempTop = top.current.tempC;
      const snowAboveBase = mid.current.snowLineM > base.elevationM;

      if (cond === "Rain" || cond === "Mixed / Sleet" || (snowAboveBase && s24 >= 2)) {
        return { icon: "raindrop", text: t.gearWet };
      }
      if (s24 >= 18 || cond === "Blower Powder" || cond === "Dry Powder") {
        return { icon: "snowflake", text: t.gearDeepPowder };
      }
      if (s24 >= 5 || cond === "Fresh Snow" || cond === "Heavy Snow") {
        return { icon: "snowflake", text: t.gearFreshSnow };
      }
      if (wind >= 32) {
        return { icon: "wind", text: t.gearWindy };
      }
      if (cond === "Bluebird" || cond === "Partly Cloudy") {
        return { icon: "sun", text: t.gearBluebird };
      }
      if (tempTop <= -9) {
        return { icon: "temp", text: t.gearCold };
      }
      return { icon: "trails", text: t.gearStandard };
    }

    function renderAlertBanner() {
      const t = tr();
      const summaries = state.data.summaries || [];
      const tangram =
        summaries.find((r) => r.resort.id === "tangram") ||
        summaries.find((r) => r.resort.group === "home") ||
        summaries[0];
      if (!tangram) return;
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

      const m24 = snowVal(tangram.bands.mid.totals, "next24hSnowCm");
      const m72 = snowVal(tangram.bands.mid.totals, "next72hSnowCm");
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
        state.lang === "ja" && tangram.powderAlert.headlineJa
          ? tangram.powderAlert.headlineJa
          : tangram.powderAlert.headline;

      const gear = buildGearCue(tangram);

      const container = document.getElementById("alert-container");
      container.innerHTML =
        '<div class="alert-bar ' +
        (isAlert ? "" : "quiet") +
        '">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        weatherIcon(tangram.bands.mid.current.condition, 24) +
        '<span class="alert-tag">' +
        escapeHtml(tag) +
        "</span>" +
        "<span>" +
        escapeHtml(headline) +
        "</span>" +
        "</div>" +
        '<div class="alert-right">' +
        '<span class="gear-cue">' +
        uiIcon(gear.icon, 13) +
        " " +
        escapeHtml(gear.text) +
        "</span>" +
        '<button type="button" class="leader-link num" data-jump-resort="' +
        leaderResort.resort.id +
        '">' +
        uiIcon("snowflake", 13) +
        " " +
        escapeHtml(t.japanLeader) +
        ": " +
        escapeHtml(resortPrimaryName(leaderResort.resort)) +
        " (" +
        leaderMetric +
        ")</button>" +
        "</div>" +
        "</div>";

      const jumpBtn = container.querySelector("[data-jump-resort]");
      if (jumpBtn) {
        jumpBtn.addEventListener("click", () => {
          selectResort(jumpBtn.getAttribute("data-jump-resort"), false);
          setActiveTab("forecast");
        });
      }
    }

    function renderHomeMountains() {
      const t = tr();
      const summaries = state.data.summaries || [];
      // Put Tangram first (6-min walk from Shiki 4), then interconnected Madarao
      const home = summaries
        .filter((r) => r.resort.group === "home")
        .sort((a, b) => (a.resort.id === "tangram" ? -1 : b.resort.id === "tangram" ? 1 : 0));
      const statuses = state.data.resortStatuses || {};

      // Update live lifts badge on the Lifts & Trails tab
      const activeOps = statuses[state.selectedResortId] || statuses.tangram || statuses.madarao;
      const opsBadge = document.getElementById("tab-ops-badge");
      if (opsBadge) {
        if (activeOps) {
          opsBadge.textContent = activeOps.lifts.openCount + "/" + activeOps.lifts.totalCount;
          opsBadge.style.display = "inline-block";
        } else {
          opsBadge.style.display = "none";
        }
      }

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

          const snowLine = mid.current.snowLineM;
          const snowToBase = snowLine <= base.elevationM;

          const snowQualText =
            state.lang === "ja" ? ops?.snowQualityJa || ops?.snowQuality : ops?.snowQuality;
          const proxTag = rf.resort.id === "tangram" ? t.tangramTag : t.madaraoTag;

          const liftsPct =
            ops && ops.lifts.totalCount > 0
              ? Math.round((ops.lifts.openCount / ops.lifts.totalCount) * 100)
              : 0;
          const trailsPct =
            ops && ops.trails.totalCount > 0
              ? Math.round((ops.trails.openCount / ops.trails.totalCount) * 100)
              : 0;

          const opsHero = ops
            ? '<div class="ops-hero-grid">' +
              '<div class="ops-kpi ops-kpi-clickable ' +
              (ops.lifts.openCount > 0 ? "is-open" : "") +
              '" data-open-ops="' +
              rf.resort.id +
              '">' +
              '<div class="ops-kpi-top"><span>' +
              escapeHtml(t.lifts) +
              "</span>" +
              uiIcon("lift", 15) +
              "</div>" +
              '<div class="ops-kpi-val num">' +
              ops.lifts.openCount +
              "/" +
              ops.lifts.totalCount +
              ' <span class="ops-kpi-sub">' +
              escapeHtml(ops.lifts.openCount > 0 ? t.openSuffix : t.closedLabel) +
              "</span></div>" +
              '<div class="ops-progress"><div class="ops-progress-fill" style="width:' +
              liftsPct +
              '%;"></div></div>' +
              "</div>" +
              '<div class="ops-kpi ops-kpi-clickable ' +
              (ops.trails.openCount > 0 ? "is-open" : "") +
              '" data-open-ops="' +
              rf.resort.id +
              '">' +
              '<div class="ops-kpi-top"><span>' +
              escapeHtml(rf.resort.id === "madarao" ? t.treeParks : t.trails) +
              "</span>" +
              uiIcon("trails", 15) +
              "</div>" +
              '<div class="ops-kpi-val num">' +
              ops.trails.openCount +
              "/" +
              ops.trails.totalCount +
              ' <span class="ops-kpi-sub">' +
              escapeHtml(ops.trails.openCount > 0 ? t.openSuffix : t.closedLabel) +
              "</span></div>" +
              '<div class="ops-progress"><div class="ops-progress-fill" style="width:' +
              trailsPct +
              '%;"></div></div>' +
              "</div>" +
              '<div class="ops-kpi">' +
              '<div class="ops-kpi-top"><span>' +
              escapeHtml(t.baseLabel) +
              "</span>" +
              uiIcon("depth", 15) +
              "</div>" +
              '<div class="ops-kpi-val num">' +
              (ops.reportedSnowDepthCm !== null ? ops.reportedSnowDepthCm + " cm" : "—") +
              "</div>" +
              '<div class="ops-kpi-sub">' +
              escapeHtml(snowQualText || t.liveOps) +
              "</div>" +
              "</div>" +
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
            ' <span class="mp-proximity">' +
            escapeHtml(proxTag) +
            "</span></h2>" +
            '<span style="font-size:0.76rem;color:var(--ink-muted);">' +
            escapeHtml(resortSecondaryName(rf.resort)) +
            " &middot; " +
            base.elevationM +
            "–" +
            top.elevationM +
            " m</span>" +
            "</div>" +
            '<div class="mp-hero-weather">' +
            weatherIcon(mid.current.condition, 40) +
            '<div class="mp-hero-temp-col">' +
            '<span class="mp-hero-temp num">' +
            fmtTemp(mid.current.tempC) +
            "</span>" +
            '<span class="mp-hero-cond">' +
            escapeHtml(condLabel(mid.current.condition)) +
            "</span>" +
            "</div>" +
            "</div>" +
            "</div>" +
            opsHero +
            '<div class="totals-row">' +
            '<div class="total-cell ' +
            (s24 >= 5 ? "has-snow" : "") +
            '">' +
            '<span class="total-label">' +
            uiIcon("snowflake", 13) +
            escapeHtml(t.next24h) +
            "</span>" +
            '<span class="total-val num">' +
            fmtCm(s24) +
            '<span style="font-size:0.86rem;font-weight:600;"> cm</span></span>' +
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
            uiIcon("snowflake", 13) +
            escapeHtml(t.next72h) +
            "</span>" +
            '<span class="total-val num">' +
            fmtCm(s72) +
            '<span style="font-size:0.86rem;font-weight:600;"> cm</span></span>' +
            '<span class="total-sub num">' +
            escapeHtml(t.mid) +
            " " +
            mid.elevationM +
            " m</span>" +
            "</div>" +
            '<div class="total-cell">' +
            '<span class="total-label">' +
            uiIcon("snowflake", 13) +
            escapeHtml(t.next7d) +
            "</span>" +
            '<span class="total-val num">' +
            fmtCm(s7d) +
            '<span style="font-size:0.86rem;font-weight:600;"> cm</span></span>' +
            '<span class="total-sub num">' +
            escapeHtml(state.slrMode === "madapow" ? t.slrMadapow : t.slrBase) +
            "</span>" +
            "</div>" +
            "</div>" +
            '<div class="elev-bar">' +
            renderElevChip(t.top, top) +
            renderElevChip(t.mid, mid) +
            renderElevChip(t.base, base) +
            "</div>" +
            '<div class="fl-strip ' +
            (snowToBase ? "" : "high") +
            '">' +
            '<span class="fl-strip-left">' +
            uiIcon(snowToBase ? "snowflake" : "raindrop", 14) +
            escapeHtml(snowToBase ? t.snowToBase : t.snowAboveElev(snowLine)) +
            "</span>" +
            (snowToBase
              ? ""
              : '<span class="num">' +
                escapeHtml(t.base) +
                " " +
                base.elevationM +
                " m</span>") +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      const grid = document.getElementById("home-grid");
      grid.innerHTML = html;
      grid.querySelectorAll("[data-resort]").forEach((el) => {
        el.addEventListener("click", () => selectResort(el.getAttribute("data-resort"), false));
      });
      grid.querySelectorAll("[data-open-ops]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          selectResort(el.getAttribute("data-open-ops"), false);
          setActiveTab("ops");
        });
      });
    }

    function renderElevChip(name, band) {
      return (
        '<div class="elev-chip">' +
        '<div class="elev-chip-top">' +
        '<span class="elev-name">' +
        escapeHtml(name) +
        "</span>" +
        '<span class="elev-m num">' +
        band.elevationM +
        " m</span>" +
        "</div>" +
        '<div class="elev-chip-vals">' +
        '<span class="elev-temp num">' +
        fmtTemp(band.current.tempC) +
        "</span>" +
        '<span class="elev-wind num">' +
        Math.round(band.current.windKmh) +
        " km/h " +
        escapeHtml(cardinalLabel(band.current.windCardinal)) +
        "</span>" +
        "</div>" +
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
      const modelBreakdown = [
        mc.byModelMidElevation.jma_msm.available
          ? "JMA MSM 5km: " + fmtCm(mc.byModelMidElevation.jma_msm.next24hSnowCm) + " cm"
          : "",
        mc.byModelMidElevation.ecmwf.available
          ? "ECMWF: " + fmtCm(mc.byModelMidElevation.ecmwf.next24hSnowCm) + " cm"
          : "",
        mc.byModelMidElevation.gfs.available
          ? "GFS: " + fmtCm(mc.byModelMidElevation.gfs.next24hSnowCm) + " cm"
          : "",
      ]
        .filter(Boolean)
        .join(" · ");
      const modelChips =
        '<span class="model-chip" title="' +
        escapeHtml(modelBreakdown) +
        '">' +
        escapeHtml(t.confidenceLabel) +
        ": <strong>" +
        escapeHtml(t.conf[mc.confidence] || mc.confidence) +
        "</strong></span>";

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

      const hasAnyRain = allPeriods.some((p) => p.rainMm >= 0.5);
      const rainRow = hasAnyRain
        ? '<tr><td class="row-label"><span class="row-label-inner">' +
          uiIcon("raindrop", 14) +
          escapeHtml(t.rowRain) +
          "</span></td>" +
          allPeriods
            .map(
              (p) =>
                '<td class="num ' +
                (p.isDayEnd ? "day-end" : "") +
                '">' +
                (p.rainMm >= 0.5
                  ? '<span class="rain-num">' + uiIcon("raindrop", 12) + p.rainMm.toFixed(1) + "</span>"
                  : '<span class="snow-zero">0</span>') +
                "</td>"
            )
            .join("") +
          "</tr>"
        : "";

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
            '<div class="cond-stack">' +
            weatherIcon(p.condition, 24) +
            "<span>" +
            escapeHtml(condLabel(p.condition, true)) +
            "</span>" +
            "</div></td>"
        )
        .join("");

      const slrToggleHtml =
        '<div class="segmented" role="group" aria-label="Snow estimate curve" title="' +
        escapeHtml(t.slrTip) +
        '">' +
        '<button type="button" data-slr="madapow" aria-pressed="' +
        String(state.slrMode === "madapow") +
        '">' +
        escapeHtml(t.slrMadapow) +
        "</button>" +
        '<button type="button" data-slr="conservative" aria-pressed="' +
        String(state.slrMode === "conservative") +
        '">' +
        escapeHtml(t.slrBase) +
        "</button>" +
        "</div>";

      const panel = document.getElementById("detail-panel");
      const isNonHome = rf.resort.group !== "home";
      panel.innerHTML =
        '<div class="section-head">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        (isNonHome
          ? '<button type="button" class="btn" id="back-tangram-btn">&larr; ' +
            escapeHtml(t.backToTangram) +
            "</button>"
          : "") +
        "<h3>" +
        escapeHtml(resortPrimaryName(rf.resort, true)) +
        ' <span class="region-pill">' +
        escapeHtml(prefLabel(rf.resort.prefecture)) +
        "</span></h3>" +
        '<div class="segmented" role="group" aria-label="Elevation band">' +
        bandButtons +
        "</div>" +
        '<span style="font-size:0.75rem;color:var(--ink-muted);">' +
        escapeHtml(t.tapDayHint) +
        "</span>" +
        "</div>" +
        '<div class="model-strip">' +
        slrToggleHtml +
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
        '<tr><td class="row-label"><span class="row-label-inner">' + uiIcon("sun", 14) + escapeHtml(t.rowCond) + "</span></td>" + condRow + "</tr>" +
        '<tr><td class="row-label"><span class="row-label-inner">' + uiIcon("snowflake", 14) + escapeHtml(t.rowSnow) + "</span></td>" + snowRow + "</tr>" +
        rainRow +
        '<tr><td class="row-label"><span class="row-label-inner">' + uiIcon("temp", 14) + escapeHtml(t.rowTemp) + "</span></td>" + tempRow + "</tr>" +
        '<tr><td class="row-label"><span class="row-label-inner">' + uiIcon("wind", 14) + escapeHtml(t.rowWind) + "</span></td>" + windRow + "</tr>" +
        "</tbody>" +
        "</table>" +
        "</div>";

      const backBtn = document.getElementById("back-tangram-btn");
      if (backBtn) {
        backBtn.addEventListener("click", () => selectResort("tangram", false));
      }

      panel.querySelectorAll("[data-band]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedBand = btn.getAttribute("data-band");
          renderDetailForecast();
        });
      });

      panel.querySelectorAll("[data-slr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setSlrMode(btn.getAttribute("data-slr"));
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
    }

    function renderOpsPanel() {
      const panel = document.getElementById("ops-panel");
      const t = tr();
      const isJa = state.lang === "ja";
      const statuses = state.data?.resortStatuses || {};
      const ops = statuses[state.selectedResortId] || statuses.tangram || statuses.madarao;
      if (!ops) {
        panel.innerHTML =
          '<div class="section-head"><h3>' +
          escapeHtml(t.tabOps) +
          '</h3></div><div class="ops-body" style="color:var(--ink-muted);">' +
          escapeHtml(t.opsSelectPrompt) +
          "</div>";
        return;
      }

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
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        '<div class="segmented" role="group" aria-label="Switch mountain">' +
        '<button type="button" data-ops-resort="tangram" aria-pressed="' +
        String(isTangram) +
        '">' +
        escapeHtml(isJa ? "タングラム" : "Tangram") +
        "</button>" +
        '<button type="button" data-ops-resort="madarao" aria-pressed="' +
        String(!isTangram) +
        '">' +
        escapeHtml(isJa ? "斑尾高原" : "Madarao") +
        "</button>" +
        "</div>" +
        '<span style="font-size:0.76rem;color:var(--ink-muted);">' +
        escapeHtml(t.synced) +
        " " +
        fetchedFmt +
        " JST</span>" +
        '<a class="status-link-btn kiosk-hide" href="' +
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

      panel.querySelectorAll("[data-ops-resort]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectResort(btn.getAttribute("data-ops-resort"), false);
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
            weatherIcon(mid.current.condition, 18) +
            escapeHtml(condLabel(mid.current.condition)) +
            "</span></td>" +
            "</tr>"
          );
        })
        .join("");

      tbody.querySelectorAll("[data-resort]").forEach((tr) => {
        tr.addEventListener("click", () => {
          selectResort(tr.getAttribute("data-resort"), false);
          setActiveTab("forecast");
        });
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

      // Put Iiyama Station (4WD/Shinkansen) & Shinano-machi first for driving utility
      const stationOrder = { "48066": 0, "48061": 1, "48031": 2, "54816": 3 };
      const sortedObs = [...obs].sort(
        (a, b) => (stationOrder[a.stationId] ?? 9) - (stationOrder[b.stationId] ?? 9)
      );

      list.innerHTML = sortedObs
        .map((st) => {
          const depth =
            st.snowDepthCm !== null ? st.snowDepthCm + " cm" : "n/a";
          const delta =
            st.snow24hCm !== null && st.snow24hCm > 0
              ? "+" + st.snow24hCm + " cm / 24h"
              : st.snow6hCm !== null && st.snow6hCm > 0
              ? "+" + st.snow6hCm + " cm / 6h"
              : t.baseDepth;
          const note = t.stationNotes?.[st.stationId];

          return (
            '<div class="obs-row">' +
            "<div>" +
            '<div class="obs-name">' +
            escapeHtml(isJa ? st.japaneseName : st.name) +
            "</div>" +
            '<div class="obs-sub">' +
            (note ? escapeHtml(note) + " &middot; " : "") +
            st.elevationM +
            " m</div>" +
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
        document.getElementById("stage-tabs").scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    }

    // 5-minute idle auto-reset for stand tablet: quietly returns to Tangram 6-Day Forecast
    let idleTimer = null;
    function resetIdleTimer() {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        const needsReset =
          state.activeTab !== "forecast" ||
          state.selectedResortId !== DEFAULT_RESORT_ID ||
          state.selectedBand !== "mid" ||
          state.expandedDays.size > 0;
        if (needsReset) {
          state.expandedDays.clear();
          state.selectedBand = "mid";
          setActiveTab("forecast");
          selectResort(DEFAULT_RESORT_ID, false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 5 * 60 * 1000);
    }
    ["pointerdown", "touchstart", "keydown", "wheel"].forEach((evt) => {
      window.addEventListener(evt, resetIdleTimer, { passive: true });
    });
    resetIdleTimer();

    applyStaticTranslations();
    fetchForecasts(false);
    setInterval(() => fetchForecasts(false), 15 * 60 * 1000);
  </script>
</body>
</html>`;
}
