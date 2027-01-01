import { serializeChaletGuideBundle } from "./chaletGuide.ts";
import { serializeGreenSeasonBundle } from "./greenSeason.ts";
import {
  GREEN_MAP_CRITTERS_SVG,
  serializeWildlifeCards,
  WINTER_MAP_CRITTERS_SVG,
} from "./mapWildlife.ts";
import { renderQrSvg } from "./qrCode.ts";
import { serializeTrailMapBundle } from "./trailMap.ts";
import { serializeWinterActivitiesBundle } from "./winterActivities.ts";

const PHONE_MAP_URL_WINTER = "https://madarao-snow-forecast.marc-lefty.workers.dev/embed/map?full=1&theme=dark";
const PHONE_MAP_URL_GREEN = "https://madarao-snow-forecast.marc-lefty.workers.dev/embed/map?full=1&theme=dark&season=green";
const PHONE_MAP_QR_WINTER_SVG = renderQrSvg(PHONE_MAP_URL_WINTER);
const PHONE_MAP_QR_GREEN_SVG = renderQrSvg(PHONE_MAP_URL_GREEN);
const EMILY_WHATSAPP_QR_SVG = renderQrSvg("https://wa.me/817026382855");

export function renderDashboardHtml(): string {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="theme-color" id="meta-theme-color" content="#18222f" />
  <meta name="color-scheme" id="meta-color-scheme" content="dark" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/logo.png" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Dancing+Script:wght@500;600;700&family=Noto+Sans+JP:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Shippori+Mincho:wght@500;600&display=swap" />
  <title>Shiki 4 · Maison de Kuma — Snowball Family</title>
  <meta name="description" content="Live Madarao Kogen, Tangram Ski Circus, and Japan snow forecast, interactive trail map, and valley conditions from Maison de Kuma (Shiki 4) in Madarao, Nagano." />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Madarao & Japan Snow Forecast — Maison de Kuma",
    "url": "https://madarao-snow-forecast.marc-lefty.workers.dev/",
    "applicationCategory": "WeatherApplication",
    "operatingSystem": "Web",
    "publisher": {
      "@type": "LodgingBusiness",
      "name": "Maison de Kuma",
      "url": "https://maisondekuma.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Madarao Kogen",
        "addressRegion": "Nagano",
        "addressCountry": "JP"
      }
    }
  }
  </script>
  <style>
    :root {
      color-scheme: only light;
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

      --radius-sm: 8px;
      --radius-md: 14px;
      --font-display: "Cormorant Garamond", "Shippori Mincho", Georgia, "Hiragino Mincho ProN", serif;
      --font-sans: "Plus Jakarta Sans", "Noto Sans JP", -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Yu Gothic UI", system-ui, sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    }

    :root[data-theme="dark"] {
      color-scheme: dark;
      /* Night mode: Warm Alpine Cedar, Kuma Navy & Hinoki Lamplight */
      --bg: #12171e;
      --surface: #1a222d;
      --surface-subtle: #222c3a;
      --surface-hover: #2d3b4e;
      --border: rgba(205, 174, 114, 0.17);
      --border-strong: rgba(205, 174, 114, 0.36);

      --ink: #f9f7f2;
      --ink-secondary: #cfc7ba;
      --ink-muted: #989fa8;

      --gold: #d2b377;
      --gold-deep: #e6cb94;
      --gold-tint: rgba(205, 174, 114, 0.16);
      --gold-tint-strong: rgba(205, 174, 114, 0.34);

      --snow: #8bb4dc;
      --snow-deep: #c7dff5;
      --snow-tint: rgba(139, 180, 220, 0.15);
      --snow-tint-strong: rgba(139, 180, 220, 0.3);

      --freeze: #75b8ae;
      --freeze-tint: rgba(117, 184, 174, 0.15);

      --warn: #dfa960;
      --warn-tint: rgba(223, 169, 96, 0.17);

      --rain: #d98276;
      --rain-tint: rgba(217, 130, 118, 0.16);
    }

    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      background:
        radial-gradient(ellipse 68% 42% at 84% -6%, rgba(205, 174, 114, 0.16), transparent 62%),
        radial-gradient(ellipse 52% 36% at 14% 4%, rgba(110, 152, 198, 0.08), transparent 60%),
        var(--bg);
      color: var(--ink);
      font-family: var(--font-sans);
      font-size: 15px;
      line-height: 1.45;
      -webkit-font-smoothing: antialiased;
    }

    :root[data-theme="dark"] html,
    :root[data-theme="dark"] body {
      background:
        radial-gradient(ellipse 60% 44% at 18% -6%, rgba(218, 166, 98, 0.14), transparent 60%),
        radial-gradient(ellipse 54% 38% at 82% 6%, rgba(196, 132, 74, 0.08), transparent 58%),
        radial-gradient(ellipse 46% 36% at 50% 100%, rgba(205, 174, 114, 0.07), transparent 62%),
        repeating-linear-gradient(
          90deg,
          rgba(232, 200, 146, 0.012) 0px,
          rgba(232, 200, 146, 0.012) 2px,
          transparent 2px,
          transparent 14px
        ),
        var(--bg);
    }

    :root[data-theme="dark"] .home-card,
    :root[data-theme="dark"] .section-panel,
    :root[data-theme="dark"] .green-activity-card {
      box-shadow:
        inset 0 1px 0 rgba(235, 205, 150, 0.09),
        0 8px 24px rgba(8, 11, 16, 0.28);
    }

    /* Cozy Evening Mode accent on Kuma-chan concierge banner */
    .alert-bar.evening-mode {
      border-color: rgba(226, 162, 88, 0.48);
      background:
        radial-gradient(ellipse 48% 120% at 12% 50%, rgba(224, 146, 72, 0.14), transparent 70%),
        linear-gradient(135deg, rgba(44, 34, 28, 0.36) 0%, var(--surface) 62%);
    }

    :root[data-theme="light"] .alert-bar.evening-mode {
      background:
        radial-gradient(ellipse 48% 120% at 12% 50%, rgba(224, 156, 86, 0.16), transparent 70%),
        linear-gradient(135deg, #fbf4ea 0%, var(--surface) 65%);
      border-color: rgba(196, 134, 68, 0.45);
    }

    .evening-pill {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      border: 1px solid rgba(232, 164, 88, 0.55);
      background: rgba(224, 136, 62, 0.18);
      color: #f4c686;
      font-family: inherit;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      cursor: pointer;
      transition: background-color 150ms ease, transform 150ms ease;
    }

    :root[data-theme="light"] .evening-pill {
      color: #8f4e18;
      background: rgba(224, 148, 72, 0.16);
      border-color: rgba(186, 114, 48, 0.45);
    }

    .evening-pill:hover {
      background: rgba(224, 136, 62, 0.28);
      transform: translateY(-1px);
    }

    /* Warm ivory stationery Welcome pill perched next to the chalet brand title */
    .topbar .btn-welcome {
      background: linear-gradient(180deg, #fdfaf2 0%, #f3ebd9 100%);
      border: 1.5px solid #d5b87a;
      color: #18222f;
      font-weight: 700;
      padding: 6px 13px;
      border-radius: 999px;
      box-shadow: 0 3px 14px rgba(213, 184, 122, 0.32);
      flex-shrink: 0;
      margin-left: 2px;
      transition: transform 160ms ease, box-shadow 160ms ease, background-color 160ms ease;
    }

    .topbar .btn-welcome:hover {
      background: linear-gradient(180deg, #ffffff 0%, #f8f1e1 100%);
      border-color: #f3d796;
      color: #141d28;
      transform: translateY(-1px);
      box-shadow: 0 5px 18px rgba(235, 204, 136, 0.45);
    }

    .topbar .btn-welcome .icon-svg {
      color: #9a763f;
    }

    /* Centered Seasonal Welcome Postcard Modal */
    .welcome-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 92;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 22px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 320ms ease;
      overflow: hidden;
    }

    .welcome-modal-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }

    .welcome-scene-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 0;
    }

    .welcome-scene-svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .welcome-particles {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 1;
    }

    .welcome-flake {
      position: absolute;
      top: -16px;
      width: var(--wsz, 7px);
      height: var(--wsz, 7px);
      border-radius: 999px;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(214, 238, 255, 0.35) 68%, transparent 100%);
      animation: welcomeSnowFall var(--wdur, 11s) linear infinite;
      animation-delay: var(--wdel, 0s);
      will-change: transform;
    }

    .welcome-flake.firefly {
      top: auto;
      bottom: -12px;
      background: radial-gradient(circle, rgba(254, 240, 138, 0.95) 0%, rgba(205, 174, 114, 0.32) 70%, transparent 100%);
      animation-name: welcomeFireflyRise;
    }

    @keyframes welcomeSnowFall {
      0% { transform: translate3d(0, 0, 0); opacity: 0; }
      12% { opacity: 0.9; }
      88% { opacity: 0.78; }
      100% { transform: translate3d(var(--wdrift, 48px), 104vh, 0); opacity: 0; }
    }

    @keyframes welcomeFireflyRise {
      0% { transform: translate3d(0, 0, 0) scale(0.7); opacity: 0; }
      20% { opacity: 0.92; }
      80% { opacity: 0.72; }
      100% { transform: translate3d(var(--wdrift, 32px), -95vh, 0) scale(1.15); opacity: 0; }
    }

    .welcome-postcard {
      position: relative;
      z-index: 2;
      width: min(630px, 92vw);
      max-height: 88vh;
      overflow-y: auto;
      background:
        radial-gradient(ellipse 80% 60% at 50% 0%, rgba(236, 212, 162, 0.22), transparent 64%),
        linear-gradient(180deg, #fcf9f2 0%, #f5efe2 100%);
      color: #1d2733;
      border-radius: 18px;
      border: 2px solid #cdae72;
      padding: 36px 42px 32px;
      text-align: center;
      box-shadow:
        0 26px 70px rgba(6, 12, 22, 0.65),
        inset 0 0 0 6px #faf6ec,
        inset 0 0 0 7px rgba(184, 151, 99, 0.45);
      transform: translateY(10px) scale(0.98);
      transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .welcome-modal-backdrop.open .welcome-postcard {
      transform: translateY(0) scale(1);
    }

    .welcome-postcard-close {
      position: absolute;
      top: 14px;
      right: 14px;
      width: 34px;
      height: 34px;
      border-radius: 999px;
      border: 1px solid rgba(154, 123, 76, 0.45);
      background: rgba(255, 255, 255, 0.72);
      color: #354150;
      font-size: 1.2rem;
      line-height: 1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color 150ms ease, color 150ms ease;
    }

    .welcome-postcard-close:hover {
      background: #18222f;
      color: #f9f8f6;
    }

    .welcome-crest {
      width: 56px;
      height: auto;
      border-radius: 8px;
      border: 1.5px solid #b89763;
      box-shadow: 0 4px 14px rgba(24, 34, 47, 0.18);
      margin-bottom: 10px;
    }

    .welcome-eyebrow {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #9a7b4c;
    }

    .welcome-divider {
      width: 54px;
      height: 1.5px;
      background: linear-gradient(90deg, transparent, #cdae72, transparent);
      margin: 10px auto 12px;
    }

    .welcome-heading {
      margin: 0 0 16px;
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 600;
      color: #18222f;
      line-height: 1.15;
    }

    .welcome-letter-body {
      margin: 0;
      color: #243242;
    }

    .welcome-letter-body.is-en {
      font-family: "Dancing Script", "Cormorant Garamond", Georgia, cursive;
      font-size: 1.68rem;
      font-weight: 600;
      line-height: 1.52;
      letter-spacing: 0.01em;
    }

    .welcome-letter-body.is-ja {
      font-family: "Shippori Mincho", "Hiragino Mincho ProN", Georgia, serif;
      font-size: 1.06rem;
      font-weight: 500;
      line-height: 2.05;
      letter-spacing: 0.06em;
    }

    .welcome-letter-sig {
      margin-top: 20px;
      color: #886737;
    }

    .welcome-letter-sig.is-en {
      font-family: "Dancing Script", "Cormorant Garamond", Georgia, cursive;
      font-size: 1.44rem;
      font-weight: 700;
      line-height: 1.35;
    }

    .welcome-letter-sig.is-ja {
      font-family: "Shippori Mincho", "Hiragino Mincho ProN", Georgia, serif;
      font-size: 0.94rem;
      font-weight: 600;
      letter-spacing: 0.06em;
    }

    .welcome-tap-hint {
      margin-top: 18px;
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #8a8275;
    }

    @media (max-width: 600px) {
      .welcome-postcard {
        padding: 28px 22px 24px;
      }
      .welcome-heading {
        font-size: 1.6rem;
      }
      .welcome-letter-body.is-en {
        font-size: 1.4rem;
      }
    }

    /* Personal House Pick callout inside Dining cards */
    .house-note-quote {
      margin-top: 4px;
      padding: 6px 10px;
      border-left: 2px solid var(--gold);
      border-radius: 0 8px 8px 0;
      background: rgba(205, 174, 114, 0.09);
      font-size: 0.78rem;
      font-style: italic;
      line-height: 1.45;
      color: var(--gold-deep);
    }

    .dining-group-head {
      grid-column: 1 / -1;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px 12px;
      padding: 10px 2px 6px;
      margin-top: 6px;
      border-bottom: 1px solid var(--border-strong);
    }

    .dining-group-head:first-child {
      margin-top: 0;
      padding-top: 2px;
    }

    .dining-group-title {
      font-family: var(--font-display);
      font-size: 1.24rem;
      font-weight: 600;
      color: var(--ink);
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .dining-group-sub {
      font-size: 0.74rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--gold-deep);
    }

    :root[data-theme="light"] .house-note-quote {
      background: rgba(184, 151, 99, 0.12);
      color: #7c5c30;
    }

    /* =====================================================================
       COZY FIRESIDE HEARTH MODE (Kuma-chan by the Chalet Fireplace)
       ===================================================================== */
    .hearth-overlay {
      position: fixed;
      inset: 0;
      z-index: 95;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px 24px 28px;
      background:
        radial-gradient(ellipse 68% 58% at 50% 56%, rgba(232, 134, 48, 0.24), rgba(138, 62, 24, 0.08) 46%, rgba(12, 16, 23, 0.96) 78%),
        linear-gradient(180deg, #0f141c 0%, #171412 52%, #110e0d 100%);
      color: #f9f6ef;
      opacity: 0;
      pointer-events: none;
      transition: opacity 420ms ease;
      cursor: pointer;
      user-select: none;
    }

    .hearth-overlay.open {
      opacity: 1;
      pointer-events: auto;
    }

    .hearth-ambient-glow {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(circle at 46% 52%, rgba(246, 156, 62, 0.22), transparent 56%);
      animation: hearthRoomPulse 3.6s ease-in-out infinite alternate;
    }

    @keyframes hearthRoomPulse {
      0% { opacity: 0.72; transform: scale(0.98); }
      50% { opacity: 1; transform: scale(1.03); }
      100% { opacity: 0.82; transform: scale(1); }
    }

    .hearth-stage {
      position: relative;
      z-index: 1;
      width: min(940px, 95vw);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }

    .hearth-scene-svg {
      width: 100%;
      max-height: 54vh;
      height: auto;
      display: block;
      filter: drop-shadow(0 18px 40px rgba(0, 0, 0, 0.65));
    }

    .hearth-flame-outer {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: flameDanceA 1.65s ease-in-out infinite alternate;
    }

    .hearth-flame-mid {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: flameDanceB 1.25s ease-in-out infinite alternate;
    }

    .hearth-flame-core {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: flameDanceC 0.95s ease-in-out infinite alternate;
    }

    @keyframes flameDanceA {
      0% { transform: scaleY(0.94) scaleX(1.03) skewX(-2deg); }
      50% { transform: scaleY(1.07) scaleX(0.96) skewX(2.5deg); }
      100% { transform: scaleY(0.98) scaleX(1.02) skewX(-1.5deg); }
    }

    @keyframes flameDanceB {
      0% { transform: scaleY(1.05) scaleX(0.95) skewX(2deg); }
      100% { transform: scaleY(0.92) scaleX(1.04) skewX(-2.5deg); }
    }

    @keyframes flameDanceC {
      0% { transform: scaleY(0.95) scaleX(1.02); opacity: 0.9; }
      100% { transform: scaleY(1.08) scaleX(0.96); opacity: 1; }
    }

    .hearth-ember {
      animation: emberRise var(--edur, 3.2s) ease-out infinite;
      animation-delay: var(--edel, 0s);
    }

    @keyframes emberRise {
      0% { transform: translate3d(0, 0, 0) scale(1); opacity: 0; }
      18% { opacity: 0.95; }
      85% { opacity: 0.55; }
      100% { transform: translate3d(var(--edrift, 10px), -54px, 0) scale(0.35); opacity: 0; }
    }

    .hearth-steam {
      animation: steamRise var(--sdur, 3.4s) ease-in-out infinite;
      animation-delay: var(--sdel, 0s);
    }

    @keyframes steamRise {
      0% { transform: translate3d(0, 4px, 0); opacity: 0; }
      35% { opacity: 0.65; }
      100% { transform: translate3d(4px, -18px, 0); opacity: 0; }
    }

    .hearth-win-flake {
      animation: winFlakeFall var(--wdur, 6.5s) linear infinite;
      animation-delay: var(--wdel, 0s);
    }

    @keyframes winFlakeFall {
      0% { transform: translate3d(0, -10px, 0); opacity: 0; }
      18% { opacity: 0.85; }
      84% { opacity: 0.72; }
      100% { transform: translate3d(14px, 118px, 0); opacity: 0; }
    }

    .hearth-info-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px 26px;
      text-align: center;
    }

    .hearth-clock {
      font-family: var(--font-display);
      font-size: clamp(2.5rem, 5.2vw, 3.6rem);
      font-weight: 600;
      letter-spacing: 0.02em;
      color: #fbf4e6;
      line-height: 1;
      text-shadow: 0 2px 20px rgba(236, 158, 72, 0.35);
    }

    .hearth-date {
      font-size: 0.86rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #d8bc84;
      margin-top: 4px;
    }

    .hearth-metrics {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    .hearth-chip {
      padding: 8px 14px;
      border-radius: 999px;
      background: rgba(34, 28, 24, 0.72);
      border: 1px solid rgba(214, 174, 112, 0.38);
      font-size: 0.86rem;
      color: #f3eadc;
      backdrop-filter: blur(6px);
    }

    .hearth-chip strong {
      color: #f4cb88;
      font-weight: 700;
    }

    .hearth-wake-hint {
      font-size: 0.78rem;
      letter-spacing: 0.09em;
      color: rgba(235, 222, 200, 0.62);
      margin-top: 2px;
    }

    .num {
      font-variant-numeric: tabular-nums;
    }

    .shell {
      max-width: 1480px;
      margin: 0 auto;
      padding: 10px 18px 18px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    /* Full-bleed Kuma Navy chalet header bar with alpine ridge silhouette, warm hearth glow & gentle snow */
    .topbar {
      position: relative;
      overflow: visible;
      z-index: 30;
      background:
        radial-gradient(ellipse 38% 110% at 44% 100%, rgba(212, 168, 96, 0.16), transparent 72%),
        linear-gradient(135deg, #162130 0%, #1d2c3f 56%, #182332 100%);
      color: var(--powder-white);
      border-bottom: 2px solid rgba(205, 174, 114, 0.72);
    }

    .topbar-bg-wrap {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 0;
    }

    .topbar-ridge {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      height: 54px;
      pointer-events: none;
      opacity: 0.24;
      z-index: 0;
    }

    .topbar-ambient {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 1;
    }

    .ambient-flake {
      position: absolute;
      top: -16px;
      width: var(--sz, 6px);
      height: var(--sz, 6px);
      border-radius: 999px;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.96) 0%, rgba(224, 242, 254, 0.42) 62%, transparent 100%);
      animation: ambientFall var(--dur, 9s) linear infinite;
      animation-delay: var(--del, 0s);
      will-change: transform;
    }

    .ambient-flake.crystal {
      border-radius: 0;
      background: none;
      color: rgba(244, 249, 255, 0.88);
      filter: drop-shadow(0 0 3px rgba(255, 255, 255, 0.35));
      animation-name: ambientFallSpin;
    }

    .ambient-flake.gold {
      background: radial-gradient(circle, rgba(254, 240, 138, 0.95) 0%, rgba(205, 174, 114, 0.35) 70%, transparent 100%);
      animation-name: ambientFloat;
    }

    @keyframes ambientFall {
      0% { transform: translate3d(0, 0, 0); opacity: 0; }
      14% { opacity: var(--op, 0.88); }
      84% { opacity: var(--op, 0.78); }
      100% { transform: translate3d(var(--drift, 24px), 106px, 0); opacity: 0; }
    }

    @keyframes ambientFallSpin {
      0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
      14% { opacity: var(--op, 0.86); }
      84% { opacity: var(--op, 0.74); }
      100% { transform: translate3d(var(--drift, 28px), 108px, 0) rotate(130deg); opacity: 0; }
    }

    @keyframes ambientFloat {
      0% { transform: translate3d(0, 78px, 0) scale(0.7); opacity: 0; }
      28% { opacity: 0.88; }
      76% { opacity: 0.68; }
      100% { transform: translate3d(var(--drift, 18px), -14px, 0) scale(1.1); opacity: 0; }
    }

    /* Peeking Kuma-chan perched right on top of the gold header line */
    .kuma-peek-slot {
      flex: 1 1 92px;
      min-width: 84px;
      align-self: stretch;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      position: relative;
      z-index: 4;
    }

    .kuma-peek-btn {
      appearance: none;
      border: none;
      background: transparent;
      padding: 0;
      margin: 0 0 -13px 0;
      cursor: pointer;
      display: inline-flex;
      align-items: flex-end;
      justify-content: center;
      line-height: 0;
      transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
      -webkit-tap-highlight-color: transparent;
    }

    .kuma-peek-btn:hover,
    .kuma-peek-btn:focus-visible {
      transform: translateY(-3px);
      outline: none;
    }

    .kuma-peek-btn.is-greeting {
      transform: translateY(-6px);
    }

    .kuma-peek-svg {
      display: block;
      width: 108px;
      height: 60px;
      filter: drop-shadow(0 3px 6px rgba(10, 16, 24, 0.42));
      overflow: visible;
    }

    .kuma-eye {
      transform-box: fill-box;
      transform-origin: center;
      animation: kumaBlink 6.4s ease-in-out infinite;
    }

    @keyframes kumaBlink {
      0%, 92%, 100% { transform: scaleY(1); }
      95.5% { transform: scaleY(0.12); }
    }

    .kuma-bubble {
      position: absolute;
      top: calc(100% + 14px);
      left: 50%;
      transform: translateX(-50%) translateY(-6px);
      width: max-content;
      max-width: 310px;
      padding: 10px 15px;
      border-radius: 14px;
      background: #ffffff;
      border: 1.5px solid #cdae72;
      color: #18222f;
      font-size: 0.84rem;
      line-height: 1.42;
      font-weight: 600;
      text-align: center;
      box-shadow: 0 12px 30px rgba(8, 13, 22, 0.55);
      opacity: 0;
      pointer-events: none;
      transition: opacity 220ms ease-out, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
      z-index: 40;
    }

    :root[data-theme="light"] .kuma-bubble {
      background: #ffffff;
      color: #18222f;
      border-color: rgba(184, 151, 99, 0.9);
      box-shadow: 0 10px 26px rgba(24, 34, 47, 0.2);
    }

    .kuma-bubble::before {
      content: "";
      position: absolute;
      top: -7px;
      left: 50%;
      width: 12px;
      height: 12px;
      background: inherit;
      border-left: 1.5px solid #cdae72;
      border-top: 1.5px solid #cdae72;
      transform: translateX(-50%) rotate(45deg);
    }

    .kuma-bubble.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
      pointer-events: auto;
    }

    @media (max-width: 980px) {
      .kuma-peek-slot {
        display: none;
      }
    }

    .topbar-inner {
      position: relative;
      z-index: 1;
      max-width: 1480px;
      margin: 0 auto;
      padding: 8px 18px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px 16px;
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
      height: 50px;
      width: auto;
      border-radius: 8px;
      border: 2px solid rgba(205, 174, 114, 0.82);
      background: #1d2733;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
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

    /* Kuma's Chalet Concierge Note & Alert Ribbon */
    .alert-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 14px;
      padding: 8px 13px;
      border-radius: var(--radius-md);
      background: linear-gradient(135deg, var(--gold-tint) 0%, var(--surface) 100%);
      border: 1px solid var(--gold-tint-strong);
      color: var(--ink);
      font-size: 0.86rem;
      font-weight: 600;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
    }

    .alert-bar.quiet {
      background: linear-gradient(135deg, var(--surface) 0%, var(--surface-subtle) 100%);
      border-color: var(--border-strong);
      font-weight: 500;
      color: var(--ink);
    }

    .kuma-concierge-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 4px 10px 4px 5px;
      border-radius: 999px;
      border: 1px solid var(--gold-tint-strong);
      background: var(--gold-tint);
      color: var(--ink);
      font-family: inherit;
      cursor: pointer;
      transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms ease-out, background-color 150ms ease-out;
      flex-shrink: 0;
    }

    .kuma-concierge-btn:hover {
      border-color: var(--gold);
      transform: translateY(-1px);
    }

    .kuma-concierge-btn:active {
      transform: scale(0.96);
    }

    .kuma-avatar {
      width: 32px;
      height: 32px;
      border-radius: 999px;
      background: linear-gradient(145deg, #25364c 0%, #15202e 100%);
      border: 1.5px solid #e4ca93;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    }

    .kuma-note-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .kuma-note-lead {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--ink);
      line-height: 1.3;
    }

    .kuma-note-whisper {
      font-size: 0.77rem;
      font-weight: 500;
      color: var(--ink-secondary);
      line-height: 1.3;
    }

    .kuma-tip-cycle {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--gold-deep);
    }

    /* Playful Chalet Vibe & Powder Depth Gauge inside Hero Cards */
    .vibe-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 5px 10px;
      border-radius: 9px;
      background: var(--surface-subtle);
      border: 1px solid var(--border);
    }

    .vibe-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--gold-deep);
      white-space: nowrap;
    }

    .powder-gauge {
      display: flex;
      align-items: center;
      gap: 6px;
      flex: 1 1 auto;
      max-width: 220px;
    }

    .powder-gauge-track {
      flex: 1 1 auto;
      height: 8px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.22);
      overflow: hidden;
      position: relative;
    }

    .powder-gauge-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #60a5fa 0%, #cdae72 60%, #fde047 100%);
      transition: width 420ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .powder-gauge-label {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: var(--ink-secondary);
      white-space: nowrap;
    }

    /* Full-Screen Map Wildlife Scavenger Hunt HUD Pill */
    .map-wildlife-hud {
      position: absolute;
      left: 14px;
      bottom: 14px;
      z-index: 10;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1.5px solid rgba(228, 202, 147, 0.78);
      background: rgba(20, 31, 45, 0.92);
      color: #f9f8f6;
      font-size: 0.8rem;
      font-weight: 700;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      pointer-events: auto;
      transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease-out;
    }

    .map-wildlife-hud.pop {
      transform: scale(1.07);
      border-color: #fde047;
    }

    .map-wildlife-hud.complete {
      background: linear-gradient(135deg, rgba(205, 174, 114, 0.96), rgba(232, 210, 158, 0.96));
      color: #141d28;
      border-color: #fef08a;
    }

    #custom-trail-wrap:not(.is-fullscreen) .map-wildlife-hud {
      display: none !important;
    }

    /* Playful "Pick an Adventure" Spotlight Button & Card Glow */
    .surprise-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 13px;
      border-radius: 999px;
      border: 1.5px solid var(--gold);
      background: linear-gradient(135deg, var(--gold-tint) 0%, var(--surface) 100%);
      color: var(--gold-deep);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms ease-out, box-shadow 150ms ease-out;
    }

    .surprise-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(184, 151, 99, 0.25);
    }

    .surprise-btn:active {
      transform: scale(0.96);
    }

    .green-activity-card {
      cursor: pointer;
      transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease-out, box-shadow 180ms ease-out;
    }

    .green-activity-card:hover {
      border-color: var(--gold);
      transform: translateY(-1px);
    }

    .green-activity-card.spotlight {
      border-color: #fde047 !important;
      box-shadow: 0 0 0 2px rgba(253, 224, 71, 0.45), 0 12px 28px rgba(184, 151, 99, 0.28);
      transform: translateY(-2px);
    }

    .fav-badge {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 0.66rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      background: var(--gold-tint);
      border: 1px solid var(--gold);
      color: var(--gold-deep);
      white-space: nowrap;
    }

    .card-qr-cue {
      margin-left: auto;
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--gold-deep);
      display: inline-flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
    }

    .footer-help-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 11px;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: var(--surface-subtle);
      color: var(--ink-secondary);
      font-family: inherit;
      font-size: 0.74rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 150ms ease, color 150ms ease, background-color 150ms ease;
    }

    .footer-help-btn:hover {
      border-color: var(--gold);
      color: var(--ink);
      background: var(--surface-hover);
    }

    .help-contact-box {
      margin-top: 12px;
      padding: 10px 13px;
      border-radius: 12px;
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 6px;
      text-align: left;
      font-size: 0.82rem;
    }

    .help-contact-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .help-contact-label {
      color: var(--ink-muted);
      font-size: 0.74rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    .help-contact-val {
      color: var(--ink);
      font-weight: 700;
      font-family: var(--font-mono);
      font-size: 0.82rem;
    }

    .concierge-banner {
      margin: 0 16px 16px;
      padding: 12px 15px;
      border-radius: 12px;
      border: 1px solid var(--gold-tint-strong);
      background: linear-gradient(135deg, var(--gold-tint) 0%, var(--surface-subtle) 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .concierge-banner-text {
      font-size: 0.84rem;
      color: var(--ink);
      line-height: 1.45;
    }

    .concierge-modal-note {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--gold-tint-strong);
      background: var(--gold-tint);
      font-size: 0.8rem;
      color: var(--ink);
      line-height: 1.45;
      text-align: left;
    }

    .dining-item.clickable {
      cursor: pointer;
      transition: border-color 150ms ease-out, transform 150ms ease-out;
    }

    .dining-item.clickable:hover {
      border-color: var(--gold);
      transform: translateY(-1px);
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
      gap: 12px;
    }

    .mountain-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 11px 14px;
      cursor: pointer;
      transition: border-color 180ms ease-out, background-color 180ms ease-out, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease-out;
      display: flex;
      flex-direction: column;
      gap: 7px;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
    }

    .mountain-panel:hover {
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }

    .mountain-panel.active {
      border-color: var(--gold);
      box-shadow: 0 10px 26px rgba(15, 23, 42, 0.16), 0 0 0 1.5px var(--gold);
    }

    :root[data-theme="dark"] .mountain-panel {
      background: linear-gradient(165deg, #1d2a3a 0%, #17212e 100%);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24);
    }

    :root[data-theme="dark"] .mountain-panel.active {
      background: linear-gradient(165deg, #213044 0%, #182332 100%);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.36), 0 0 0 1.5px var(--gold);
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
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 10px;
    }

    .stage-tabs.tabs-4 {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .stage-tab {
      appearance: none;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--ink);
      font-family: inherit;
      font-size: 0.86rem;
      font-weight: 600;
      min-height: 44px;
      padding: 8px 12px;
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
      padding: 7px 10px;
      display: flex;
      flex-direction: column;
      gap: 3px;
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
      padding: 7px 10px;
      border-radius: var(--radius-sm);
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 1px;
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
      height: 540px;
    }

    .map-frame-wrap.collapsed {
      display: none;
    }

    /* Classic Illustrated Mt. Madarao & Tangram Interactive Trail Map */
    .link-status-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 14px;
      padding: 9px 16px;
      background: var(--surface-subtle);
      border-bottom: 1px solid var(--border);
      font-size: 0.79rem;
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
      font-weight: 600;
      cursor: pointer;
      transition: border-color 140ms ease-out;
    }

    .link-badge:hover {
      border-color: var(--gold);
    }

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
    .link-badge.standby .link-dot {
      background: #f59e0b;
    }

    .link-badge.closed .link-dot {
      background: #ef4444;
    }

    body.map-fs-open {
      overflow: hidden;
    }

    #custom-trail-wrap.is-fullscreen {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: flex !important;
      flex-direction: column;
      background: #0d1a2a;
    }

    .map-fs-bar {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      padding: 10px 16px;
      background: #141f2d;
      border-bottom: 1px solid rgba(205, 174, 114, 0.35);
      color: #f9f8f6;
      flex-shrink: 0;
    }

    #custom-trail-wrap.is-fullscreen .map-fs-bar {
      display: flex;
    }

    .map-fs-bar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .map-fs-title {
      font-family: var(--font-display);
      font-size: 1.2rem;
      font-weight: 600;
      color: #f9f8f6;
      margin-right: 4px;
    }

    .map-fs-bar .segmented {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(205, 174, 114, 0.28);
    }

    .map-fs-bar .segmented button {
      color: rgba(249, 248, 246, 0.78);
    }

    .map-fs-bar .segmented button[aria-pressed="true"] {
      background: #cdae72;
      color: #141d28;
      border-color: #cdae72;
    }

    .map-fs-close {
      position: absolute;
      top: 14px;
      right: 14px;
      z-index: 12;
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 44px;
      padding: 0 20px;
      border-radius: 999px;
      border: 2px solid #fef08a;
      background: linear-gradient(135deg, #e8d29e 0%, #cdae72 100%);
      color: #141d28;
      font-family: inherit;
      font-size: 0.94rem;
      font-weight: 800;
      letter-spacing: 0.03em;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55), 0 0 0 3px rgba(20, 31, 45, 0.72);
      transition: transform 140ms ease-out, filter 140ms ease-out;
    }

    .map-fs-close:hover {
      filter: brightness(1.06);
      transform: scale(1.03);
    }

    .map-fs-close:active {
      transform: scale(0.97);
    }

    .map-preview-cta {
      position: absolute;
      top: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 6;
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 999px;
      border: 2px solid #e4ca93;
      background: rgba(20, 31, 45, 0.92);
      color: #fef08a;
      font-family: inherit;
      font-size: 0.86rem;
      font-weight: 700;
      letter-spacing: 0.03em;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      white-space: nowrap;
      transition: transform 140ms ease-out, background-color 140ms ease-out;
    }

    .map-preview-cta:hover {
      background: #18222f;
      transform: translateX(-50%) scale(1.03);
    }

    #custom-trail-wrap.is-fullscreen .map-preview-cta {
      display: none;
    }

    #custom-trail-wrap:not(.is-fullscreen) .map-zoom-controls,
    #custom-trail-wrap:not(.is-fullscreen) .map-inspector,
    #custom-trail-wrap:not(.is-fullscreen) .map-fs-close {
      display: none !important;
    }

    #custom-trail-wrap:not(.is-fullscreen) .custom-trail-stage {
      cursor: pointer;
    }

    #custom-trail-wrap:not(.is-fullscreen) .custom-trail-stage svg,
    #custom-trail-wrap:not(.is-fullscreen) .custom-trail-stage svg * {
      touch-action: pan-y;
    }

    #custom-trail-wrap.is-fullscreen .custom-trail-stage {
      flex: 1 1 auto;
      width: 100%;
      height: 100%;
      margin: 0;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      aspect-ratio: auto;
      touch-action: none;
    }

    #custom-trail-wrap.is-fullscreen .link-status-bar {
      background: #182536;
      border-color: rgba(205, 174, 114, 0.22);
      color: #f9f8f6;
      flex-shrink: 0;
    }

    #custom-trail-wrap.is-fullscreen .map-legend-bar {
      background: #141f2d;
      border-top-color: rgba(205, 174, 114, 0.22);
      color: #cbd5e1;
      flex-shrink: 0;
    }

    .green-activity-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      padding: 16px;
    }

    @media (max-width: 860px) {
      .green-activity-grid {
        grid-template-columns: 1fr;
      }
    }

    .green-activity-card {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .green-activity-card.featured {
      border-color: var(--gold);
    }

    .green-activity-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }

    .green-activity-title {
      font-family: var(--font-display);
      font-size: 1.18rem;
      font-weight: 600;
      line-height: 1.2;
      color: var(--ink);
    }

    .green-activity-sub {
      font-size: 0.76rem;
      color: var(--ink-muted);
      margin-top: 2px;
    }

    .green-activity-body {
      font-size: 0.82rem;
      color: var(--ink-secondary);
      line-height: 1.48;
    }

    .green-activity-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: auto;
      padding-top: 4px;
    }

    .green-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      background: var(--surface);
      border: 1px solid var(--border-strong);
      color: var(--ink-secondary);
    }

    .green-tag.fishing { border-color: rgba(14, 165, 233, 0.5); color: #38bdf8; background: rgba(14, 165, 233, 0.12); }
    .green-tag.hiking { border-color: rgba(217, 119, 6, 0.5); color: #f59e0b; background: rgba(217, 119, 6, 0.12); }
    .green-tag.cycling { border-color: rgba(34, 197, 94, 0.5); color: #4ade80; background: rgba(34, 197, 94, 0.12); }
    .green-tag.activity { border-color: rgba(168, 85, 247, 0.5); color: #c084fc; background: rgba(168, 85, 247, 0.12); }
    .green-tag.onsen { border-color: rgba(244, 63, 94, 0.5); color: #fb7185; background: rgba(244, 63, 94, 0.12); }
    .green-tag.dining { border-color: rgba(234, 179, 8, 0.55); color: #facc15; background: rgba(234, 179, 8, 0.14); }
    .green-tag.snow { border-color: rgba(56, 189, 248, 0.5); color: #38bdf8; background: rgba(56, 189, 248, 0.12); }
    .green-tag.family { border-color: rgba(245, 158, 11, 0.5); color: #fbbf24; background: rgba(245, 158, 11, 0.12); }
    .green-tag.culture { border-color: rgba(192, 132, 252, 0.5); color: #c084fc; background: rgba(192, 132, 252, 0.12); }

    :root:not([data-theme="dark"]) .green-tag.fishing { color: #0369a1; }
    :root:not([data-theme="dark"]) .green-tag.hiking { color: #b45309; }
    :root:not([data-theme="dark"]) .green-tag.cycling { color: #15803d; }
    :root:not([data-theme="dark"]) .green-tag.activity { color: #7e22ce; }
    :root:not([data-theme="dark"]) .green-tag.onsen { color: #be123c; }
    :root:not([data-theme="dark"]) .green-tag.dining { color: #a16207; }
    :root:not([data-theme="dark"]) .green-tag.snow { color: #0369a1; }
    :root:not([data-theme="dark"]) .green-tag.family { color: #b45309; }
    :root:not([data-theme="dark"]) .green-tag.culture { color: #7e22ce; }

    .custom-trail-stage {
      position: relative;
      width: calc(100% - 56px);
      margin: 10px auto;
      aspect-ratio: 1600 / 960;
      background: #122742;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);
      overflow: hidden;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
    }

    @media (max-width: 640px) {
      .custom-trail-stage {
        width: calc(100% - 28px);
        margin: 8px auto;
      }
    }

    .custom-trail-stage.is-zoomed {
      touch-action: none;
    }

    .custom-trail-stage svg {
      width: 100%;
      height: 100%;
      display: block;
      cursor: grab;
      transform-origin: 0 0;
      will-change: transform;
      backface-visibility: hidden;
    }

    .custom-trail-stage.dragging svg {
      cursor: grabbing;
    }

    .map-interactive {
      cursor: pointer;
      transition: opacity 150ms ease-out;
    }

    .map-interactive.dimmed {
      opacity: 0.16;
    }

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

    .map-trail-label.selected {
      fill: #141d28;
      stroke: #e4ca93;
      stroke-width: 4.4px;
    }

    .map-trail-label.tree {
      fill: #0f3b26;
      font-size: 10.5px;
    }

    .map-trail-label.dimmed {
      opacity: 0.18;
    }

    .map-lift-pill {
      cursor: pointer;
      transition: transform 120ms ease-out;
    }

    .map-zoom-controls {
      position: absolute;
      right: 14px;
      bottom: 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 4;
    }

    .map-zoom-btn {
      appearance: none;
      width: 40px;
      height: 40px;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(205, 174, 114, 0.55);
      background: rgba(24, 34, 47, 0.9);
      color: #f9f8f6;
      font-size: 1.15rem;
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
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.04em;
    }

    .map-inspector {
      position: absolute;
      left: 12px;
      top: 12px;
      max-width: 365px;
      min-width: 245px;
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

    .map-inspector.visible {
      display: block;
    }

    .map-inspector-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 4px;
    }

    .map-inspector-title {
      font-family: var(--font-display);
      font-size: 1.42rem;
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
    .map-inspector-meta .groom-tag,
    .map-inspector-meta .green-tag {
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

    .map-legend-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 16px;
      padding: 8px 16px;
      background: var(--surface-subtle);
      border-top: 1px solid var(--border);
      font-size: 0.74rem;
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
      background: #c8332b;
      border: 2px solid #e4ca93;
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

    @media (max-width: 780px) {
      .map-inspector {
        max-width: calc(100% - 70px);
      }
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

    /* Bottom split: Japan resorts + Live AMeDAS (hidden unless Day Trips tab is active) */
    .lower-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 16px;
      align-items: start;
    }

    .lower-grid.stage-pane:not(.active) {
      display: none;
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
      .stage-tabs,
      .stage-tabs.tabs-4 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .stage-tabs:not(.tabs-4) #tab-btn-activities {
        grid-column: 1 / -1;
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

    /* Gold Concierge & Phone Map QR pills in Topbar */
    .topbar .btn-gold {
      background: linear-gradient(135deg, #d8bc83 0%, #b89763 100%);
      border-color: #e8d29e;
      color: #141d28;
      font-weight: 700;
      box-shadow: 0 2px 10px rgba(184, 151, 99, 0.28);
    }

    .topbar .btn-gold:hover {
      background: linear-gradient(135deg, #e6cc96 0%, #cdae72 100%);
      color: #141d28;
      border-color: #fef08a;
    }

    /* Phone Map QR Modal & Chalet Guide Slide-Over Drawer */
    .overlay-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1050;
      background: rgba(10, 16, 24, 0.68);
      backdrop-filter: blur(6px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .overlay-backdrop.open {
      display: flex;
    }

    .qr-modal {
      width: min(410px, 94vw);
      background: var(--surface);
      border: 1.5px solid var(--gold);
      border-radius: 18px;
      padding: 22px 24px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 12px;
      position: relative;
    }

    .qr-modal-close {
      position: absolute;
      top: 12px;
      right: 12px;
      appearance: none;
      width: 34px;
      height: 34px;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: var(--surface-subtle);
      color: var(--ink);
      font-size: 1.2rem;
      line-height: 1;
      cursor: pointer;
    }

    .qr-box {
      width: 210px;
      height: 210px;
      padding: 10px;
      border-radius: 14px;
      background: #ffffff;
      border: 2px solid var(--gold);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .qr-box svg,
    .qr-box img {
      width: 100%;
      height: 100%;
      display: block;
    }

    .qr-modal h3 {
      margin: 0;
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--ink);
    }

    .qr-modal p {
      margin: 0;
      font-size: 0.86rem;
      color: var(--ink-secondary);
      line-height: 1.45;
    }

    .drawer-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1040;
      background: rgba(10, 16, 24, 0.64);
      backdrop-filter: blur(5px);
      display: none;
      justify-content: flex-end;
    }

    .drawer-backdrop.open {
      display: flex;
    }

    .chalet-drawer {
      width: min(560px, 94vw);
      height: 100%;
      background: var(--surface);
      border-left: 2px solid var(--gold);
      box-shadow: -16px 0 48px rgba(0, 0, 0, 0.45);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .drawer-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 20px;
      background: linear-gradient(135deg, #162130 0%, #1e2e42 100%);
      border-bottom: 1.5px solid rgba(205, 174, 114, 0.45);
      color: #f9f8f6;
      flex-shrink: 0;
    }

    .drawer-head h2 {
      margin: 0;
      font-family: var(--font-display);
      font-size: 1.48rem;
      font-weight: 600;
      color: #f9f8f6;
    }

    .drawer-head-sub {
      font-size: 0.74rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #e4ca93;
      font-weight: 600;
    }

    .drawer-close {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 38px;
      padding: 0 15px;
      border-radius: 999px;
      border: 1.5px solid #e4ca93;
      background: linear-gradient(135deg, #e8d29e, #cdae72);
      color: #141d28;
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 800;
      cursor: pointer;
    }

    .drawer-body {
      flex: 1 1 auto;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      padding: 16px 20px 28px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .drawer-section-title {
      font-family: var(--font-display);
      font-size: 1.18rem;
      font-weight: 600;
      color: var(--ink);
      margin: 0 0 8px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .drawer-qr-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    @media (max-width: 560px) {
      .drawer-qr-grid {
        grid-template-columns: 1fr;
      }
    }

    .drawer-card {
      background: var(--surface-subtle);
      border: 1px solid var(--border-strong);
      border-radius: 12px;
      padding: 13px 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .drawer-card.gold-edge {
      border-color: var(--gold);
      background: linear-gradient(160deg, var(--gold-tint) 0%, var(--surface-subtle) 100%);
    }

    .drawer-qr-mini {
      width: 124px;
      height: 124px;
      padding: 6px;
      border-radius: 10px;
      background: #ffffff;
      border: 1.5px solid var(--gold);
      align-self: center;
      margin: 4px 0;
    }

    .drawer-qr-mini svg,
    .drawer-qr-mini img {
      width: 100%;
      height: 100%;
      display: block;
    }

    .wifi-cred-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 0.8rem;
      padding: 5px 8px;
      border-radius: 6px;
      background: var(--surface);
      border: 1px solid var(--border);
    }

    .wifi-cred-val {
      font-family: var(--font-mono);
      font-weight: 700;
      color: var(--ink);
    }

    .road-advisory-card {
      border-radius: 12px;
      padding: 12px 14px;
      border: 1px solid var(--border-strong);
      background: var(--surface-subtle);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .road-advisory-card.icy {
      border-color: rgba(56, 189, 248, 0.55);
      background: rgba(14, 165, 233, 0.1);
    }

    .dining-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .dining-item {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px 13px;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .dining-item-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
    }

    .dining-item-title {
      font-size: 0.92rem;
      font-weight: 700;
      color: var(--ink);
      line-height: 1.25;
    }

    .dining-item-note {
      font-size: 0.8rem;
      color: var(--ink-secondary);
      line-height: 1.45;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-bg-wrap" aria-hidden="true">
      <div class="topbar-ambient" id="topbar-ambient"></div>
      <svg class="topbar-ridge" viewBox="0 0 1600 90" preserveAspectRatio="none">
        <path d="M 0,90 L 0,66 L 120,44 L 245,60 L 385,26 L 520,52 L 665,14 L 820,48 L 980,24 L 1140,56 L 1310,30 L 1460,52 L 1600,38 L 1600,90 Z" fill="#cdae72"/>
        <path d="M 0,90 L 0,74 L 175,56 L 340,70 L 505,40 L 680,64 L 870,34 L 1055,66 L 1255,44 L 1435,68 L 1600,54 L 1600,90 Z" fill="#9fb8d4" opacity="0.55"/>
      </svg>
    </div>
    <div class="topbar-inner">
      <div class="brand">
        <button
          type="button"
          class="brand-logo-link"
          id="brand-logo-btn"
          aria-label="Shiki 4 · Maison de Kuma Home"
          style="appearance:none;border:none;background:transparent;padding:0;cursor:pointer;"
        >
          <img
            class="brand-logo"
            src="/logo.png"
            alt="Maison de Kuma — Madarao, Nagano"
            width="400"
            height="350"
          />
        </button>
        <div class="brand-text">
          <div class="brand-eyebrow-row">
            <span class="brand-family" id="brand-family">Part of the Snowball Family</span>
          </div>
          <h1 id="app-title">Shiki 4 · Maison de Kuma</h1>
          <div class="brand-sub">
            <span id="status-line"><span class="dot-live"></span>Loading live mountain forecast...</span>
          </div>
        </div>
        <button type="button" class="btn btn-icon btn-welcome" id="welcome-btn">Welcome</button>
      </div>

      <div class="kuma-peek-slot" id="kuma-peek-slot">
        <button type="button" class="kuma-peek-btn" id="kuma-peek-btn" aria-label="Say hello to Kuma-chan"></button>
        <div class="kuma-bubble" id="kuma-bubble" role="status" aria-live="polite"></div>
      </div>

      <div class="controls">
        <div class="clock-pill num" id="jst-clock">--:-- JST</div>

        <button type="button" class="btn btn-icon" id="phone-map-qr-btn">Phone Map</button>
        <button type="button" class="btn btn-icon btn-gold" id="chalet-guide-btn">Chalet Guide</button>

        <div class="segmented" id="lang-toggle" role="group" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" data-lang="ja" aria-pressed="false">日本語</button>
        </div>

        <div class="segmented" id="temp-unit-toggle" role="group" aria-label="Display units">
          <button type="button" data-temp-unit="C" aria-pressed="true">&deg;C &middot; cm</button>
          <button type="button" data-temp-unit="F" aria-pressed="false">&deg;F &middot; in</button>
        </div>

        <button type="button" class="btn btn-icon" id="hearth-btn">Fireplace</button>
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
      <button type="button" class="stage-tab" role="tab" data-tab="activities" aria-selected="false" id="tab-btn-activities">
        <span class="tab-label">Activities, Onsen &amp; Dining</span>
      </button>
      <button type="button" class="stage-tab" role="tab" data-tab="trips" aria-selected="false" id="tab-btn-trips">
        <span class="tab-label">Nearby Resorts</span>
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
          <h3 id="map-title">Mt. Madarao &amp; Tangram Trail Map</h3>
          <span class="region-pill" id="map-resort-pill">Tangram</span>
          <div class="segmented" id="map-mode-toggle" role="group" aria-label="Map mode">
            <button type="button" data-map-mode="trails" aria-pressed="true">Trail Map</button>
            <button type="button" data-map-mode="weather" aria-pressed="false">Snow &amp; Radar</button>
          </div>
          <button type="button" class="btn btn-icon" id="map-qr-shortcut-btn">Phone QR</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="segmented" id="map-layers" role="group" aria-label="Weather map layer" style="display:none;">
            <button type="button" data-layer="rain" aria-pressed="true">Rain / Snow</button>
            <button type="button" data-layer="snowAccu" aria-pressed="false">New Snow</button>
            <button type="button" data-layer="radar" aria-pressed="false">Live Radar</button>
            <button type="button" data-layer="wind" aria-pressed="false">Wind</button>
            <button type="button" data-layer="temp850" aria-pressed="false">Cold Air 850hPa</button>
          </div>
          <div id="trail-map-controls" style="display:none;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn" id="back-home-map-btn">&larr; Mt. Madarao Map</button>
            <span class="map-hint" id="trail-map-hint">Tap any trail or lift for difficulty &amp; elevation</span>
          </div>
        </div>
      </div>

      <div id="custom-trail-wrap">
        <div class="map-fs-bar" id="map-fs-bar">
          <div class="map-fs-bar-left">
            <span class="map-fs-title" id="map-fs-title">Mt. Madarao &amp; Tangram</span>
            <div id="custom-map-controls" style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;">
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
        </div>
        <div class="link-status-bar" id="link-status-bar"></div>
        <div class="custom-trail-stage" id="custom-trail-stage">
          <button type="button" class="map-preview-cta" id="map-open-fs-btn">&#8599; <span id="map-open-fs-label">Explore Interactive Map</span></button>
          <button type="button" class="map-fs-close" id="map-fs-close" aria-label="Close full-screen map"><span style="font-size:1.25rem;line-height:1;">&times;</span> <span id="map-fs-close-label">Close Map</span></button>
          <svg id="madarao-trail-svg" viewBox="0 0 1600 960" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mt. Madarao and Tangram Interactive Trail Map"></svg>
          <div class="map-inspector" id="map-inspector" role="dialog" aria-live="polite"></div>
          <div class="map-wildlife-hud" id="map-wildlife-hud" aria-live="polite"></div>
          <div class="map-zoom-controls">
            <button type="button" class="map-zoom-btn" id="map-zoom-in" aria-label="Zoom in">+</button>
            <button type="button" class="map-zoom-btn" id="map-zoom-out" aria-label="Zoom out">&minus;</button>
            <button type="button" class="map-zoom-btn reset-btn" id="map-zoom-reset" aria-label="Reset view">FIT</button>
          </div>
        </div>
        <div class="map-legend-bar" id="map-legend-bar"></div>
      </div>

      <div class="map-frame-wrap trail-mode hidden" id="map-frame-wrap" style="display:none;">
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

    <section class="section-panel stage-pane" id="activities-panel" data-pane="activities" role="tabpanel" aria-label="Off-slope winter activities and onsen"></section>

    <section class="lower-grid stage-pane" id="trips-panel" data-pane="trips" role="tabpanel" aria-label="Nearby day trips and road conditions">
      <div class="section-panel">
        <div class="section-head">
          <h3 id="resorts-heading">Nearby Ski Resorts</h3>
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
        <a href="https://maisondekuma.com" target="_blank" rel="noopener">Maison de Kuma — Madarao Kogen Chalet</a> · Snowball Japan · Weather data by Open-Meteo (JMA MSM, ECMWF, GFS) and JMA AMeDAS.
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <span>Shiki 4 · <a href="https://maisondekuma.com" target="_blank" rel="noopener">Maison de Kuma</a> · Madarao, Nagano</span>
        <button type="button" class="footer-help-btn" id="footer-help-btn">Need Help?</button>
      </div>
    </footer>
  </div>

  <div class="overlay-backdrop" id="qr-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="qr-modal-title">
    <div class="qr-modal">
      <button type="button" class="qr-modal-close" id="qr-modal-close" aria-label="Close QR dialog">&times;</button>
      <span class="mp-proximity" id="qr-modal-eyebrow">Take It On The Lift</span>
      <h3 id="qr-modal-title">Live Interactive Trail Map</h3>
      <div class="qr-box" id="qr-modal-box"></div>
      <p id="qr-modal-desc">Scan with your phone camera to carry the live Mt. Madarao &amp; Tangram trail map, lift status, and Nojiriko Terrace outlook in your pocket.</p>
      <div class="concierge-modal-note" id="qr-modal-concierge" style="display:none;"></div>
    </div>
  </div>

  <div class="drawer-backdrop" id="chalet-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="chalet-drawer-title">
    <aside class="chalet-drawer">
      <div class="drawer-head">
        <div>
          <div class="drawer-head-sub" id="chalet-drawer-sub">Shiki 4 · Maison de Kuma</div>
          <h2 id="chalet-drawer-title">Chalet Guide &amp; Local Concierge</h2>
        </div>
        <button type="button" class="drawer-close" id="chalet-drawer-close">&times; <span id="chalet-drawer-close-label">Close</span></button>
      </div>
      <div class="drawer-body" id="chalet-drawer-body"></div>
    </aside>
  </div>

  <div class="welcome-modal-backdrop" id="welcome-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="welcome-modal-heading">
    <div class="welcome-scene-bg" id="welcome-scene-bg" aria-hidden="true"></div>
    <div class="welcome-particles" id="welcome-particles" aria-hidden="true"></div>
    <div class="welcome-postcard" id="welcome-postcard"></div>
  </div>

  <div class="hearth-overlay" id="hearth-overlay" role="dialog" aria-modal="true" aria-label="Cozy Chalet Fireplace Mode">
    <div class="hearth-ambient-glow" aria-hidden="true"></div>
    <div class="hearth-stage">
      <div id="hearth-scene-mount" style="width:100%;"></div>
      <div class="hearth-info-row">
        <div>
          <div class="hearth-clock num" id="hearth-clock">--:--</div>
          <div class="hearth-date" id="hearth-date">Shiki 4 · Maison de Kuma</div>
        </div>
        <div class="hearth-metrics" id="hearth-metrics"></div>
      </div>
      <div class="hearth-wake-hint" id="hearth-wake-hint">Shiki 4 · Maison de Kuma — Tap anywhere to wake dashboard</div>
    </div>
  </div>

  <script>
    const TRAIL_MAP_DATA = ${serializeTrailMapBundle()};
    const GREEN_SEASON_DATA = ${serializeGreenSeasonBundle()};
    const WINTER_ACTIVITIES = ${serializeWinterActivitiesBundle()};
    const CHALET_GUIDE_DATA = ${serializeChaletGuideBundle()};
    const PHONE_MAP_QR_WINTER = ${JSON.stringify(PHONE_MAP_QR_WINTER_SVG).replace(/</g, "\\u003c")};
    const PHONE_MAP_QR_GREEN = ${JSON.stringify(PHONE_MAP_QR_GREEN_SVG).replace(/</g, "\\u003c")};
    const EMILY_WHATSAPP_QR = ${JSON.stringify(EMILY_WHATSAPP_QR_SVG).replace(/</g, "\\u003c")};
    const WILDLIFE_CARDS = ${serializeWildlifeCards()};
    const WINTER_CRITTERS_SVG = ${JSON.stringify(WINTER_MAP_CRITTERS_SVG).replace(/</g, "\\u003c")};
    const GREEN_CRITTERS_SVG = ${JSON.stringify(GREEN_MAP_CRITTERS_SVG).replace(/</g, "\\u003c")};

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
        resortsHeading: "Nearby Ski Resorts",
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
        tabTrips: "Nearby Resorts",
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
        gearFreshSnow: "Fresh snow · Low-light goggles",
        gearBluebird: "Bluebird · Sunglasses",
        gearWindy: "Breezy ridge · Warm shell",
        gearCold: "Crisp cold · Extra mid-layer",
        gearWet: "Warm base · Waterproof shell",
        gearStandard: "Groomers · All-condition goggles",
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
        trailMapTitle: "Mt. Madarao & Tangram Trail Map",
        dayTripMapTitle: "Interactive Trail Map",
        mapModeWeather: "Snow & Radar",
        mapModeTrails: "Trail Map",
        mapViewFull: "Full Mountain",
        mapViewTangram: "Tangram",
        mapViewMadarao: "Madarao",
        mapViewTrees: "Tree Runs",
        mapFilterAll: "All",
        mapFilterOpen: "Open",
        mapFilterTree: "Tree Runs",
        mapFilterGroomed: "Groomed",
        backHomeMap: "Mt. Madarao Map",
        summitLinksTitle: "Summit Connections",
        linkToMadarao: "Tangram → Madarao (Lift #1)",
        linkToTangram: "Madarao → Tangram (Lift #15)",
        tapMapHint: "Tap any lift or trail for live status · Drag to pan",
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
          '<a href="https://maisondekuma.com" target="_blank" rel="noopener">Maison de Kuma — Madarao Kogen Chalet</a> · Snowball Japan · Weather data by Open-Meteo (JMA MSM, ECMWF, GFS) and JMA AMeDAS.',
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
        tabTrips: "周辺スキー場",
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
        gearDeepPowder: "極上パウダー・悪天候ゴーグル推奨",
        gearFreshSnow: "新雪日和・視界重視ゴーグル",
        gearBluebird: "快晴・サングラス日和",
        gearWindy: "稜線強風・防風シェル推奨",
        gearCold: "厳冬冷え込み・保温レイヤー推奨",
        gearWet: "山麓やや暖か・防水ウェア推奨",
        gearStandard: "圧雪良好・オールラウンドゴーグル",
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
        trailMapTitle: "斑尾高原・タングラム ゲレンデマップ",
        dayTripMapTitle: "インタラクティブ・コースマップ",
        mapModeWeather: "積雪・レーダー",
        mapModeTrails: "ゲレンデマップ",
        mapViewFull: "全山",
        mapViewTangram: "タングラム",
        mapViewMadarao: "斑尾高原",
        mapViewTrees: "ツリーラン",
        mapFilterAll: "すべて",
        mapFilterOpen: "滑走可",
        mapFilterTree: "ツリーラン",
        mapFilterGroomed: "圧雪",
        backHomeMap: "斑尾全山マップへ",
        summitLinksTitle: "連絡リフト状況",
        linkToMadarao: "タングラム → 斑尾（第1リフト）",
        linkToTangram: "斑尾 → タングラム（第15リフト）",
        tapMapHint: "リフト・コースをタップで詳細表示・ドラッグで移動",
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
          '<a href="https://maisondekuma.com" target="_blank" rel="noopener">メゾン・ド・クマ（斑尾高原）</a> · Snowball Japan・気象データ：Open-Meteo（気象庁MSM・ECMWF・GFS）および気象庁アメダス・各スキー場公式情報',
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
    const validTabs = ["forecast", "map", "ops", "activities", "trips"];
    const validRegions = ["nearby", "honshu", "north", "all"];
    const validSorts = ["default", "24h", "72h"];
    const validMapLayers = ["snowAccu", "radar", "rain", "wind", "temp850"];
    const initialLang =
      params.get("lang") === "ja" || params.get("lang") === "en"
        ? params.get("lang")
        : localStorage.getItem("madarao-snow-lang") === "ja"
        ? "ja"
        : "en";
    const unitParam = (params.get("unit") || "").toUpperCase();
    const initialTempUnit =
      unitParam === "F" || unitParam === "C"
        ? unitParam
        : localStorage.getItem("mdk-snow-temp-unit") === "F"
        ? "F"
        : "C";
    const measureParam = (params.get("measure") || "").toLowerCase();
    const initialMeasureUnit =
      measureParam === "in" || measureParam === "cm"
        ? measureParam
        : initialTempUnit === "F"
        ? "in"
        : "cm";
    const seasonParam = (params.get("season") || "").toLowerCase();

    const DEFAULT_RESORT_ID = params.get("resort") || "tangram";
    const isKiosk = params.get("kiosk") === "1";

    const state = {
      lang: initialLang,
      tempUnit: initialTempUnit,
      measureUnit: initialMeasureUnit,
      seasonOverride: seasonParam === "green" || seasonParam === "winter" ? seasonParam : "auto",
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
      greenActivityFilter: "all",
      winterActivityFilter: "all",
      spotlightWinterActId: null,
      spotlightGreenActId: null,
      kumaTipIndex: 0,
      ambientMode: "",
      discoveredWildlife: new Set((() => {
        try { return JSON.parse(sessionStorage.getItem("mdk-wildlife-found") || "[]"); }
        catch { return []; }
      })()),
      selectedGreenTripId: null,
      mapMode: params.get("mapMode") === "weather" ? "weather" : "trails",
      mapLayer: validMapLayers.includes(params.get("mapLayer")) ? params.get("mapLayer") : "rain",
      mapViewPreset: "full",
      mapTrailFilter: "all",
      mapFullscreen: false,
      mapViewBox: [0, 0, 1600, 960],
      committedViewBox: [0, 0, 1600, 960],
      selectedMapFeature: null,
      lastWeatherMapUrl: "",
      lastTrailMapUrl: "",
    };

    const WILDLIFE_WINTER_ROSTER = ["kuma", "kamoshika", "fox", "hare", "monkey", "tanuki", "owl", "squirrel", "eagle", "ducks", "boat"];
    const WILDLIFE_GREEN_ROSTER = ["kuma", "kamoshika", "fox", "hare", "monkey", "tanuki", "owl", "squirrel", "eagle", "ducks", "boat", "boar"];
    const WILDLIFE_HINTS = {
      kuma: { en: "Look right beside Shiki Enclave at the bottom right!", ja: "右下の Shiki Enclave のすぐ隣を探してみて！" },
      kamoshika: { en: "Spot a shaggy Kamoshika tucked in the quiet mountain forests.", ja: "静かな山の森の中にニホンカモシカが隠れています。" },
      fox: { en: "Watch the lower wooded edges for a bushy-tailed red fox.", ja: "森のふもとの縁に赤いキツネが顔を出しています。" },
      hare: { en: "Look for a snow-white (or summer brown) mountain hare in the glades.", ja: "林間の空き地にニホンノウサギが隠れています。" },
      monkey: { en: "Wild Nagano macaques are relaxing in the central and eastern woods.", ja: "中央や東側の森の中にニホンザルがいます。" },
      tanuki: { en: "A plump masked Tanuki is foraging near the lower pines.", ja: "ふもとの森の近くでタヌキがのんびり散歩中。" },
      owl: { en: "Look high up inside the evergreen tree canopies for a watchful Owl!", ja: "針葉樹の森の高い木立の中にフクロウが止まっています！" },
      squirrel: { en: "A tufted-ear squirrel is hiding in the far-left and far-right conifers.", ja: "左右の森の針葉樹の中にニホンリスが隠れています。" },
      eagle: { en: "Scan the open sky above Mt. Madarao for a soaring Golden Eagle.", ja: "斑尾山の上空を舞うイヌワシを探してみて！" },
      ducks: { en: "Check the calm far-right cove of Lake Nojiri for paddling ducks.", ja: "野尻湖の右奥の静かな入り江にカモ親子がいます。" },
      boat: { en: "Tap the wooden fisherman boat or leaping fish on Lake Nojiri!", ja: "野尻湖の釣り船か跳ねる魚をタップしてみて！" },
      boar: { en: "Look in the shaded lower woodland for a foraging Wild Boar.", ja: "ふもとの木陰の森の中にイノシシがいます。" },
    };

    function isGreenSeason() {
      if (state.seasonOverride === "green") return true;
      if (state.seasonOverride === "winter") return false;
      const statuses = state.data?.resortStatuses || {};
      const liftsOpen =
        (statuses.tangram?.lifts?.openCount || 0) +
        (statuses.madarao?.lifts?.openCount || 0);
      if (liftsOpen > 0) return false;
      const nowJst = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" })
      );
      const md = (nowJst.getMonth() + 1) * 100 + nowJst.getDate();
      // Apr 11 – Nov 24 defaults to Green Season when winter lifts are closed
      return md >= 411 && md <= 1124;
    }

    function getGreenSubSeason() {
      const nowJst = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" })
      );
      const md = (nowJst.getMonth() + 1) * 100 + nowJst.getDate();
      if (md >= 621 && md <= 915) return "summer";
      if (md >= 916 && md <= 1124) return "autumn";
      return "spring";
    }

    function computeSunTimesJst() {
      // Astronomical sunrise/sunset approximation for Mt. Madarao / Lake Nojiri (36.85N, 138.26E, JST +9)
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const doy = Math.floor((now - start) / 86400000);
      const latRad = (36.85 * Math.PI) / 180;
      const decl = (-23.44 * Math.PI / 180) * Math.cos(((2 * Math.PI) / 365) * (doy + 10));
      const cosH = Math.max(
        -1,
        Math.min(1, (Math.sin((-0.833 * Math.PI) / 180) - Math.sin(latRad) * Math.sin(decl)) / (Math.cos(latRad) * Math.cos(decl)))
      );
      const halfDayHrs = (Math.acos(cosH) * 180) / Math.PI / 15;
      const b = ((2 * Math.PI) / 365) * (doy - 81);
      const eotMin = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
      const solarNoonHrs = 12 + (135 - 138.26) / 15 - eotMin / 60;
      const fmtHm = (hrs) => {
        const totalMin = Math.round(((hrs % 24) + 24) % 24 * 60);
        const h = String(Math.floor(totalMin / 60)).padStart(2, "0");
        const m = String(totalMin % 60).padStart(2, "0");
        return h + ":" + m;
      };
      return { sunrise: fmtHm(solarNoonHrs - halfDayHrs), sunset: fmtHm(solarNoonHrs + halfDayHrs) };
    }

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
        case "onsen":
          return "<svg " + s + '><path d="M4 15.5c0 3 3.6 5 8 5s8-2 8-5c0-1.6-1.2-3-3-3.8" fill="currentColor" fill-opacity="0.14"/><path d="M7 11.7c-1.8.8-3 2.2-3 3.8"/><path d="M8.5 11.5c0-2 1.2-2.8 1.2-4.5s-1.2-2.2-1.2-3.5"/><path d="M12 11.5c0-2 1.2-2.8 1.2-4.5S12 4.8 12 3.5"/><path d="M15.5 11.5c0-2 1.2-2.8 1.2-4.5s-1.2-2.2-1.2-3.5"/></svg>';
        case "qr":
          return "<svg " + s + '><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="3" height="3"/><line x1="21" y1="14" x2="21" y2="21"/><line x1="14" y1="21" x2="18" y2="21"/></svg>';
        case "home":
          return "<svg " + s + '><path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v9.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V10" fill="currentColor" fill-opacity="0.12"/><path d="M10 20.5v-6h4v6"/></svg>';
        case "flame":
          return "<svg " + s + '><path d="M12.3 2.8c.5 3.6-2.4 5.2-2.4 8.2 0 1.4 1 2.4 2.2 2.4 1.6 0 2.5-1.4 2.3-3.2 2.2 1.6 3.6 4 3.6 6.5a6 6 0 0 1-12 0c0-3.3 2.1-5.8 4.2-8.2.9-1 1.7-2.6 2.1-5.7z" fill="currentColor" fill-opacity="0.22"/></svg>';
        case "mail":
          return "<svg " + s + '><rect x="3" y="5" width="18" height="14" rx="2.2" fill="currentColor" fill-opacity="0.14"/><polyline points="4,6.5 12,13 20,6.5"/></svg>';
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
      const green = isGreenSeason();
      const isJa = state.lang === "ja";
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
      const welcomeBtn = document.getElementById("welcome-btn");
      if (welcomeBtn) {
        welcomeBtn.innerHTML =
          uiIcon("mail", 14) + "<span>" + escapeHtml(isJa ? "ようこそ" : "Welcome") + "</span>";
      }
      const phoneQrBtn = document.getElementById("phone-map-qr-btn");
      if (phoneQrBtn) {
        phoneQrBtn.innerHTML =
          uiIcon("qr", 14) + "<span>" + escapeHtml(isJa ? "スマホ地図" : "Phone Map") + "</span>";
      }
      const chaletGuideBtn = document.getElementById("chalet-guide-btn");
      if (chaletGuideBtn) {
        chaletGuideBtn.innerHTML =
          uiIcon("home", 14) + "<span>" + escapeHtml(isJa ? "ご滞在案内" : "Chalet Guide") + "</span>";
      }
      const hearthBtn = document.getElementById("hearth-btn");
      if (hearthBtn) {
        hearthBtn.innerHTML =
          uiIcon("flame", 14) + "<span>" + escapeHtml(isJa ? "暖炉" : "Fireplace") + "</span>";
      }
      const mapQrShortcut = document.getElementById("map-qr-shortcut-btn");
      if (mapQrShortcut) {
        mapQrShortcut.innerHTML =
          uiIcon("qr", 14) + "<span>" + escapeHtml(isJa ? "スマホで開く" : "Phone QR") + "</span>";
      }

      document.getElementById("tab-btn-forecast").innerHTML =
        uiIcon("calendar", 16) +
        '<span class="tab-label">' +
        escapeHtml(green ? (isJa ? "6日間天気" : "6-Day Weather") : t.tabForecast) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';
      document.getElementById("tab-btn-map").innerHTML =
        uiIcon("map", 16) +
        '<span class="tab-label">' +
        escapeHtml(green ? (isJa ? "エリア・雨雲地図" : "Area & Radar Map") : t.tabMap) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';
      const existingOpsBadge = document.getElementById("tab-ops-badge")?.textContent || "";
      document.getElementById("tab-btn-ops").innerHTML =
        uiIcon(green ? "trails" : "lift", 16) +
        '<span class="tab-label">' +
        escapeHtml(green ? (isJa ? "釣り・ハイク・自転車" : "Outdoor Activities") : t.tabOps) +
        '</span><span class="tab-pill num" id="tab-ops-badge"' +
        (green || !existingOpsBadge ? ' style="display:none;"' : "") +
        ">" +
        escapeHtml(existingOpsBadge) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';
      const activitiesTabBtn = document.getElementById("tab-btn-activities");
      if (activitiesTabBtn) {
        activitiesTabBtn.style.display = green ? "none" : "";
        activitiesTabBtn.innerHTML =
          uiIcon("onsen", 16) +
          '<span class="tab-label">' +
          escapeHtml(isJa ? "雪遊び・温泉・グルメ" : "Activities, Onsen & Dining") +
          '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';
      }
      const tabsNav = document.getElementById("stage-tabs");
      if (tabsNav) tabsNav.classList.toggle("tabs-4", green);
      if (green && state.activeTab === "activities") {
        setActiveTab("ops");
      }
      document.getElementById("tab-btn-trips").innerHTML =
        uiIcon("car", 16) +
        '<span class="tab-label">' +
        escapeHtml(green ? (isJa ? "日帰り観光・天気" : "Day Trips & Weather") : t.tabTrips) +
        '</span><span class="tab-chevron" aria-hidden="true">&#8250;</span>';

      document.getElementById("resorts-heading").textContent = green
        ? isJa ? "周辺の日帰りお出かけスポット" : "Green-Season Day Trips"
        : t.resortsHeading;
      document.querySelector('[data-region="nearby"]').textContent = t.regionNearby;
      document.querySelector('[data-region="honshu"]').textContent = t.regionHonshu;
      document.querySelector('[data-region="north"]').textContent = t.regionNorth;
      document.querySelector('[data-region="all"]').textContent = t.regionAll;

      document.querySelector('[data-sort="default"]').textContent = t.sortDefault;
      document.querySelector('[data-sort="24h"]').textContent = t.sort24h;
      document.querySelector('[data-sort="72h"]').textContent = t.sort72h;
      document.getElementById("resort-search").placeholder = green
        ? isJa ? "スポットを検索..." : "Search destination..."
        : t.searchPlaceholder;

      const filterToolbar = document.querySelector("#trips-panel .filter-toolbar");
      if (filterToolbar) filterToolbar.style.display = green ? "none" : "flex";

      if (green) {
        document.getElementById("area-thead-row").innerHTML =
          "<th>" + escapeHtml(isJa ? "目的地" : "Destination") + "</th>" +
          '<th class="num-col">' + escapeHtml(isJa ? "車移動" : "Drive") + "</th>" +
          '<th class="num-col">' + escapeHtml(isJa ? "現在気温" : "Temp") + "</th>" +
          '<th class="num-col">' + escapeHtml(isJa ? "24h降水" : "24h Rain") + "</th>" +
          '<th class="num-col">' + escapeHtml(isJa ? "風速" : "Wind") + "</th>" +
          "<th>" + escapeHtml(isJa ? "おすすめ体験" : "Best For") + "</th>" +
          "<th>" + escapeHtml(isJa ? "天気" : "Weather") + "</th>";
      } else {
        document.getElementById("area-thead-row").innerHTML =
          "<th>" + t.thResort + "</th>" +
          '<th class="num-col">' + t.th24h + "</th>" +
          '<th class="num-col">' + t.th72h + "</th>" +
          '<th class="num-col">' + t.th7d + "</th>" +
          '<th class="num-col">' + t.thTopBase + "</th>" +
          '<th class="num-col">' + t.thSnowLine + "</th>" +
          "<th>" + t.thCond + "</th>";
      }

      document.getElementById("amedas-heading").textContent = green
        ? isJa ? "周辺エリアの実況気温" : "Nearby Live Valley Temps"
        : t.amedasHeading;
      document.querySelector('[data-map-mode="weather"]').textContent = green
        ? isJa ? "雨雲レーダー" : "Rain & Radar"
        : t.mapModeWeather;
      document.querySelector('[data-map-mode="trails"]').textContent = green
        ? isJa ? "アウトドア地図" : "Outdoor Map"
        : t.mapModeTrails;

      document.getElementById("map-open-fs-label").textContent = green
        ? isJa ? "アウトドアマップを全画面で開く" : "Explore Interactive Area Map"
        : isJa ? "コースマップを全画面で開く" : "Explore Interactive Map";
      document.getElementById("map-fs-close-label").textContent = isJa ? "地図を閉じる" : "Close Map";
      document.getElementById("map-fs-title").textContent = green
        ? isJa ? "斑尾山・タングラム・野尻湖マップ" : "Mt. Madarao, Tangram & Lake Nojiri"
        : isJa ? "斑尾高原・タングラム コースマップ" : "Mt. Madarao & Tangram Trail Map";

      document.querySelector('[data-map-view="full"]').textContent = green
        ? isJa ? "全体" : "Full Area"
        : t.mapViewFull;
      document.querySelector('[data-map-view="tangram"]').textContent = green
        ? isJa ? "タングラム" : "Tangram"
        : t.mapViewTangram;
      document.querySelector('[data-map-view="madarao"]').textContent = green
        ? isJa ? "野尻湖" : "Lake Nojiri"
        : t.mapViewMadarao;
      document.querySelector('[data-map-view="trees"]').textContent = green
        ? isJa ? "斑尾ハイク" : "Madarao Trails"
        : t.mapViewTrees;

      document.querySelector('[data-map-filter="all"]').textContent = isJa ? "すべて" : "All";
      document.querySelector('[data-map-filter="open"]').textContent = green
        ? isJa ? "釣り" : "Fishing"
        : t.mapFilterOpen;
      document.querySelector('[data-map-filter="tree"]').textContent = green
        ? isJa ? "ハイク" : "Hiking"
        : t.mapFilterTree;
      document.querySelector('[data-map-filter="groomed"]').textContent = green
        ? isJa ? "自転車" : "Cycling"
        : t.mapFilterGroomed;

      document.getElementById("back-home-map-btn").innerHTML = "&larr; " + escapeHtml(t.backHomeMap);
      document.getElementById("trail-map-hint").textContent = t.trailMapHint;
      const snowLayerBtn = document.querySelector('[data-layer="snowAccu"]');
      if (snowLayerBtn) {
        snowLayerBtn.textContent = t.mapSnow;
        snowLayerBtn.style.display = green ? "none" : "";
      }
      document.querySelector('[data-layer="radar"]').textContent = t.mapRadar;
      document.querySelector('[data-layer="rain"]').textContent = green
        ? isJa ? "降雨予報" : "Rain"
        : t.mapRain;
      document.querySelector('[data-layer="wind"]').textContent = t.mapWind;
      document.querySelector('[data-layer="temp850"]').textContent = green
        ? isJa ? "気温分布" : "Temp"
        : t.mapTemp850;
      document.getElementById("footer-credit").innerHTML = t.footerCredit;
      const footerHelpBtn = document.getElementById("footer-help-btn");
      if (footerHelpBtn) {
        footerHelpBtn.textContent = isJa ? "お困りの際は（サポート）" : "Need Help?";
      }

      document.querySelectorAll("#lang-toggle [data-lang]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === state.lang));
      });
      document.querySelectorAll("#measure-unit-toggle [data-measure-unit]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-measure-unit") === state.measureUnit));
      });
      document.querySelectorAll("#temp-unit-toggle [data-temp-unit]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-temp-unit") === state.tempUnit));
      });
      updateClock();
      updateWildlifeHud(false);
    }

    function setLanguage(lang) {
      state.lang = lang === "ja" ? "ja" : "en";
      localStorage.setItem("madarao-snow-lang", state.lang);
      applyStaticTranslations();
      renderAll();
      if (typeof renderWelcomeModal === "function" && welcomeModalBackdrop?.classList.contains("open")) {
        renderWelcomeModal();
      }
    }

    function setMeasureUnit(unit) {
      state.measureUnit = unit === "in" ? "in" : "cm";
      localStorage.setItem("mdk-snow-measure-unit", state.measureUnit);
      applyStaticTranslations();
      renderAll();
    }

    function setTempUnit(unit) {
      const isF = unit === "F";
      state.tempUnit = isF ? "F" : "C";
      state.measureUnit = isF ? "in" : "cm";
      localStorage.setItem("mdk-snow-temp-unit", state.tempUnit);
      localStorage.setItem("mdk-snow-measure-unit", state.measureUnit);
      applyStaticTranslations();
      renderAll();
    }

    document.querySelectorAll("#lang-toggle [data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
    });

    document.querySelectorAll("#measure-unit-toggle [data-measure-unit]").forEach((btn) => {
      btn.addEventListener("click", () => setMeasureUnit(btn.getAttribute("data-measure-unit")));
    });

    document.querySelectorAll("#temp-unit-toggle [data-temp-unit]").forEach((btn) => {
      btn.addEventListener("click", () => setTempUnit(btn.getAttribute("data-temp-unit")));
    });

    // Theme setup (defaults to dark Kuma Navy chalet theme)
    function applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
      const schemeMeta = document.getElementById("meta-color-scheme");
      if (schemeMeta) schemeMeta.setAttribute("content", isDark ? "dark" : "only light");
      const themeMeta = document.getElementById("meta-theme-color");
      if (themeMeta) themeMeta.setAttribute("content", isDark ? "#18222f" : "#f9f8f6");
      localStorage.setItem("mdk-snow-theme", isDark ? "dark" : "light");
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

    // Live weather & trail map controls
    const mapModeEl = document.getElementById("map-mode-toggle");
    const mapLayersEl = document.getElementById("map-layers");
    const customMapControlsEl = document.getElementById("custom-map-controls");
    const customTrailWrapEl = document.getElementById("custom-trail-wrap");
    const customTrailStageEl = document.getElementById("custom-trail-stage");
    const trailSvgEl = document.getElementById("madarao-trail-svg");
    const mapInspectorEl = document.getElementById("map-inspector");
    const mapViewPresetsEl = document.getElementById("map-view-presets");
    const mapTrailFiltersEl = document.getElementById("map-trail-filters");
    const trailControlsEl = document.getElementById("trail-map-controls");
    const mapWrapEl = document.getElementById("map-frame-wrap");
    const weatherIframeEl = document.getElementById("weather-map-iframe");
    const trailIframeEl = document.getElementById("trail-map-iframe");

    function isHomeMountainSelected() {
      return state.selectedResortId === "tangram" || state.selectedResortId === "madarao";
    }

    function getMapGeometry() {
      const rect = customTrailStageEl.getBoundingClientRect();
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

    function syncMapTouchAction() {
      const isZoomed = state.mapViewBox[2] < 1590;
      customTrailStageEl.classList.toggle("is-zoomed", isZoomed);
    }

    function commitMapViewBox() {
      if (mapCommitTimer) {
        clearTimeout(mapCommitTimer);
        mapCommitTimer = null;
      }
      if (mapRafId) {
        cancelAnimationFrame(mapRafId);
        mapRafId = 0;
      }
      const [x, y, w, h] = state.mapViewBox;
      state.committedViewBox = [x, y, w, h];
      trailSvgEl.style.transition = "none";
      trailSvgEl.style.transform = "none";
      trailSvgEl.setAttribute(
        "viewBox",
        x.toFixed(1) + " " + y.toFixed(1) + " " + w.toFixed(1) + " " + h.toFixed(1)
      );
      syncMapTouchAction();
    }

    function scheduleMapCommit(delayMs = 140) {
      if (mapCommitTimer) clearTimeout(mapCommitTimer);
      mapCommitTimer = setTimeout(commitMapViewBox, delayMs);
    }

    function flushMapTransform() {
      mapRafId = 0;
      const [x, y, w] = state.mapViewBox;
      const [cx, cy, cw] = state.committedViewBox;
      const { drawW, offX, offY } = getMapGeometry();
      const relZoom = cw / w;
      const tx = offX * (1 - relZoom) - (x - cx) * (drawW / w);
      const ty = offY * (1 - relZoom) - (y - cy) * (drawW / w);
      trailSvgEl.style.transition = mapNextAnimate
        ? "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      trailSvgEl.style.transform =
        "translate3d(" + tx.toFixed(2) + "px," + ty.toFixed(2) + "px,0) scale(" + relZoom.toFixed(4) + ")";
      syncMapTouchAction();
      mapNextAnimate = false;
    }

    function applyMapViewBox(animate = false, commitDelay = 0) {
      if (animate) mapNextAnimate = true;
      if (!mapRafId) {
        mapRafId = requestAnimationFrame(flushMapTransform);
      }
      if (commitDelay > 0) {
        scheduleMapCommit(commitDelay);
      }
    }

    window.addEventListener("resize", () => commitMapViewBox());

    function clampViewBox(x, y, w, h) {
      const cw = Math.max(480, Math.min(1600, w));
      const ch = cw * (960 / 1600);
      const cx = Math.max(0, Math.min(1600 - cw, x));
      const cy = Math.max(0, Math.min(960 - ch, y));
      return [cx, cy, cw, ch];
    }

    function updateWildlifeHud(justFoundNew = false) {
      const hud = document.getElementById("map-wildlife-hud");
      if (!hud) return;
      const isJa = state.lang === "ja";
      const roster = isGreenSeason() ? WILDLIFE_GREEN_ROSTER : WILDLIFE_WINTER_ROSTER;
      const foundCount = roster.filter((k) => state.discoveredWildlife.has(k)).length;
      const allFound = foundCount >= roster.length;
      hud.classList.toggle("complete", allFound);
      if (justFoundNew) {
        hud.classList.remove("pop");
        void hud.offsetWidth;
        hud.classList.add("pop");
        setTimeout(() => hud.classList.remove("pop"), 320);
      }
      hud.innerHTML = allFound
        ? (isJa
            ? "&#127942; 全" + roster.length + "種の森の仲間をコンプリート！"
            : "&#127942; All " + roster.length + " Mountain Creatures Found!")
        : (isJa
            ? '&#128062; 森の仲間図鑑 · <span class="num">' + foundCount + " / " + roster.length + "</span> 発見 · ヒント"
            : '&#128062; Wildlife Hunt · <span class="num">' + foundCount + " / " + roster.length + "</span> Found · Hint");
    }

    function openMapFullscreen() {
      if (state.mapFullscreen) return;
      state.mapFullscreen = true;
      customTrailWrapEl.classList.add("is-fullscreen");
      document.body.classList.add("map-fs-open");
      updateWildlifeHud(false);
      renderCustomTrailMap();
      requestAnimationFrame(() => commitMapViewBox());
    }

    function selectMapFeatureAndReveal(feat) {
      state.selectedMapFeature = feat;
      const roster = isGreenSeason() ? WILDLIFE_GREEN_ROSTER : WILDLIFE_WINTER_ROSTER;
      let isNew = false;
      if (feat && roster.includes(feat.kind) && !state.discoveredWildlife.has(feat.kind)) {
        state.discoveredWildlife.add(feat.kind);
        isNew = true;
        try {
          sessionStorage.setItem("mdk-wildlife-found", JSON.stringify([...state.discoveredWildlife]));
        } catch {}
      }
      if (!state.mapFullscreen) {
        openMapFullscreen();
        if (isNew) updateWildlifeHud(true);
      } else {
        updateWildlifeHud(isNew);
        renderCustomTrailMap();
      }
    }

    document.getElementById("map-wildlife-hud").addEventListener("click", (e) => {
      e.stopPropagation();
      const isJa = state.lang === "ja";
      const roster = isGreenSeason() ? WILDLIFE_GREEN_ROSTER : WILDLIFE_WINTER_ROSTER;
      const missing = roster.filter((k) => !state.discoveredWildlife.has(k));
      const hintKey = missing.length > 0 ? missing[Math.floor(Math.random() * missing.length)] : null;
      const title =
        missing.length === 0
          ? isJa ? "森の仲間マスター達成！" : "Shiki 4 Master Explorer!"
          : isJa ? "森の仲間探しヒント" : "Mountain Wildlife Hunt";
      const sub =
        missing.length === 0
          ? isJa ? "斑尾山と野尻湖の全キャラクターを発見しました" : "You spotted every hidden creature on Mt. Madarao & Lake Nojiri"
          : isJa
          ? "あと " + missing.length + " 種類隠れています（タップして集めよう）"
          : missing.length + " more hidden creatures to discover around the map";
      const note =
        missing.length === 0
          ? isJa
            ? "おめでとうございます！メゾン・ド・クマで温かい飲み物や檜風呂をお楽しみください。"
            : "Bravo! You found them all—celebrate with a warm drink or hinoki soak back at Maison de Kuma."
          : isJa
          ? WILDLIFE_HINTS[hintKey]?.ja || ""
          : WILDLIFE_HINTS[hintKey]?.en || "";
      mapInspectorEl.innerHTML =
        '<div class="map-inspector-head"><div>' +
        '<div class="map-inspector-title">' + escapeHtml(title) + "</div>" +
        '<div class="map-inspector-sub">' + escapeHtml(sub) + "</div>" +
        '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
        '<div class="map-inspector-note">' + escapeHtml(note) + "</div>";
      mapInspectorEl.classList.add("visible");
      document.getElementById("close-map-inspector").addEventListener("click", () => {
        mapInspectorEl.classList.remove("visible");
      });
    });

    function closeMapFullscreen() {
      if (!state.mapFullscreen) return;
      state.mapFullscreen = false;
      customTrailWrapEl.classList.remove("is-fullscreen");
      document.body.classList.remove("map-fs-open");
      state.selectedMapFeature = null;
      state.mapViewPreset = "full";
      state.mapViewBox = [0, 0, 1600, 960];
      mapViewPresetsEl.querySelectorAll("[data-map-view]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-map-view") === "full"));
      });
      renderCustomTrailMap();
      requestAnimationFrame(() => commitMapViewBox());
    }

    document.getElementById("map-open-fs-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openMapFullscreen();
    });
    document.getElementById("map-fs-close").addEventListener("click", (e) => {
      e.stopPropagation();
      closeMapFullscreen();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.mapFullscreen) closeMapFullscreen();
        closeQrModal();
        closeChaletDrawer();
      }
    });

    // Phone Map QR Modal + Chalet Guide (Wi-Fi, Dining, Live Roads, House Essentials)
    const qrModalBackdrop = document.getElementById("qr-modal-backdrop");
    const chaletDrawerBackdrop = document.getElementById("chalet-drawer-backdrop");
    const chaletWifiSsid = (params.get("wifi") || "").trim();
    const chaletWifiPass = (params.get("pass") || "").trim();

    function openQrModal() {
      const isJa = state.lang === "ja";
      const green = isGreenSeason();
      document.getElementById("qr-modal-eyebrow").textContent = green
        ? (isJa ? "お出かけに持ち出そう" : "Take It On The Trail")
        : (isJa ? "リフトの上でもチェック" : "Take It On The Lift");
      document.getElementById("qr-modal-title").textContent = green
        ? (isJa ? "スマホ版エリア・アウトドア地図" : "Phone Interactive Area Map")
        : (isJa ? "スマホ版コース・リフト地図" : "Phone Interactive Trail Map");
      document.getElementById("qr-modal-desc").textContent = green
        ? (isJa
            ? "スマホのカメラで読み取ると、斑尾山ハイキング・サイクリング・野尻湖マップをそのままお持ち出しいただけます。"
            : "Scan with your phone camera to carry the live Mt. Madarao & Lake Nojiri hiking, cycling & fishing map with you.")
        : (isJa
            ? "スマホのカメラで読み取ると、斑尾高原＆タングラムのリアルタイム運行マップをゲレンデに持ち出せます。"
            : "Scan with your phone camera to carry the live Mt. Madarao & Tangram trail map, lift status, and Nojiriko Terrace outlook onto the mountain.");
      document.getElementById("qr-modal-box").innerHTML = green
        ? PHONE_MAP_QR_GREEN
        : PHONE_MAP_QR_WINTER;
      const cNote = document.getElementById("qr-modal-concierge");
      if (cNote) cNote.style.display = "none";
      qrModalBackdrop.classList.add("open");
    }

    function openPlaceDirectionsModal(place) {
      const isJa = state.lang === "ja";
      document.getElementById("qr-modal-eyebrow").textContent = isJa
        ? "Googleマップ 経路案内 QR"
        : "Google Maps Directions QR";
      document.getElementById("qr-modal-title").textContent = place.title;
      document.getElementById("qr-modal-desc").textContent =
        (place.sub ? place.sub + " · " : "") +
        (place.hours || "") +
        (isJa
          ? " — スマホでスキャンするとGoogleマップで場所とルートが開きます。"
          : " — Scan with your phone camera to open directions in Google Maps.");
      document.getElementById("qr-modal-box").innerHTML =
        '<img src="/api/qr?text=' + encodeURIComponent(place.mapsUrl) + '" alt="Google Maps QR Code"/>';
      const cNote = document.getElementById("qr-modal-concierge");
      if (cNote) {
        cNote.style.display = "block";
        cNote.innerHTML = isJa
          ? "<strong>営業時間・直接ご予約について：</strong> Googleマップから最新の営業時間・電話番号・公式サイトをご確認のうえ、お店へ直接ご予約いただけます（冬季ピーク時は数日前のご予約がおすすめです）。"
          : "<strong>Hours &amp; Direct Booking:</strong> Scan for live hours, phone number, website, and directions in Google Maps — most Madarao spots recommend reserving directly a few days ahead in peak winter.";
      }
      qrModalBackdrop.classList.add("open");
    }

    function openHelpModal() {
      const isJa = state.lang === "ja";
      document.getElementById("qr-modal-eyebrow").textContent = isJa
        ? "Shiki 4 · Snowball Family サポート"
        : "Shiki 4 · Snowball Family Support";
      document.getElementById("qr-modal-title").textContent = isJa
        ? "ご滞在中のサポート・お問い合わせ"
        : "Need Help During Your Stay?";
      document.getElementById("qr-modal-desc").textContent = isJa
        ? "館内設備やご滞在でお困りの際は、スマホで下のQRコードをスキャンして Emily（エミリー）の WhatsApp へご連絡ください。"
        : "If you need assistance with the chalet or anything urgent during your stay, scan below to message Emily on WhatsApp.";
      document.getElementById("qr-modal-box").innerHTML = EMILY_WHATSAPP_QR;
      const cNote = document.getElementById("qr-modal-concierge");
      if (cNote) {
        cNote.style.display = "block";
        cNote.innerHTML =
          '<div class="help-contact-box" style="margin-top:0;">' +
            '<div class="help-contact-row">' +
              '<span class="help-contact-label">' + escapeHtml(isJa ? "担当" : "Host Support") + "</span>" +
              '<span class="help-contact-val">Emily · Snowball Family</span>' +
            "</div>" +
            '<div class="help-contact-row">' +
              '<span class="help-contact-label">WhatsApp</span>' +
              '<span class="help-contact-val">+81 70-2638-2855</span>' +
            "</div>" +
            '<div class="help-contact-row">' +
              '<span class="help-contact-label">Email</span>' +
              '<span class="help-contact-val">emily@snowballjapan.com</span>' +
            "</div>" +
          "</div>" +
          '<div style="margin-top:8px;font-size:0.74rem;color:var(--ink-muted);">' +
            escapeHtml(
              isJa
                ? "※レストランのご予約は、各ダイニングカードのGoogleマップQRからお店へ直接お問い合わせください。"
                : "Tip: For restaurant reservations, scan any dining card's Google Maps QR to check hours & book directly."
            ) +
          "</div>";
      }
      qrModalBackdrop.classList.add("open");
    }

    function renderMapsTipBarHtml() {
      const isJa = state.lang === "ja";
      return (
        '<div class="concierge-banner">' +
          '<div class="concierge-banner-text">' +
            (isJa
              ? "<strong>地図・直接ご予約：</strong> 各カードをタップすると Google マップの QR コードが開き、営業時間・電話番号・ルートをスマホで確認できます。"
              : "<strong>Directions &amp; Direct Booking:</strong> Tap any card to pop open a Google Maps QR code for live hours, phone numbers, websites, and turn-by-turn directions.") +
          "</div>" +
          '<span class="fav-badge">' + escapeHtml(isJa ? "タップで地図QR" : "Tap any card for Maps QR") + "</span>" +
        "</div>"
      );
    }

    function closeQrModal() {
      qrModalBackdrop.classList.remove("open");
    }

    function getDiningLocationGroups(isJa) {
      return [
        {
          key: "tangram",
          title: isJa ? "タングラムエリア" : "Tangram",
          sub: isJa ? "徒歩 / 車 2〜6分" : "Walk / 2–6 min from Shiki 4",
        },
        {
          key: "madarao_village",
          title: isJa ? "斑尾高原ビレッジ" : "Madarao Village",
          sub: isJa ? "車で約8分" : "8 min drive over the ridge",
        },
        {
          key: "regional",
          title: isJa ? "野尻湖・飯山・周辺エリア" : "Lake Nojiri, Iiyama & Regional",
          sub: isJa ? "車で10〜45分" : "10–45 min drive",
        },
      ];
    }

    function renderChaletDrawer() {
      const isJa = state.lang === "ja";
      const green = isGreenSeason();
      document.getElementById("chalet-drawer-sub").textContent = isJa
        ? "四季 Shiki 4 · メゾン・ド・クマ（Snowball Family）"
        : "Shiki 4 · Maison de Kuma · Snowball Family";
      document.getElementById("chalet-drawer-title").textContent = isJa
        ? "ご滞在案内＆ローカルコンシェルジュ"
        : "Chalet Guide & Local Concierge";
      document.getElementById("chalet-drawer-close-label").textContent = isJa ? "閉じる" : "Close";

      // Build live road & 4WD advisory from AMeDAS valley stations
      const obs = state.data?.observations || [];
      const iiyama = obs.find((o) => /iiyama|飯山/i.test(o.name + " " + (o.japaneseName || "")));
      const shinano = obs.find((o) => /shinano|信濃/i.test(o.name + " " + (o.japaneseName || "")));
      const valleyTemps = [iiyama?.tempC, shinano?.tempC].filter((v) => typeof v === "number");
      const minValleyC = valleyTemps.length ? Math.min(...valleyTemps) : null;
      const isIcyRoad = !green && (minValleyC === null || minValleyC <= 2);

      const roadTitle = green
        ? (isJa ? "県道504号・高原ドライブ案内" : "Route 504 Highland Roads")
        : isIcyRoad
        ? (isJa ? "路面凍結・圧雪注意（4WD＋スタッドレス必須）" : "Winter Road Alert · 4WD & Snow Tires Required")
        : (isJa ? "冬季路面注意（スタッドレス推奨）" : "Winter Mountain Roads · Snow Tires Advised");
      const roadDetail = green
        ? (isJa
            ? "Shiki 4 から野尻湖まで約10分・JR飯山駅まで約22分。見通しの良い高原道路ですが、夕方以降は野生動物にご注意ください。"
            : "Smooth scenic drive: 10 min to Lake Nojiri, 22 min to JR Iiyama Station. Watch for wildlife along shaded forest bends at dusk.")
        : (isJa
            ? "斑尾・タングラム周辺（県道504号）は急勾配と凍結箇所があります。スタッドレスタイヤ＋4WD（2WDはチェーン携行）でお出かけください。"
            : "Route 504 climbing to Shiki Enclave has steep snow-packed grades. Studless winter tires + 4WD are essential (carry chains for 2WD).");
      const obsChips = obs
        .slice(0, 2)
        .map((o) => {
          const lbl = isJa ? (o.japaneseName || o.name) : o.name;
          const tempStr = typeof o.tempC === "number" ? fmtTemp(o.tempC) : "—";
          return '<span class="green-tag num">' + escapeHtml(lbl + ": " + tempStr) + "</span>";
        })
        .join(" ");

      // Wi-Fi Card (supports dynamic ?wifi=SSID&pass=PASS kiosk params with live scannable QR!)
      const escapeWifi = (s) => s.replace(/([\\\\;,:"])/g, "\\\\$1");
      const wifiPayload = chaletWifiSsid
        ? "WIFI:T:" + (chaletWifiPass ? "WPA" : "nopass") + ";S:" + escapeWifi(chaletWifiSsid) + ";P:" + escapeWifi(chaletWifiPass) + ";;"
        : "";
      const wifiCardHtml = chaletWifiSsid
        ? '<div class="drawer-card gold-edge">' +
            '<div style="font-weight:700;font-size:0.9rem;color:var(--ink);">' + escapeHtml(isJa ? "館内 Wi-Fi" : "Chalet Wi-Fi") + "</div>" +
            '<div class="drawer-qr-mini"><img src="/api/qr?text=' + encodeURIComponent(wifiPayload) + '" alt="Wi-Fi QR Code"/></div>' +
            '<div class="wifi-cred-row"><span style="color:var(--ink-muted);">SSID</span><span class="wifi-cred-val">' + escapeHtml(chaletWifiSsid) + "</span></div>" +
            (chaletWifiPass
              ? '<div class="wifi-cred-row"><span style="color:var(--ink-muted);">' + escapeHtml(isJa ? "パスワード" : "Pass") + '</span><span class="wifi-cred-val">' + escapeHtml(chaletWifiPass) + "</span></div>"
              : "") +
          "</div>"
        : '<div class="drawer-card gold-edge">' +
            '<div style="font-weight:700;font-size:0.9rem;color:var(--ink);">' + escapeHtml(isJa ? "館内 Wi-Fi" : "Chalet Wi-Fi") + "</div>" +
            '<div class="dining-item-note" style="margin-top:4px;">' +
              escapeHtml(
                isJa
                  ? "高速Wi-Fiのネットワーク名とパスワードは、玄関のウェルカムカードおよび Snowball Family ご案内メールに記載しています。"
                  : "High-speed chalet Wi-Fi credentials are on the brass welcome card in the entryway and in your Snowball Family arrival email."
              ) +
            "</div>" +
            '<div class="dining-item-note" style="font-size:0.72rem;color:var(--ink-muted);margin-top:auto;">' +
              escapeHtml(
                isJa
                  ? "※キオスクURLに ?wifi=名前&pass=パスワード を追加すると自動QR表示できます"
                  : "Host tip: append ?wifi=SSID&pass=PASS to the tablet URL to enable instant tap-to-scan Wi-Fi QR."
              ) +
            "</div>" +
          "</div>";

      const phoneMapCardHtml =
        '<div class="drawer-card">' +
          '<div style="font-weight:700;font-size:0.9rem;color:var(--ink);">' + escapeHtml(isJa ? "スマホでコース地図" : "Phone Trail Map") + "</div>" +
          '<div class="drawer-qr-mini">' + (green ? PHONE_MAP_QR_GREEN : PHONE_MAP_QR_WINTER) + "</div>" +
          '<div class="dining-item-note" style="text-align:center;">' +
            escapeHtml(isJa ? "カメラでスキャンしてリアルタイム地図をスマホへ" : "Scan to take the live trail map & lifts onto the mountain") +
          "</div>" +
        "</div>";

      const grocerySpots = CHALET_GUIDE_DATA.dining.filter((d) => d.category === "grocery");
      const groceryHtml = grocerySpots
        .map((d) => {
          const houseNote = isJa ? d.houseNoteJa : d.houseNoteEn;
          return (
            '<div class="dining-item clickable" data-guide-dining="' + d.id + '">' +
              '<div class="dining-item-head">' +
                '<div class="dining-item-title">' + escapeHtml(isJa ? d.nameJa : d.nameEn) + "</div>" +
                '<span class="green-tag">' + escapeHtml(isJa ? d.travelJa : d.travelEn) + "</span>" +
              "</div>" +
              '<div class="dining-item-note">' + escapeHtml(isJa ? d.noteJa : d.noteEn) + "</div>" +
              (houseNote
                ? '<div class="house-note-quote">&#8220;' + escapeHtml(houseNote) + "&#8221;</div>"
                : "") +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:2px;">' +
                '<span class="green-tag num">' + escapeHtml(isJa ? d.hoursJa : d.hoursEn) + "</span>" +
                '<span class="card-qr-cue">' + uiIcon("qr", 12) + escapeHtml(isJa ? "地図QR ›" : "Maps QR ›") + "</span>" +
              "</div>" +
            "</div>"
          );
        })
        .join("");

      const diningShortcutCard =
        '<div class="dining-item clickable" id="drawer-dining-shortcut">' +
          '<div class="dining-item-head">' +
            '<div class="dining-item-title">' + escapeHtml(isJa ? "周辺レストラン＆温泉ガイドを見る" : "Browse Local Restaurants & Onsen") + "</div>" +
            '<span class="card-qr-cue">' + escapeHtml(isJa ? "タブを開く ›" : "Open Tab ›") + "</span>" +
          "</div>" +
          '<div class="dining-item-note">' +
            escapeHtml(
              isJa
                ? "タングラム・斑尾ビレッジ・野尻湖エリアのレストラン＆温泉一覧（GoogleマップQR付き）へ移動します。"
                : "Jump to the full Tangram, Madarao Village & Lake Nojiri dining and onsen list with Google Maps QR codes."
            ) +
          "</div>" +
        "</div>";

      const essentialsHtml = CHALET_GUIDE_DATA.essentials
        .map(
          (e) =>
            '<div class="dining-item">' +
              '<div class="dining-item-title">' + escapeHtml(isJa ? e.titleJa : e.titleEn) + "</div>" +
              '<div class="dining-item-note">' + escapeHtml(isJa ? e.bodyJa : e.bodyEn) + "</div>" +
            "</div>"
        )
        .join("");

      const supportDrawerCard =
        '<div class="dining-item clickable" id="drawer-help-trigger">' +
          '<div class="dining-item-head">' +
            '<div class="dining-item-title">' + escapeHtml(isJa ? "ご滞在中のサポート（お困りの際）" : "Need Help During Your Stay?") + "</div>" +
            '<span class="card-qr-cue">' + uiIcon("qr", 12) + escapeHtml(isJa ? "WhatsApp QR ›" : "WhatsApp QR ›") + "</span>" +
          "</div>" +
          '<div class="dining-item-note">' +
            escapeHtml(
              isJa
                ? "館内設備やご滞在でサポートが必要な場合は、こちらをタップして Emily の WhatsApp QR・メールアドレスを表示できます。"
                : "Tap here to view Emily's WhatsApp QR code and email if you need help with the chalet or anything urgent during your stay."
            ) +
          "</div>" +
        "</div>";

      document.getElementById("chalet-drawer-body").innerHTML =
        '<div class="drawer-qr-grid">' + wifiCardHtml + phoneMapCardHtml + "</div>" +
        supportDrawerCard +
        '<div class="road-advisory-card ' + (isIcyRoad ? "icy" : "") + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
            '<strong style="font-size:0.88rem;color:var(--ink);">' + uiIcon("car", 15) + " " + escapeHtml(roadTitle) + "</strong>" +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + obsChips + "</div>" +
          "</div>" +
          '<div class="dining-item-note">' + escapeHtml(roadDetail) + "</div>" +
        "</div>" +
        "<div>" +
          '<h3 class="drawer-section-title">' + escapeHtml(isJa ? "スーパー・買い出し＆グルメ" : "Groceries & Local Dining") + "</h3>" +
          '<div class="dining-list">' + groceryHtml + diningShortcutCard + "</div>" +
        "</div>" +
        "<div>" +
          '<h3 class="drawer-section-title">' + escapeHtml(isJa ? "ご滞在の基本情報＆緊急連絡先" : "House Essentials & Emergency") + "</h3>" +
          '<div class="dining-list">' + essentialsHtml + "</div>" +
        "</div>";

      const drawerDiningShortcut = document.getElementById("drawer-dining-shortcut");
      if (drawerDiningShortcut) {
        drawerDiningShortcut.addEventListener("click", () => {
          closeChaletDrawer();
          if (isGreenSeason()) {
            state.greenActivityFilter = "dining";
            setActiveTab("ops");
            renderOpsPanel();
          } else {
            state.winterActivityFilter = "dining";
            setActiveTab("activities");
            renderWinterActivitiesPanel();
          }
        });
      }

      const drawerHelpTrigger = document.getElementById("drawer-help-trigger");
      if (drawerHelpTrigger) {
        drawerHelpTrigger.addEventListener("click", () => {
          closeChaletDrawer();
          openHelpModal();
        });
      }

      document.querySelectorAll("[data-guide-dining]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.getAttribute("data-guide-dining");
          const d = CHALET_GUIDE_DATA.dining.find((item) => item.id === id);
          if (!d) return;
          openPlaceDirectionsModal({
            title: isJa ? d.nameJa : d.nameEn,
            sub: ((isJa ? d.cuisineJa : d.cuisineEn) ? (isJa ? d.cuisineJa : d.cuisineEn) + " · " : "") + (isJa ? d.travelJa : d.travelEn),
            hours: isJa ? d.hoursJa : d.hoursEn,
            mapsUrl: d.mapsUrl,
          });
        });
      });
    }

    function openChaletDrawer() {
      renderChaletDrawer();
      chaletDrawerBackdrop.classList.add("open");
    }

    function closeChaletDrawer() {
      chaletDrawerBackdrop.classList.remove("open");
    }

    document.getElementById("phone-map-qr-btn").addEventListener("click", openQrModal);
    document.getElementById("map-qr-shortcut-btn").addEventListener("click", openQrModal);
    const footerHelpBtnEl = document.getElementById("footer-help-btn");
    if (footerHelpBtnEl) footerHelpBtnEl.addEventListener("click", openHelpModal);
    document.getElementById("qr-modal-close").addEventListener("click", closeQrModal);
    qrModalBackdrop.addEventListener("click", (e) => {
      if (e.target === qrModalBackdrop) closeQrModal();
    });

    document.getElementById("chalet-guide-btn").addEventListener("click", openChaletDrawer);
    document.getElementById("chalet-drawer-close").addEventListener("click", closeChaletDrawer);
    chaletDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === chaletDrawerBackdrop) closeChaletDrawer();
    });

    function setMapViewPreset(presetId) {
      let found;
      if (isGreenSeason()) {
        const greenMap = { full: "full", tangram: "tangram", madarao: "lake", trees: "hiking" };
        const gid = greenMap[presetId] || "full";
        found = GREEN_SEASON_DATA.presets.find((p) => p.id === gid) || GREEN_SEASON_DATA.presets[0];
      } else {
        found = TRAIL_MAP_DATA.presets.find((p) => p.id === presetId) || TRAIL_MAP_DATA.presets[0];
      }
      state.mapViewPreset = presetId;
      state.mapViewBox = clampViewBox(
        found.viewBox[0],
        found.viewBox[1],
        found.viewBox[2],
        found.viewBox[3]
      );
      mapViewPresetsEl.querySelectorAll("[data-map-view]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-map-view") === presetId));
      });
      applyMapViewBox(true, 220);
    }

    function zoomCustomMap(factor, clientX = null, clientY = null, animate = false) {
      const [x, y, w, h] = state.mapViewBox;
      const clampedFactor = Math.max(0.75, Math.min(1.33, factor));
      const nw = Math.max(520, Math.min(1600, w * clampedFactor));
      const nh = nw * (960 / 1600);
      let anchorFracX = 0.5;
      let anchorFracY = 0.5;
      if (clientX !== null && clientY !== null) {
        const { rect, drawW, drawH, offX, offY } = getMapGeometry();
        if (drawW > 0 && drawH > 0) {
          anchorFracX = Math.max(0, Math.min(1, (clientX - rect.left - offX) / drawW));
          anchorFracY = Math.max(0, Math.min(1, (clientY - rect.top - offY) / drawH));
        }
      }
      const nx = x + (w - nw) * anchorFracX;
      const ny = y + (h - nh) * anchorFracY;
      state.mapViewBox = clampViewBox(nx, ny, nw, nh);
      applyMapViewBox(animate, animate ? 220 : 140);
    }

    function setMapTrailFilter(filter) {
      state.mapTrailFilter = filter;
      mapTrailFiltersEl.querySelectorAll("[data-map-filter]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-map-filter") === filter));
      });
      renderCustomTrailMap();
    }

    function setMapMode(mode) {
      state.mapMode = mode === "trails" ? "trails" : "weather";
      mapModeEl.querySelectorAll("[data-map-mode]").forEach((btn) => {
        btn.setAttribute(
          "aria-pressed",
          String(btn.getAttribute("data-map-mode") === state.mapMode)
        );
      });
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
    mapViewPresetsEl.querySelectorAll("[data-map-view]").forEach((btn) => {
      btn.addEventListener("click", () => setMapViewPreset(btn.getAttribute("data-map-view")));
    });
    mapTrailFiltersEl.querySelectorAll("[data-map-filter]").forEach((btn) => {
      btn.addEventListener("click", () => setMapTrailFilter(btn.getAttribute("data-map-filter")));
    });
    document.getElementById("map-zoom-in").addEventListener("click", () => zoomCustomMap(0.82, null, null, true));
    document.getElementById("map-zoom-out").addEventListener("click", () => zoomCustomMap(1.22, null, null, true));
    document.getElementById("map-zoom-reset").addEventListener("click", () => setMapViewPreset("full"));
    document.getElementById("back-home-map-btn").addEventListener("click", () => {
      selectResort("tangram", false);
      setMapMode("trails");
    });

    // Multi-touch pinch-to-zoom + 1- or 2-finger pan/scroll on tablet & trackpad
    const activePointers = new Map();
    let singleDrag = null;
    let pinchState = null;

    function svgScalePerPixel() {
      const { drawW } = getMapGeometry();
      if (!drawW) return 1;
      return state.mapViewBox[2] / drawW;
    }

    function markJustDragged() {
      customTrailStageEl.dataset.justDragged = "1";
      setTimeout(() => { delete customTrailStageEl.dataset.justDragged; }, 90);
    }

    customTrailStageEl.addEventListener("click", (e) => {
      if (e.target.closest(".map-fs-close")) return;
      if (!state.mapFullscreen) {
        e.stopPropagation();
        openMapFullscreen();
      }
    });

    customTrailStageEl.addEventListener("pointerdown", (e) => {
      if (!state.mapFullscreen) return;
      if (e.target.closest(".map-zoom-controls") || e.target.closest(".map-inspector") || e.target.closest(".map-fs-close") || e.target.closest(".map-wildlife-hud")) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 1) {
        pinchState = null;
        if (state.mapViewBox[2] < 1590) {
          singleDrag = {
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            origBox: [...state.mapViewBox],
            moved: false,
          };
        } else {
          singleDrag = null;
        }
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

    customTrailStageEl.addEventListener("pointermove", (e) => {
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

        // Pan with two-finger midpoint movement
        if (Math.abs(dMidX) > 0.5 || Math.abs(dMidY) > 0.5) {
          const scale = svgScalePerPixel();
          const [ox, oy, ow, oh] = state.mapViewBox;
          state.mapViewBox = clampViewBox(ox - dMidX * scale, oy - dMidY * scale, ow, oh);
          applyMapViewBox();
          pinchState.moved = true;
        }
        // Pinch zoom gently anchored at finger midpoint
        if (Math.abs(distRatio - 1) > 0.004) {
          zoomCustomMap(distRatio, newMidX, newMidY);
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
        customTrailStageEl.classList.add("dragging");
        const { drawW } = getMapGeometry();
        if (!drawW) return;
        const [ox, oy, ow, oh] = singleDrag.origBox;
        const scale = ow / drawW;
        state.mapViewBox = clampViewBox(ox - dxPx * scale, oy - dyPx * scale, ow, oh);
        applyMapViewBox(false);
      }
    });

    function endPointer(e) {
      activePointers.delete(e.pointerId);
      if (singleDrag && e.pointerId === singleDrag.id) {
        if (singleDrag.moved) {
          markJustDragged();
          commitMapViewBox();
        }
        singleDrag = null;
        customTrailStageEl.classList.remove("dragging");
      }
      if (activePointers.size < 2 && pinchState) {
        if (pinchState.moved) {
          markJustDragged();
          commitMapViewBox();
        }
        pinchState = null;
      }
    }
    customTrailStageEl.addEventListener("pointerup", endPointer);
    customTrailStageEl.addEventListener("pointercancel", endPointer);

    // Trackpad pinch (ctrlKey=true) zooms smoothly; two-finger scroll (ctrlKey=false) pans the map
    customTrailStageEl.addEventListener("wheel", (e) => {
      if (!state.mapFullscreen) return;
      if (state.activeTab !== "map" || state.mapMode !== "trails" || !isHomeMountainSelected()) return;
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const clampedDelta = Math.max(-45, Math.min(45, e.deltaY));
        const factor = Math.exp(clampedDelta * 0.0055);
        zoomCustomMap(factor, e.clientX, e.clientY);
        return;
      }
      // Two-finger scroll pans the map smoothly when zoomed in
      const [ox, oy, ow, oh] = state.mapViewBox;
      if (ow < 1590) {
        e.preventDefault();
        const scale = svgScalePerPixel();
        state.mapViewBox = clampViewBox(ox + e.deltaX * scale, oy + e.deltaY * scale, ow, oh);
        applyMapViewBox(false, 140);
      }
    }, { passive: false });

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
      if (typeof updateHearthReadout === "function") updateHearthReadout();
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

    function isImperial() {
      return state.measureUnit === "in";
    }
    function snowUnit() {
      return isImperial() ? "in" : "cm";
    }
    function windUnit() {
      return isImperial() ? "mph" : "km/h";
    }
    function rainUnit() {
      return isImperial() ? "in" : "mm";
    }

    function fmtCm(val) {
      if (val === null || val === undefined) return "0";
      if (isImperial()) {
        const inches = val / 2.54;
        if (inches < 0.2) return "0";
        if (inches < 10) return inches.toFixed(1).replace(/\\.0$/, "");
        return String(Math.round(inches));
      }
      if (val < 0.5) return "0";
      if (val < 10) return val.toFixed(1).replace(/\\.0$/, "");
      return String(Math.round(val));
    }

    function fmtSnow(val) {
      return fmtCm(val) + " " + snowUnit();
    }

    function fmtDepth(cm) {
      if (cm === null || cm === undefined) return "—";
      if (isImperial()) return Math.round(cm / 2.54) + " in";
      return Math.round(cm) + " cm";
    }

    function fmtElev(m) {
      if (m === null || m === undefined) return "—";
      if (isImperial()) return Math.round(m * 3.28084).toLocaleString("en-US") + " ft";
      return Math.round(m).toLocaleString("en-US") + " m";
    }

    function fmtElevCompact(m) {
      if (m === null || m === undefined) return "—";
      if (isImperial()) return Math.round(m * 3.28084).toLocaleString("en-US") + "ft";
      return Math.round(m) + "m";
    }

    function fmtElevRange(minM, maxM) {
      if (isImperial()) {
        return (
          Math.round(minM * 3.28084).toLocaleString("en-US") +
          "–" +
          Math.round(maxM * 3.28084).toLocaleString("en-US") +
          " ft"
        );
      }
      return Math.round(minM) + "–" + Math.round(maxM) + " m";
    }

    function fmtWindNum(kmh) {
      if (kmh === null || kmh === undefined) return "0";
      return String(Math.round(isImperial() ? kmh * 0.621371 : kmh));
    }

    function fmtWind(kmh) {
      return fmtWindNum(kmh) + " " + windUnit();
    }

    function fmtRainNum(mm) {
      if (mm === null || mm === undefined) return "0";
      if (isImperial()) {
        const inches = mm / 25.4;
        if (inches < 0.02) return "0";
        return inches.toFixed(2);
      }
      return mm < 0.5 ? "0" : mm.toFixed(1);
    }

    function fmtRainVal(mm) {
      if (isImperial()) return (mm / 25.4).toFixed(2);
      return mm.toFixed(1);
    }

    function fmtTemp(val, compact = false) {
      if (val === null || val === undefined) return "n/a";
      if (state.tempUnit === "F") {
        const f = Math.round((val * 9) / 5 + 32);
        return f + (compact ? "°" : "°F");
      }
      const r = Math.round(val);
      return (r > 0 ? "+" : "") + r + (compact ? "°" : "°C");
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
      if (resort.id === "tangram") {
        return t.homeMountain + " · " + t.tangramTag;
      }
      if (resort.id === "madarao") {
        return t.madaraoTag;
      }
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
      applyStaticTranslations();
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

      renderTopbarAmbient();
      renderHeaderKuma();
      if (typeof updateHearthReadout === "function") updateHearthReadout();
      if (hearthOpen && typeof renderHearthScene === "function") renderHearthScene();
      renderAlertBanner();
      renderHomeMountains();
      renderDetailForecast();
      renderOpsPanel();
      renderWinterActivitiesPanel();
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
      u.searchParams.set("metricWind", isImperial() ? "mph" : "km/h");
      u.searchParams.set("metricTemp", state.tempUnit === "F" ? "°F" : "°C");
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

    function resolveLiveLift(liftDef) {
      const ops = state.data?.resortStatuses?.[liftDef.resort];
      if (!ops?.lifts?.items) return null;
      return (
        ops.lifts.items.find((l) => l.japaneseName.includes(liftDef.statusMatchJa)) ||
        null
      );
    }

    function resolveLiveTrail(trailDef) {
      if (!trailDef.statusMatchJa) return null;
      const ops = state.data?.resortStatuses?.[trailDef.resort];
      if (!ops?.trails?.items) return null;
      const matches = ops.trails.items.filter((it) =>
        it.japaneseName.includes(trailDef.statusMatchJa)
      );
      if (!matches.length) return null;
      // Prefer open/partial if a multi-segment course (e.g. Upper/Lower) has one open
      return (
        matches.find((m) => m.status === "open") ||
        matches.find((m) => m.status === "partial") ||
        matches[0]
      );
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

    function renderMapInspector() {
      const feat = state.selectedMapFeature;
      if (!feat) {
        mapInspectorEl.classList.remove("visible");
        return;
      }
      const t = tr();
      const isJa = state.lang === "ja";

      if (feat.kind === "boat") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "野尻湖・わかさぎ釣り船" : "Lake Nojiri · Winter Fishing") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "四季 Shiki 4 から車で約15分" : "Scenic alpine lake · ~15 min drive from Shiki 4") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "冬の野尻湖は暖かいドーム船でのわかさぎ釣りと、野尻湖テラスからの絶景が名物です。"
              : "Famous in winter for heated wakasagi (smelt) fishing dome boats and panoramic views from Nojiriko Terrace."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "plane") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "ジャパウ便・長野上空" : "Inbound for Japow") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "東京から北陸新幹線で飯山駅まで約1時間45分" : "Tokyo → Iiyama Shinkansen (~1h 45m) → 22 min to Shiki 4") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "飯山駅から付属の4WD車で22分。四季 Shiki 4・メゾン・ド・クマへようこそ！"
              : "Your winter-ready 4WD waits at JR Iiyama Station—just a 22-minute scenic climb up to Shiki 4 · Maison de Kuma."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "hiker") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "北信五岳・妙高バックカントリー" : "Hokushin Alps Backcountry Hiker") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "妙高山・黒姫山など北信の山並み" : "Distant Northern Nagano peaks beyond Mt. Madarao") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "斑尾山の向こうに広がる妙高・黒姫の峰々。快晴の日は山頂や野尻湖テラスから絶景が望めます。"
              : "Across the valley rise Mt. Myoko and Mt. Kurohime—famous backcountry peaks visible on bluebird mornings from Mt. Madarao's ridge."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "skier") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "マダパウ・ツリーラン" : "Madapow Tree-Run Rider") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "斑尾名物・11以上の公認ツリーランコース" : "Crystal Bowl · Madarao's famous gladed powder") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "ブナ林のボウル地形に極上のパウダースノーが溜まる斑尾高原。ヘルメット着用がおすすめです。"
              : "Madarao's beech-tree bowls trap deep Sea-of-Japan lake-effect powder—one of the highest counts of official tree runs in Japan."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (WILDLIFE_CARDS[feat.kind]) {
        const w = WILDLIFE_CARDS[feat.kind];
        const greenNow = isGreenSeason();
        const title = isJa ? w.titleJa : w.titleEn;
        const sub = greenNow
          ? isJa ? (w.greenSubJa || w.subJa) : (w.greenSubEn || w.subEn)
          : isJa ? w.subJa : w.subEn;
        const note = greenNow
          ? isJa ? (w.greenNoteJa || w.noteJa) : (w.greenNoteEn || w.noteEn)
          : isJa ? w.noteJa : w.noteEn;
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(title) + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(sub) + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-note">' + escapeHtml(note) + "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "kamoshika") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "ニホンカモシカ" : "Japanese Serow (Kamoshika)") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "国の特別天然記念物・斑尾の森の住人" : "Nagano's Special Natural Monument") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "穏やかな森のヤギの仲間。斑尾の「カモシカコース」の名前の由来でもあり、静かな林間で出会えることがあります。"
              : "Gentle, shaggy mountain goat-antelope native to Nagano's snowy beech forests—namesake of Madarao's Kamoshika Course."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "fox") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "ホンドギツネ" : "Japanese Red Fox (Kitsune)") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "夕暮れのゲレンデ脇に足跡を残す森の旅人" : "Quiet dusk visitor around Madarao & Tangram") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "冬はふさふさの冬毛に包まれ、朝一番の圧雪バーンや林の縁にまっすぐな足跡を残していきます。"
              : "Wrapped in a thick winter coat, Nagano foxes leave neat tracks along the forest edge and quiet chalet lanes at dusk."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "balloon") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? "北信州の朝・熱気球" : "Morning Hot Air Balloon") + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? "澄んだ高原の空と北信五岳の絶景" : "Calm Nagano highland skies above Lake Nojiri") + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-note">' +
          escapeHtml(isJa
            ? "夏〜秋の高原は朝霧が晴れる瞬間が一番の絶景。早朝の野尻湖や斑尾山山頂から妙高連山がくっきり望めます。"
            : "Clear summer and autumn mornings bring glass-calm skies over Mt. Madarao and Lake Nojiri—prime time for sunrise coffee on the deck.") +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "sup") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? "野尻湖 SUP・カヤック" : "Lake Nojiri SUP Paddler") + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? "Shiki Enclave から車で約10分" : "Calm turquoise alpine water · 10 min drive") + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-note">' +
          escapeHtml(isJa
            ? "風穏やかな午前中は湖面が鏡のように静か。SUPボードやカヤックのレンタル・体験ツアーが湖畔各所で楽しめます。"
            : "Early mornings are mirror-calm on Lake Nojiri—rent a stand-up paddleboard or kayak right at the marina and glide toward Biwajima Island.") +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "ducks") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? "野尻湖のカモ親子" : "Lake Nojiri Ducks") + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? "静かな入り江の住人たち" : "Peaceful paddlers in the quiet cove") + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-note">' +
          escapeHtml(isJa
            ? "透明度抜群の野尻湖の入り江では、カモやカワセミなどの水鳥を間近に観察できます。"
            : "Spot ducks, herons, and kingfishers tucked along the shaded coves while kayaking or cycling the 16 km Lake Nojiri loop.") +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "monkey") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? "ニホンザル" : "Japanese Macaque (Snow Monkey)") + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? "地獄谷野猿公苑まで車で約50分（通年開園）" : "Jigokudani Monkey Park · 50 min drive (open year-round)") + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-note">' +
          escapeHtml(isJa
            ? "春〜夏はかわいい赤ちゃんザルが見られるベストシーズン！斑尾の森でもまれに群れを見かけることがあります。"
            : "Famous for winter hot springs, Nagano's wild macaques are even more playful in spring and summer when baby monkeys arrive.") +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "cyclist") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? "高原サイクリング" : "Highland Road & E-Bike Cyclist") + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? "県道504号 · Shiki Enclave 目の前から出発" : "Route 504 · Rides start right outside Shiki Enclave") + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-note">' +
          escapeHtml(isJa
            ? "野尻湖1周16kmや斑尾峠ヒルクライムなど、涼しい木陰を走る爽快ルートがすぐ目の前に広がります。"
            : "Roll straight out of Shiki Enclave down to the 16 km Lake Nojiri loop or climb the quiet shaded switchbacks over Madarao Pass.") +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "hare") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "ニホンノウサギ" : "Japanese Snow Hare (Nousagi)") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "冬は真っ白に変わる雪うさぎ・ラビットコース近く" : "Turns pure snow-white in winter · near Rabbit Course") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "積雪期は耳先だけ黒く体は真っ白に換毛。斑尾の「ラビットコース」周辺の新雪で足跡を探してみてください。"
              : "Camouflaged pure snow-white with black-tipped ears all winter—spot their tracks in the powder around Rabbit Course."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "kuma") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "メゾン・ド・クマのくまちゃん" : "Kuma-chan of Maison de Kuma") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "四季 Shiki 4 を見守る森のシンボル" : "Friendly mountain bear watching over Shiki 4") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "冬のあいだクマは冬眠中ですが、メゾン・ド・クマでは暖かい薪ストーブと檜風呂でお待ちしています。"
              : "Real Nagano bears are fast asleep in winter—meanwhile, Maison de Kuma's wood stove and hinoki bath are waiting just down the slope."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "shiki") {
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? "Shiki Enclave（四季 タングラム斑尾）" : "Shiki Enclave") +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? "四季 Shiki 4・メゾン・ド・クマ · リフトまで徒歩約6分" : "Home of Shiki 4 · Maison de Kuma · ~6 min walk to Tangram lifts") +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-note">' +
          escapeHtml(
            isJa
              ? "ホテルタングラム下・県道504号線沿いの4棟のプライベートレジデンス。タングラム第3・第5クワッドや第1リフト（斑尾連絡）へ好アクセス。"
              : "Four-home alpine enclave just off Route 504 below Hotel Tangram — quick access to Tangram Quads #3 & #5 and Lift #1 (Madarao summit link)."
          ) +
          "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderMapInspector();
        });
        return;
      }

      if (feat.kind === "green-route") {
        const rt = feat.item;
        const catLabel =
          rt.category === "hiking"
            ? isJa ? "ハイキング" : "Hiking"
            : rt.category === "cycling"
            ? isJa ? "サイクリング" : "Cycling"
            : isJa ? "観光リフト" : "Scenic Lift";
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? rt.nameJa : rt.nameEn) + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? rt.subtitleJa : rt.subtitleEn) + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-meta">' +
          '<span class="green-tag ' + (rt.category === "lift" ? "activity" : rt.category) + '">' + escapeHtml(catLabel) + "</span>" +
          '<span class="groom-tag num">' + escapeHtml(rt.distanceLabel) + "</span>" +
          '<span class="groom-tag">' + escapeHtml(isJa ? rt.durationJa : rt.durationEn) + "</span>" +
          "</div>" +
          '<div class="map-inspector-note">' + escapeHtml(isJa ? rt.noteJa : rt.noteEn) + "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "green-pin") {
        const pin = feat.item;
        const catMap = {
          fishing: isJa ? "釣り" : "Fishing",
          hiking: isJa ? "ハイキング" : "Hiking",
          cycling: isJa ? "サイクリング" : "Cycling",
          activity: isJa ? "アクティビティ" : "Activity",
          onsen: isJa ? "温泉" : "Onsen",
        };
        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head"><div>' +
          '<div class="map-inspector-title">' + escapeHtml(isJa ? pin.nameJa : pin.nameEn) + "</div>" +
          '<div class="map-inspector-sub">' + escapeHtml(isJa ? pin.subJa : pin.subEn) + "</div>" +
          '</div><button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button></div>' +
          '<div class="map-inspector-meta">' +
          '<span class="green-tag ' + pin.category + '">' + escapeHtml(catMap[pin.category] || pin.category) + "</span>" +
          '<span class="groom-tag">' + escapeHtml(isJa ? pin.travelJa : pin.travelEn) + "</span>" +
          '<span class="groom-tag">' + escapeHtml(isJa ? pin.seasonJa : pin.seasonEn) + "</span>" +
          "</div>" +
          '<div class="map-inspector-note">' + escapeHtml(isJa ? pin.noteJa : pin.noteEn) + "</div>";
        mapInspectorEl.classList.add("visible");
        document.getElementById("close-map-inspector").addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
        return;
      }

      if (feat.kind === "lift") {
        const lift = feat.item;
        const live = resolveLiveLift(lift);
        const status = live?.status || "unknown";
        const statusText = live
          ? isJa
            ? live.statusLabelJa || live.statusLabel
            : live.statusLabel
          : isJa
          ? "情報取得中"
          : "Live status unavailable";
        const note = live
          ? isJa
            ? live.noteJa || live.note
            : live.noteEn || live.note
          : "";
        const linkNote = isJa ? lift.linkNoteJa : lift.linkNoteEn;
        const resortLabel =
          lift.resort === "tangram"
            ? isJa
              ? "タングラム"
              : "Tangram Ski Circus"
            : isJa
            ? "斑尾高原"
            : "Madarao Kogen";

        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? lift.nameJa : lift.nameEn) +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? lift.nameEn : lift.nameJa) +
          " &middot; " +
          escapeHtml(resortLabel) +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-meta">' +
          '<span class="status-pill ' +
          status +
          '">' +
          escapeHtml(statusText) +
          "</span>" +
          (note ? '<span class="groom-tag">' + escapeHtml(note) + "</span>" : "") +
          "</div>" +
          (linkNote ? '<div class="map-inspector-note">' + escapeHtml(linkNote) + "</div>" : "");
      } else if (feat.kind === "trail") {
        const trail = feat.item;
        const live = resolveLiveTrail(trail);
        const status = live?.status || "unknown";
        const statusText = live
          ? isJa
            ? live.statusLabelJa || live.statusLabel
            : live.statusLabel
          : null;
        const gKey = live?.grooming || (trail.difficulty === "tree" ? "tree-run" : trail.ungroomed ? "ungroomed" : "groomed");
        const gLabel = t.groom[gKey] || "";
        const diffLabel = t.diffLabels[trail.difficulty] || trail.difficulty;
        const resortLabel =
          trail.resort === "tangram"
            ? isJa
              ? "タングラム"
              : "Tangram Ski Circus"
            : isJa
            ? "斑尾高原"
            : "Madarao Kogen";
        const specs = [];
        if (trail.lengthM) specs.push(trail.lengthM.toLocaleString() + " m");
        if (trail.avgPitchDeg && trail.maxPitchDeg) {
          specs.push(
            (isJa ? "平均 " : "avg ") +
              trail.avgPitchDeg +
              "° / " +
              (isJa ? "最大 " : "max ") +
              trail.maxPitchDeg +
              "°"
          );
        }

        mapInspectorEl.innerHTML =
          '<div class="map-inspector-head">' +
          "<div>" +
          '<div class="map-inspector-title">' +
          escapeHtml(isJa ? trail.nameJa : trail.nameEn) +
          "</div>" +
          '<div class="map-inspector-sub">' +
          escapeHtml(isJa ? trail.nameEn : trail.nameJa) +
          " &middot; " +
          escapeHtml(resortLabel) +
          "</div>" +
          "</div>" +
          '<button type="button" class="map-inspector-close" id="close-map-inspector">&times;</button>' +
          "</div>" +
          '<div class="map-inspector-meta">' +
          '<span class="groom-tag" style="border-left:3px solid ' +
          trailStrokeColor(trail.difficulty) +
          ';">' +
          escapeHtml(diffLabel) +
          "</span>" +
          (statusText
            ? '<span class="status-pill ' + status + '">' + escapeHtml(statusText) + "</span>"
            : "") +
          (gLabel ? '<span class="groom-tag ' + gKey + '">' + escapeHtml(gLabel) + "</span>" : "") +
          "</div>" +
          (specs.length
            ? '<div class="map-inspector-note num">' + escapeHtml(specs.join(" · ")) + "</div>"
            : "");
      }

      mapInspectorEl.classList.add("visible");
      const closeBtn = document.getElementById("close-map-inspector");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        });
      }
    }

    // Precompute alpine forests ONCE into 12 merged <path> layers (zero per-click rebuild, zero blur filter)
    const PRECOMPUTED_DASHBOARD_FOREST = (() => {
      const forestMassPaths = (TRAIL_MAP_DATA.forestPolygons || [])
        .map((z) => '<path d="' + z.canopyPath + '" fill="url(#forestCanopy)"/>')
        .join("");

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
          const intersect =
            yi > py !== yj > py &&
            px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
          if (intersect) inside = !inside;
        }
        return inside;
      }

      const rand = makePrng(20261225);
      const generatedTrees = [];

      function fillPolyWithTrees(poly, minS, maxS, dx, dy) {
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
            const scale = minS + rand() * (maxS - minS);
            const widthStretch = 0.9 + rand() * 0.2;
            const toneIdx = Math.floor(rand() * 4);
            generatedTrees.push({ tx, ty, scale, widthStretch, toneIdx });
          }
        }
      }

      (TRAIL_MAP_DATA.forestPolygons || []).forEach((zone) => {
        fillPolyWithTrees(zone.polygon, zone.scale[0], zone.scale[1], zone.spacing[0], zone.spacing[1]);
      });
      (TRAIL_MAP_DATA.treeBowls || []).forEach((bowl) => {
        fillPolyWithTrees(bowl.polygon, bowl.scale[0], bowl.scale[1], 18, 16);
      });
      generatedTrees.sort((a, b) => a.ty - b.ty);

      const treePalette = [
        ["#1d4e3a", "#143a2a", "#eaf4fc"],
        ["#255c44", "#194533", "#e4f1fb"],
        ["#2d684d", "#1e4f3a", "#eef7fe"],
        ["#194231", "#113023", "#dcebf8"],
      ];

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

      const darkBuckets = ["", "", "", ""];
      const midBuckets = ["", "", "", ""];
      const snowBuckets = ["", "", "", ""];
      for (const { tx, ty, scale, widthStretch, toneIdx } of generatedTrees) {
        const sx = scale * widthStretch;
        const sy = scale;
        darkBuckets[toneIdx] += bakePoly(DARK_PTS, tx, ty, sx, sy);
        midBuckets[toneIdx] += bakePoly(MID_PTS, tx, ty, sx, sy);
        snowBuckets[toneIdx] += bakePoly(SNOW1_PTS, tx, ty, sx, sy) + bakePoly(SNOW2_PTS, tx, ty, sx, sy);
      }

      const greenPalette = [
        ["#2f7a46", "#1d5730"],
        ["#3e8e4f", "#276438"],
        ["#4c9c53", "#2f7039"],
        ["#28683b", "#184727"],
      ];

      let mergedTrees = "";
      let mergedGreenTrees = "";
      for (let i = 0; i < 4; i++) {
        const [midC, darkC, snowC] = treePalette[i];
        const [gMid, gDark] = greenPalette[i];
        if (darkBuckets[i]) {
          mergedTrees += '<path d="' + darkBuckets[i] + '" fill="' + darkC + '"/>';
          mergedGreenTrees += '<path d="' + darkBuckets[i] + '" fill="' + gDark + '"/>';
        }
        if (midBuckets[i]) {
          mergedTrees += '<path d="' + midBuckets[i] + '" fill="' + midC + '" opacity="0.88"/>';
          mergedGreenTrees += '<path d="' + midBuckets[i] + '" fill="' + gMid + '" opacity="0.9"/>';
        }
        if (snowBuckets[i]) mergedTrees += '<path d="' + snowBuckets[i] + '" fill="' + snowC + '" opacity="0.72"/>';
      }

      return {
        winter: "<g>" + forestMassPaths + '</g><g opacity="0.96">' + mergedTrees + "</g>",
        green: "<g>" + forestMassPaths + '</g><g opacity="0.94">' + mergedGreenTrees + "</g>",
      };
    })();

    function renderGreenAreaMap() {
      const isJa = state.lang === "ja";
      const filter = state.mapTrailFilter; // all | open(=fishing) | tree(=hiking) | groomed(=cycling)
      const catFilter =
        filter === "open" ? "fishing" : filter === "tree" ? "hiking" : filter === "groomed" ? "cycling" : "all";
      const sub = getGreenSubSeason();
      const sun = computeSunTimesJst();

      const linkBar = document.getElementById("link-status-bar");
      linkBar.innerHTML =
        '<div class="link-status-group">' +
        '<span style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--gold-deep);">' +
        escapeHtml(isJa ? "グリーンシーズン見どころ" : "Green Season Highlights") +
        "</span>" +
        '<button type="button" class="link-badge open" data-green-jump="pin-nojiri-fishing"><span class="link-dot"></span><span>' +
        escapeHtml(isJa ? "野尻湖バス釣り (車10分)" : "Lake Nojiri Fishing (10m)") +
        "</span></button>" +
        '<button type="button" class="link-badge open" data-green-jump="g-hike-summit"><span class="link-dot"></span><span>' +
        escapeHtml(isJa ? "斑尾山ハイク (1,382m)" : "Mt. Madarao Hike (1,382m)") +
        "</span></button>" +
        '<button type="button" class="link-badge open" data-green-jump="g-cycle-lake"><span class="link-dot"></span><span>' +
        escapeHtml(isJa ? "野尻湖1周16km自転車" : "Lake Nojiri 16km Cycle") +
        "</span></button>" +
        "</div>" +
        '<span style="font-size:0.73rem;color:var(--ink-muted);" class="num">' +
        escapeHtml((isJa ? "日の出 " : "Sunrise ") + sun.sunrise + (isJa ? " · 日の入 " : " · Sunset ") + sun.sunset + " JST") +
        "</span>";

      linkBar.querySelectorAll("[data-green-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-green-jump");
          const pin = GREEN_SEASON_DATA.pins.find((p) => p.id === id);
          const rt = GREEN_SEASON_DATA.routes.find((r) => r.id === id);
          if (pin) state.selectedMapFeature = { kind: "green-pin", item: pin };
          else if (rt) state.selectedMapFeature = { kind: "green-route", item: rt };
          if (!state.mapFullscreen) openMapFullscreen();
          else renderCustomTrailMap();
        });
      });

      const routeColor = (cat) =>
        cat === "hiking" ? "#f59e0b" : cat === "cycling" ? "#38bdf8" : "#c084fc";
      const pinColor = (cat) =>
        cat === "fishing"
          ? "#0284c7"
          : cat === "hiking"
          ? "#d97706"
          : cat === "cycling"
          ? "#16a34a"
          : cat === "onsen"
          ? "#e11d48"
          : "#7c3aed";
      const pinGlyph = (cat) =>
        cat === "fishing" ? "F" : cat === "hiking" ? "H" : cat === "cycling" ? "C" : cat === "onsen" ? "♨" : "★";

      const routeLabels = [];
      const routeEls = GREEN_SEASON_DATA.routes
        .map((rt) => {
          const visible =
            catFilter === "all" ||
            rt.category === catFilter ||
            (catFilter === "hiking" && rt.category === "lift");
          const isSel =
            state.selectedMapFeature?.kind === "green-route" &&
            state.selectedMapFeature?.item?.id === rt.id;
          const col = routeColor(rt.category);
          routeLabels.push(
            '<text x="' +
              rt.labelX +
              '" y="' +
              rt.labelY +
              '" text-anchor="middle" data-green-route="' +
              rt.id +
              '" class="map-trail-label ' +
              (visible ? "" : "dimmed") +
              (isSel ? " selected" : "") +
              '">' +
              escapeHtml(isJa ? rt.nameJa : rt.nameEn) +
              "</text>"
          );
          return (
            '<g class="map-interactive ' +
            (visible ? "" : "dimmed") +
            '" data-green-route="' +
            rt.id +
            '">' +
            (isSel
              ? '<path d="' + rt.path + '" fill="none" stroke="#fef08a" stroke-width="12" stroke-linecap="round" opacity="0.9"/>'
              : "") +
            '<path d="' +
            rt.path +
            '" fill="none" stroke="rgba(16,32,24,0.8)" stroke-width="6.6" stroke-linecap="round"/>' +
            '<path d="' +
            rt.path +
            '" fill="none" stroke="' +
            col +
            '" stroke-width="3.6" stroke-linecap="round"' +
            (rt.category === "hiking"
              ? ' stroke-dasharray="7 5"'
              : rt.category === "lift"
              ? ' stroke-dasharray="10 4"'
              : "") +
            "/>" +
            '<path d="' +
            rt.path +
            '" fill="none" stroke="rgba(255,255,255,0.001)" stroke-width="26" stroke-linecap="round" pointer-events="stroke"/>' +
            "</g>"
          );
        })
        .join("");

      const pinEls = GREEN_SEASON_DATA.pins
        .map((pin) => {
          const visible = catFilter === "all" || pin.category === catFilter;
          const isSel =
            state.selectedMapFeature?.kind === "green-pin" &&
            state.selectedMapFeature?.item?.id === pin.id;
          const bg = pinColor(pin.category);
          return (
            '<g class="map-interactive ' +
            (visible ? "" : "dimmed") +
            '" data-green-pin="' +
            pin.id +
            '" transform="translate(' +
            pin.x +
            "," +
            pin.y +
            ')" pointer-events="all">' +
            (isSel ? '<circle r="19" fill="rgba(254,240,138,0.45)" stroke="#fef08a" stroke-width="2.6"/>' : "") +
            '<circle r="12" fill="' +
            bg +
            '" stroke="#ffffff" stroke-width="2.2"/>' +
            '<text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff" font-family="var(--font-sans)">' +
            pinGlyph(pin.category) +
            "</text>" +
            '<text y="24" text-anchor="middle" class="map-trail-label ' +
            (isSel ? "selected" : "") +
            '">' +
            escapeHtml(isJa ? pin.nameJa : pin.nameEn) +
            "</text>" +
            "</g>"
          );
        })
        .join("");

      const slopeStart = sub === "autumn" ? "#8ca252" : "#76ab63";
      const slopeMid = sub === "autumn" ? "#6d8843" : "#4f8a4b";
      const slopeEnd = sub === "autumn" ? "#556f38" : "#3a6e3e";

      trailSvgEl.innerHTML =
        "<defs>" +
          '<linearGradient id="greenSky" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#1d65a8"/>' +
            '<stop offset="55%" stop-color="#4e9ad8"/>' +
            '<stop offset="100%" stop-color="#bde3f8"/>' +
          "</linearGradient>" +
          '<linearGradient id="greenSlope" x1="0.1" y1="0" x2="0.85" y2="1">' +
            '<stop offset="0%" stop-color="' + slopeStart + '"/>' +
            '<stop offset="55%" stop-color="' + slopeMid + '"/>' +
            '<stop offset="100%" stop-color="' + slopeEnd + '"/>' +
          "</linearGradient>" +
          '<linearGradient id="greenShadow" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#2c5834"/>' +
            '<stop offset="100%" stop-color="#1d4026"/>' +
          "</linearGradient>" +
          '<linearGradient id="greenLake" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#0d6e9e"/>' +
            '<stop offset="100%" stop-color="#27a2c9"/>' +
          "</linearGradient>" +
          '<linearGradient id="greenValley" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#8bb974"/>' +
            '<stop offset="100%" stop-color="#69985a"/>' +
          "</linearGradient>" +
          '<linearGradient id="forestCanopy" x1="0" y1="0" x2="0.5" y2="1">' +
            '<stop offset="0%" stop-color="#2b6b3a" stop-opacity="0.32"/>' +
            '<stop offset="100%" stop-color="#174424" stop-opacity="0.48"/>' +
          "</linearGradient>" +
          '<clipPath id="mountainClip">' +
            '<path d="M 0,534 C 120,449 275,359 435,276 C 535,222 615,168 670,152 C 728,166 818,224 935,272 C 986,286 1032,280 1082,300 C 1220,352 1395,422 1600,539 L 1600,860 L 0,860 Z"/>' +
          "</clipPath>" +
        "</defs>" +

        // 1. Summer Sky & Green Northern Nagano Peaks
        '<rect x="0" y="0" width="1600" height="620" fill="url(#greenSky)"/>' +
        '<path d="M 0,255 L 110,198 L 220,235 L 350,176 L 470,218 L 590,172 L 730,215 L 880,168 L 1040,212 L 1190,162 L 1360,206 L 1490,174 L 1600,205 L 1600,620 L 0,620 Z" fill="#4f827c" opacity="0.52"/>' +
        '<path d="M 0,290 L 140,232 L 290,262 L 420,208 L 555,250 L 790,206 L 960,248 L 1140,202 L 1320,246 L 1480,214 L 1600,240 L 1600,620 L 0,620 Z" fill="#5e9378" opacity="0.62"/>' +

        // Graceful flock of summer birds soaring across the blue sky
        '<g transform="translate(528, 118)" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round">' +
          '<path d="M -32,10 Q -26,4 -20,8 Q -14,4 -8,10"/>' +
          '<path d="M -4,0 Q 1,-6 6,-1 Q 11,-6 16,0"/>' +
          '<path d="M 22,7 Q 27,2 32,6 Q 37,2 42,7"/>' +
          '<path d="M -14,-12 Q -9,-16 -4,-13 Q 1,-16 6,-12" opacity="0.78"/>' +
          '<path d="M 38,-6 Q 42,-10 46,-7 Q 50,-10 54,-6" opacity="0.7"/>' +
        "</g>" +
        '<g transform="translate(946, 150)" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="1.35" stroke-linecap="round">' +
          '<path d="M -18,4 Q -14,0 -10,3 Q -6,0 -2,4"/>' +
          '<path d="M 6,-3 Q 10,-7 14,-4 Q 18,-7 22,-3"/>' +
          '<path d="M 28,5 Q 31,2 34,4 Q 37,2 40,5" opacity="0.72"/>' +
        "</g>" +

        // Colorful Hot Air Balloon floating in the morning sky (left, enlarged)
        '<g class="map-interactive" data-map-balloon="1" transform="translate(128, 122) scale(1.32)" pointer-events="all">' +
          '<circle r="32" fill="rgba(255,255,255,0.001)"/>' +
          '<path d="M 0,-26 C 14,-26 22,-15 20,-2 C 18,9 9,15 6,21 L -6,21 C -9,15 -18,9 -20,-2 C -22,-15 -14,-26 0,-26 Z" fill="#d9483b" stroke="#18222f" stroke-width="1.2"/>' +
          '<path d="M 0,-26 C 8,-26 12,-14 10,-2 C 9,9 4,15 3,21 L -3,21 C -4,15 -9,9 -10,-2 C -12,-14 -8,-26 0,-26 Z" fill="#f5c518"/>' +
          '<path d="M 0,-26 C 3.5,-26 5,-14 4,-2 C 3.5,9 2,15 1.5,21 L -1.5,21 C -2,15 -3.5,9 -4,-2 C -5,-14 -3.5,-26 0,-26 Z" fill="#fff7ed"/>' +
          '<line x1="-4.5" y1="21" x2="-3.5" y2="27" stroke="#f6f1e7" stroke-width="1"/>' +
          '<line x1="4.5" y1="21" x2="3.5" y2="27" stroke="#f6f1e7" stroke-width="1"/>' +
          '<rect x="-5" y="27" width="10" height="7" rx="1.5" fill="#9a6b3e" stroke="#18222f" stroke-width="1"/>' +
        "</g>" +

        // Little Jet Airplane cruising high in the upper-right sky (enlarged)
        '<g class="map-interactive" data-map-plane="1" transform="translate(1432, 78) scale(1.35)" pointer-events="all">' +
          '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
          '<path d="M -86,25 Q -46,13 -12,3" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M -78,28 Q -42,17 -10,6" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.3" stroke-linecap="round"/>' +
          '<g transform="rotate(-16)">' +
            '<path d="M -11,0 L 12,0 C 15,0 16,-1.6 12,-2.2 L -10,-2.2 Z" fill="#ffffff"/>' +
            '<path d="M -2,-1.5 L -6,-9 L -2.5,-9 L 3.5,-1.5 Z" fill="#e0f2fe"/>' +
            '<path d="M -1,-0.5 L -5,7.5 L -1.5,7.5 L 4,-0.5 Z" fill="#ffffff"/>' +
            '<path d="M -10,-1.5 L -13,-6.5 L -10.5,-6.5 L -7.5,-1.5 Z" fill="#fbbf24"/>' +
          "</g>" +
        "</g>" +

        // Side Headers
        '<g transform="translate(300, 96)">' +
          '<text y="0" text-anchor="middle" font-size="22" font-weight="600" letter-spacing="0.14em" fill="#f9f8f6" font-family="var(--font-display)">' +
            escapeHtml(isJa ? "斑尾高原・信越トレイル" : "MT. MADARAO · HIKING & MTB") +
          "</text>" +
          '<line x1="-96" y1="9" x2="96" y2="9" stroke="#e4ca93" stroke-width="1" opacity="0.7"/>' +
          '<text y="24" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="0.12em" fill="#fef08a" font-family="var(--font-sans)">' +
            escapeHtml(isJa ? "山頂 1,382m · 希望湖 · 湿原木道" : "SUMMIT 1,382m · KIBO LAKE · SHINETSU TRAIL") +
          "</text>" +
        "</g>" +
        '<g transform="translate(1140, 96)">' +
          '<text y="0" text-anchor="middle" font-size="22" font-weight="600" letter-spacing="0.14em" fill="#f9f8f6" font-family="var(--font-display)">' +
            escapeHtml(isJa ? "タングラム・野尻湖" : "TANGRAM & LAKE NOJIRI") +
          "</text>" +
          '<line x1="-88" y1="9" x2="88" y2="9" stroke="#e4ca93" stroke-width="1" opacity="0.7"/>' +
          '<text y="24" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="0.12em" fill="#fef08a" font-family="var(--font-sans)">' +
            escapeHtml(isJa ? "バス釣り・SUP・ゴルフ・サイクリング" : "FISHING · SUP · GOLF · CYCLING · SHIKI ENCLAVE") +
          "</text>" +
        "</g>" +

        // 2. Turquoise Lake Nojiri + Bass Fishing Boat, Leaping Fish, SUP Paddler & Ducks
        '<path d="M 1110,272 C 1220,244 1390,232 1600,258 L 1600,445 C 1475,405 1315,356 1110,272 Z" fill="url(#greenLake)"/>' +
        '<path d="M 1215,274 C 1310,266 1415,268 1535,286" fill="none" stroke="rgba(225,250,255,0.5)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<text x="1430" y="290" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="0.12em" fill="rgba(240,252,255,0.92)" font-family="var(--font-sans)">' +
          escapeHtml(isJa ? "野尻湖" : "LAKE NOJIRI") +
        "</text>" +
        // SUP Paddler gliding across calm Lake Nojiri (enlarged)
        '<g class="map-interactive" data-map-sup="1" transform="translate(1258, 294) scale(1.48)" pointer-events="all">' +
          '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
          '<ellipse cx="0" cy="7" rx="18" ry="2.6" fill="none" stroke="rgba(225,250,255,0.65)" stroke-width="1.1"/>' +
          '<ellipse cx="0" cy="4" rx="14" ry="2.8" fill="#fbbf24" stroke="#18222f" stroke-width="0.8"/>' +
          '<line x1="-1" y1="3" x2="-1" y2="-6" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="-1" cy="-9.5" r="2.6" fill="#f3d6b8"/>' +
          '<line x1="-3" y1="-5" x2="7" y2="8" stroke="#f8fafc" stroke-width="1.3" stroke-linecap="round"/>' +
          '<ellipse cx="7.5" cy="8.5" rx="2.4" ry="1" fill="#38bdf8"/>' +
        "</g>" +
        // Summer Bass Fishing Boat & Leaping Smallmouth Bass (enlarged)
        '<g class="map-interactive" data-map-boat="1" transform="translate(1374, 326) scale(1.38)" pointer-events="all">' +
          '<circle r="26" fill="rgba(255,255,255,0.001)"/>' +
          '<ellipse cx="0" cy="8" rx="20" ry="3" fill="none" stroke="rgba(225,250,255,0.58)" stroke-width="1.1"/>' +
          '<path d="M -4,1 C -4,-4 -1,-7 1.5,-7 C 4,-7 5.5,-4 5.5,1 Z" fill="#2563eb"/>' +
          '<circle cx="0.8" cy="-10" r="3" fill="#f3d6b8"/>' +
          '<path d="M -4.5,-11.5 L 6,-11.5 L 3.5,-14.5 L -2,-14.5 Z" fill="#e4ca93" stroke="#18222f" stroke-width="0.6"/>' +
          '<path d="M 4,-4 Q 15,-15 26,-10" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"/>' +
          '<path d="M 26,-10 Q 27,-2 26.5,8" fill="none" stroke="rgba(240,252,255,0.88)" stroke-width="0.9" stroke-dasharray="2 1"/>' +
          '<path d="M -16,0 L 16,0 L 11.5,7 L -11.5,7 Z" fill="#9a6b3e" stroke="#f8fafc" stroke-width="0.9"/>' +
        "</g>" +
        '<g class="map-interactive" data-map-boat="1" transform="translate(1432, 340) scale(1.45)" pointer-events="all">' +
          '<circle r="18" fill="rgba(255,255,255,0.001)"/>' +
          '<ellipse cx="0" cy="7" rx="9" ry="2.2" fill="none" stroke="rgba(225,250,255,0.8)" stroke-width="1.1"/>' +
          '<g transform="translate(0, -3) rotate(-28)">' +
            '<path d="M -7,0 Q 0,-4.6 7.5,-0.5 Q 0,3.8 -7,0 Z" fill="#86efac" stroke="#14532d" stroke-width="0.8"/>' +
            '<polygon points="-6.5,0 -10.5,-3 -10.5,3" fill="#4ade80" stroke="#14532d" stroke-width="0.7"/>' +
            '<circle cx="4" cy="-0.8" r="0.8" fill="#18222f"/>' +
          "</g>" +
        "</g>" +
        // Cute pair of Lake Ducks paddling in the quiet far cove (enlarged)
        '<g class="map-interactive" data-map-ducks="1" transform="translate(1538, 316) scale(1.55)" pointer-events="all">' +
          '<circle r="22" fill="rgba(255,255,255,0.001)"/>' +
          '<ellipse cx="-4" cy="4" rx="7" ry="1.8" fill="none" stroke="rgba(225,250,255,0.62)" stroke-width="0.9"/>' +
          '<ellipse cx="-4" cy="1.5" rx="5.5" ry="3.2" fill="#f8fafc" stroke="#18222f" stroke-width="0.7"/>' +
          '<circle cx="1.5" cy="-1.8" r="2.4" fill="#15803d" stroke="#18222f" stroke-width="0.7"/>' +
          '<polygon points="3.5,-2 6.5,-1.2 3.5,-0.4" fill="#f59e0b"/>' +
          '<ellipse cx="10" cy="6" rx="4.2" ry="2.4" fill="#fde68a" stroke="#18222f" stroke-width="0.6"/>' +
          '<circle cx="14" cy="3.6" r="1.8" fill="#fde68a" stroke="#18222f" stroke-width="0.6"/>' +
          '<polygon points="15.5,3.4 17.5,4 15.5,4.6" fill="#f59e0b"/>' +
        "</g>" +

        // 3. Green Mountain Massif + Relief + Valley Meadow
        '<path d="M 0,530 C 120,445 275,355 435,272 C 535,218 615,164 670,148 C 728,162 818,220 935,268 C 986,282 1032,276 1082,296 C 1220,348 1395,418 1600,535 L 1600,960 L 0,960 Z" fill="url(#greenSlope)"/>' +
        '<path d="M 670,148 C 636,240 598,352 558,475 C 516,608 480,722 444,826 L 615,838 C 668,728 712,604 744,480 C 756,368 730,232 670,148 Z" fill="url(#greenShadow)" opacity="0.34"/>' +
        '<path d="M 0,530 C 135,442 292,354 452,268 C 350,368 232,486 140,624 C 82,714 38,790 0,842 Z" fill="url(#greenShadow)" opacity="0.4"/>' +
        '<path d="M 1054,288 C 1185,342 1355,416 1515,522 L 1600,618 L 1600,775 L 1418,684 C 1324,570 1205,452 1054,288 Z" fill="url(#greenShadow)" opacity="0.26"/>' +
        '<path d="M 0,836 C 260,858 550,868 850,842 C 1110,816 1350,782 1600,758 L 1600,960 L 0,960 Z" fill="url(#greenValley)"/>' +

        // Lavender Park patch + Golf Fairways + Kibō Lake
        '<ellipse cx="1018" cy="598" rx="76" ry="34" transform="rotate(-14 1018 598)" fill="#9b67d4" opacity="0.48"/>' +
        '<ellipse cx="1396" cy="642" rx="92" ry="36" transform="rotate(12 1396 642)" fill="#84cc58" opacity="0.52"/>' +
        '<ellipse cx="224" cy="546" rx="46" ry="20" fill="#2389b8" stroke="#c7eeff" stroke-width="1.5" opacity="0.9"/>' +

        // 4. Lush Summer Forests (12 merged GPU-friendly paths)
        '<g clip-path="url(#mountainClip)">' + PRECOMPUTED_DASHBOARD_FOREST.green + "</g>" +

        // 5. Base Road Route 504
        '<g>' +
          '<path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#e2e8f0" stroke-width="6.5" stroke-linecap="round"/>' +
          '<g transform="translate(1352, 820)">' +
            '<rect x="-18" y="-10" width="36" height="20" rx="5" fill="#2563a6" stroke="#ffffff" stroke-width="1.5"/>' +
            '<text y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff" font-family="var(--font-sans)">504</text>' +
          "</g>" +
        "</g>" +

        // 6. Interactive Hiking, Cycling & Scenic Lift Routes
        "<g>" + routeEls + "</g>" +
        "<g>" + routeLabels.join("") + "</g>" +

        // 7. Interactive Fishing, Golf, Lavender, SUP & Onsen Pins
        "<g>" + pinEls + "</g>" +

        // 8. Summit & Nojiriko Terrace Markers
        '<g transform="translate(670, 146)">' +
          '<polygon points="0,-12 -7,2 7,2" fill="#fbbf24" stroke="#18222f" stroke-width="1.5"/>' +
          '<text y="-32" text-anchor="middle" font-size="18" font-weight="700" letter-spacing="0.06em" fill="#f9f8f6" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(16,32,56,0.8);stroke-width:4px;">' +
            escapeHtml(isJa ? "斑尾山" : "MT. MADARAO") +
          "</text>" +
          '<text y="-17" text-anchor="middle" font-size="11.5" font-weight="600" letter-spacing="0.14em" fill="#fef08a" font-family="var(--font-sans)">1,382 m</text>' +
        "</g>" +
        '<g class="map-interactive" data-map-terrace="1" transform="translate(1044, 290)" pointer-events="all">' +
          '<rect x="-24" y="-18" width="162" height="40" rx="6" fill="rgba(255,255,255,0.001)"/>' +
          (state.selectedMapFeature?.kind === "terrace" ? '<circle cy="2" r="24" fill="rgba(254,240,138,0.28)" stroke="#fef08a" stroke-width="2.4"/>' : "") +
          '<path d="M -18,2 L 18,2 L 14,9 L -14,9 Z" fill="#8b633c" stroke="#18222f" stroke-width="1"/>' +
          '<line x1="-15" y1="2" x2="-15" y2="-6" stroke="#cdae72" stroke-width="1.5"/>' +
          '<line x1="15" y1="2" x2="15" y2="-6" stroke="#cdae72" stroke-width="1.5"/>' +
          '<line x1="-16" y1="-6" x2="16" y2="-6" stroke="#e4ca93" stroke-width="1.6" stroke-linecap="round"/>' +
          '<text x="24" y="-2" text-anchor="start" font-size="12.5" font-weight="700" fill="#f9f8f6" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(16,32,56,0.85);stroke-width:3.5px;">' +
            escapeHtml(isJa ? "野尻湖テラス" : "Nojiriko Terrace") +
          "</text>" +
          '<text x="24" y="10" text-anchor="start" font-size="9" font-weight="600" letter-spacing="0.08em" fill="#fef08a" font-family="var(--font-sans)" style="paint-order:stroke;stroke:rgba(16,32,56,0.85);stroke-width:2.6px;">1,100 m</text>' +
        "</g>" +

        // 8b. Enlarged Nagano Summer Wildlife & Outdoor Explorers (shared module)
        GREEN_CRITTERS_SVG +

        // 9. Glowing Shiki Enclave Home Beacon
        '<g class="map-interactive" data-map-shiki="1" transform="translate(1158, 902)" pointer-events="all">' +
          '<circle class="shiki-pulse" cy="-12" r="22" fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="4.2"/>' +
          '<circle class="shiki-pulse-delay" cy="-12" r="22" fill="rgba(254,240,138,0.28)" stroke="#fef08a" stroke-width="3.4"/>' +
          '<g transform="translate(0, -12)">' +
            '<rect x="-15" y="-6" width="30" height="20" rx="2" fill="#18222f" stroke="#f6f1e7" stroke-width="1.8"/>' +
            '<polygon points="-19,-5 0,-20 19,-5" fill="#fbbf24" stroke="#18222f" stroke-width="1.5"/>' +
            '<rect x="7" y="-17" width="4" height="8" fill="#fbbf24" stroke="#18222f" stroke-width="1"/>' +
            '<rect x="-9" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/>' +
            '<rect x="3" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/>' +
            '<rect x="-2.5" y="6" width="5" height="8" fill="#fbbf24"/>' +
          "</g>" +
          '<g transform="translate(0, 8)">' +
            '<rect class="shiki-pill-glow" x="-74" y="0" width="148" height="28" rx="4" fill="#18222f" stroke="#f59e0b" stroke-width="2.4"/>' +
            '<text x="0" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#fef08a" font-family="var(--font-sans)">&#9733; Shiki Enclave</text>' +
          "</g>" +
        "</g>";

      commitMapViewBox();

      trailSvgEl.querySelectorAll("[data-green-route]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (customTrailStageEl.dataset.justDragged) return;
          e.stopPropagation();
          const rt = GREEN_SEASON_DATA.routes.find((r) => r.id === el.getAttribute("data-green-route"));
          if (rt) {
            selectMapFeatureAndReveal({ kind: "green-route", item: rt });
          }
        });
      });

      trailSvgEl.querySelectorAll("[data-green-pin]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (customTrailStageEl.dataset.justDragged) return;
          e.stopPropagation();
          const pin = GREEN_SEASON_DATA.pins.find((p) => p.id === el.getAttribute("data-green-pin"));
          if (pin) {
            selectMapFeatureAndReveal({ kind: "green-pin", item: pin });
          }
        });
      });

      [
        ["[data-map-shiki]", "shiki"],
        ["[data-map-terrace]", "terrace"],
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
        ["[data-map-eagle]", "eagle"],
        ["[data-map-tanuki]", "tanuki"],
        ["[data-map-owl]", "owl"],
        ["[data-map-squirrel]", "squirrel"],
        ["[data-map-boar]", "boar"],
      ].forEach(([sel, kind]) => {
        trailSvgEl.querySelectorAll(sel).forEach((el) => {
          el.addEventListener("click", (e) => {
            if (customTrailStageEl.dataset.justDragged) return;
            e.stopPropagation();
            selectMapFeatureAndReveal({ kind });
          });
        });
      });

      trailSvgEl.onclick = () => {
        if (!state.mapFullscreen || customTrailStageEl.dataset.justDragged) return;
        if (state.selectedMapFeature) {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        }
      };

      document.getElementById("map-legend-bar").innerHTML =
        '<div class="map-legend-items">' +
        '<span class="legend-item"><span class="legend-swatch" style="background:#0284c7;"></span>' + escapeHtml(isJa ? "釣り" : "Fishing") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#f59e0b;"></span>' + escapeHtml(isJa ? "ハイキング" : "Hiking Trails") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#38bdf8;"></span>' + escapeHtml(isJa ? "サイクリング" : "Cycling Loops") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch" style="background:#c084fc;"></span>' + escapeHtml(isJa ? "観光リフト・体験" : "Scenic Lift & Activities") + "</span>" +
        '<span class="legend-item"><span class="legend-swatch shiki"></span>Shiki Enclave</span>' +
        "</div>";

      renderMapInspector();
    }

    function renderCustomTrailMap() {
      if (isGreenSeason()) {
        renderGreenAreaMap();
        return;
      }
      const t = tr();
      const isJa = state.lang === "ja";
      const filter = state.mapTrailFilter;

      // 1. Live Summit Connection Status Bar (Tangram #1 -> Madarao & Madarao #15 -> Tangram)
      const tLift1Def = TRAIL_MAP_DATA.lifts.find((l) => l.id === "t-lift-1");
      const mLift15Def = TRAIL_MAP_DATA.lifts.find((l) => l.id === "m-lift-15");
      const tLift1Live = tLift1Def ? resolveLiveLift(tLift1Def) : null;
      const mLift15Live = mLift15Def ? resolveLiveLift(mLift15Def) : null;

      const badgeStatusText = (live) =>
        live
          ? isJa
            ? live.statusLabelJa || live.statusLabel
            : live.statusLabel
          : "—";

      const link1Selected =
        state.selectedMapFeature?.kind === "lift" &&
        state.selectedMapFeature?.item?.id === "t-lift-1";
      const link2Selected =
        state.selectedMapFeature?.kind === "lift" &&
        state.selectedMapFeature?.item?.id === "m-lift-15";

      const linkBar = document.getElementById("link-status-bar");
      linkBar.innerHTML =
        '<div class="link-status-group">' +
        '<span style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--gold-deep);">' +
        escapeHtml(t.summitLinksTitle) +
        "</span>" +
        '<button type="button" class="link-badge ' +
        (tLift1Live?.status || "unknown") +
        (link1Selected ? " selected" : "") +
        '" data-inspect-lift="t-lift-1">' +
        '<span class="link-dot"></span>' +
        "<span>" +
        escapeHtml(t.linkToMadarao) +
        ": <strong>" +
        escapeHtml(badgeStatusText(tLift1Live)) +
        "</strong></span>" +
        "</button>" +
        '<button type="button" class="link-badge ' +
        (mLift15Live?.status || "unknown") +
        (link2Selected ? " selected" : "") +
        '" data-inspect-lift="m-lift-15">' +
        '<span class="link-dot"></span>' +
        "<span>" +
        escapeHtml(t.linkToTangram) +
        ": <strong>" +
        escapeHtml(badgeStatusText(mLift15Live)) +
        "</strong></span>" +
        "</button>" +
        "</div>" +
        '<span style="font-size:0.74rem;color:var(--ink-muted);">' +
        escapeHtml(t.tapMapHint) +
        "</span>";

      linkBar.querySelectorAll("[data-inspect-lift]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-inspect-lift");
          const lift = TRAIL_MAP_DATA.lifts.find((l) => l.id === id);
          if (lift) {
            const alreadySelected =
              state.mapFullscreen &&
              state.selectedMapFeature?.kind === "lift" &&
              state.selectedMapFeature?.item?.id === id;
            if (alreadySelected) {
              state.selectedMapFeature = null;
              renderCustomTrailMap();
            } else {
              selectMapFeatureAndReveal({ kind: "lift", item: lift });
            }
          }
        });
      });

      // 2. Precomputed evergreen forest layer (12 merged GPU-friendly paths)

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

          const fill =
            trDef.difficulty === "park"
              ? "rgba(37, 99, 235, 0.22)"
              : isOpen
              ? "rgba(22, 163, 74, 0.34)"
              : "rgba(31, 108, 72, 0.25)";
          const stroke =
            trDef.difficulty === "park"
              ? "#2563eb"
              : isOpen
              ? "#15803d"
              : "#245c42";
          const label = isJa ? trDef.nameJa : trDef.nameEn;

          const isSelected =
            state.selectedMapFeature?.kind === "trail" &&
            state.selectedMapFeature?.item?.id === trDef.id;

          zoneLabels.push(
            '<text x="' +
            trDef.labelX +
            '" y="' +
            trDef.labelY +
            '" text-anchor="middle" data-map-trail="' +
            trDef.id +
            '" class="map-trail-label tree ' +
            (visible ? "" : "dimmed") +
            (isSelected ? " selected" : "") +
            '">' +
            escapeHtml(label) +
            "</text>"
          );

          return (
            '<g class="map-interactive ' +
            (visible ? "" : "dimmed") +
            '" data-map-trail="' +
            trDef.id +
            '">' +
            '<path d="' +
            trDef.zonePath +
            '" fill="' +
            fill +
            '" stroke="' +
            stroke +
            '" stroke-width="1.8" stroke-dasharray="5 3"/>' +
            "</g>"
          );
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
          const label = isJa ? trDef.nameJa : trDef.nameEn;
          const isSelected =
            state.selectedMapFeature?.kind === "trail" &&
            state.selectedMapFeature?.item?.id === trDef.id;

          lineLabels.push(
            '<text x="' +
            trDef.labelX +
            '" y="' +
            trDef.labelY +
            '" text-anchor="middle" data-map-trail="' +
            trDef.id +
            '" class="map-trail-label ' +
            (visible ? "" : "dimmed") +
            (isSelected ? " selected" : "") +
            '">' +
            escapeHtml(label) +
            "</text>"
          );

          return (
            '<g class="map-interactive ' +
            (visible ? "" : "dimmed") +
            '" data-map-trail="' +
            trDef.id +
            '">' +
            (isSelected
              ? '<path d="' + trDef.path + '" fill="none" stroke="#e4ca93" stroke-width="11" stroke-linecap="round" opacity="0.85"/>'
              : "") +
            '<path d="' +
            trDef.path +
            '" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="6.5" stroke-linecap="round"/>' +
            '<path d="' +
            trDef.path +
            '" fill="none" stroke="' +
            col +
            '" stroke-width="3.4" stroke-linecap="round"' +
            (trDef.ungroomed ? ' stroke-dasharray="7 4"' : "") +
            "/>" +
            '<path d="' +
            trDef.path +
            '" fill="none" stroke="rgba(255,255,255,0.001)" stroke-width="24" stroke-linecap="round" pointer-events="stroke"/>' +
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
          const isSelected =
            state.selectedMapFeature?.kind === "lift" &&
            state.selectedMapFeature?.item?.id === l.id;
          const pillW = l.numberLabel.length > 1 ? 30 : 24;
          const pillBg = l.resort === "madarao" ? "#f5c518" : "#6c4aa3";
          const pillInk = l.resort === "madarao" ? "#141d28" : "#ffffff";

          return (
            '<g class="map-interactive map-lift-pill ' +
            (dimmed ? "dimmed" : "") +
            '" data-map-lift="' +
            l.id +
            '" pointer-events="all">' +
            (isSelected
              ? '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="#e4ca93" stroke-width="11" stroke-linecap="round" opacity="0.9"/>'
              : "") +
            '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="rgba(16,24,36,0.88)" stroke-width="5.4" stroke-linecap="round"/>' +
            '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="' + col + '" stroke-width="2.8" stroke-linecap="round"' +
            (status === "closed" ? ' stroke-dasharray="6 4"' : "") +
            "/>" +
            '<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="rgba(255,255,255,0.001)" stroke-width="28" stroke-linecap="round" pointer-events="stroke"/>' +
            '<circle cx="' + l.x1 + '" cy="' + l.y1 + '" r="4.2" fill="#ffffff" stroke="' + col + '" stroke-width="2.2"/>' +
            '<circle cx="' + l.x2 + '" cy="' + l.y2 + '" r="4.2" fill="#ffffff" stroke="' + col + '" stroke-width="2.2"/>' +
            '<g transform="translate(' + l.labelX + "," + l.labelY + ')">' +
            '<rect x="' + (-pillW / 2 - 4) + '" y="-11" width="' + (pillW + 14) + '" height="22" rx="4" fill="' + pillBg + '" stroke="' + (isSelected ? "#ffffff" : l.isLink ? "#ffffff" : "#18222f") + '" stroke-width="' + (isSelected ? "2.6" : l.isLink ? "2" : "1.4") + '"/>' +
            '<circle cx="' + (-pillW / 2 + 2) + '" cy="0" r="3.6" fill="' + col + '" stroke="#ffffff" stroke-width="1"/>' +
            '<text x="4" y="4" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + pillInk + '" font-family="var(--font-sans)">' +
            escapeHtml(l.numberLabel) +
            "</text>" +
            "</g>" +
            "</g>"
          );
        })
        .join("");

      trailSvgEl.innerHTML =
        "<defs>" +
          '<linearGradient id="alpineSky" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#112746"/>' +
            '<stop offset="48%" stop-color="#27568b"/>' +
            '<stop offset="86%" stop-color="#76a8d3"/>' +
            '<stop offset="100%" stop-color="#cde2f4"/>' +
          "</linearGradient>" +
          '<linearGradient id="snowSlope" x1="0.1" y1="0" x2="0.85" y2="1">' +
            '<stop offset="0%" stop-color="#ffffff"/>' +
            '<stop offset="55%" stop-color="#eef5fc"/>' +
            '<stop offset="100%" stop-color="#dce9f6"/>' +
          "</linearGradient>" +
          '<linearGradient id="snowShadow" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#bfd7ee"/>' +
            '<stop offset="100%" stop-color="#9cbce0"/>' +
          "</linearGradient>" +
          '<linearGradient id="lakeNojiri" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#1c4e82"/>' +
            '<stop offset="100%" stop-color="#3a7ab5"/>' +
          "</linearGradient>" +
          '<linearGradient id="valleySnow" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#d7e6f4"/>' +
            '<stop offset="100%" stop-color="#bacfe3"/>' +
          "</linearGradient>" +
          '<linearGradient id="forestCanopy" x1="0" y1="0" x2="0.5" y2="1">' +
            '<stop offset="0%" stop-color="#356e56" stop-opacity="0.34"/>' +
            '<stop offset="55%" stop-color="#22523e" stop-opacity="0.46"/>' +
            '<stop offset="100%" stop-color="#173b2c" stop-opacity="0.54"/>' +
          "</linearGradient>" +
          '<clipPath id="mountainClip">' +
            '<path d="M 0,534 C 120,449 275,359 435,276 C 535,222 615,168 670,152 C 728,166 818,224 935,272 C 986,286 1032,280 1082,300 C 1220,352 1395,422 1600,539 L 1600,860 L 0,860 Z"/>' +
          "</clipPath>" +
        "</defs>" +

        // 1. Sky & Distant Northern Alps Horizon
        '<rect x="0" y="0" width="1600" height="620" fill="url(#alpineSky)"/>' +
        '<path d="M 0,255 L 110,198 L 220,235 L 350,176 L 470,218 L 590,172 L 730,215 L 880,168 L 1040,212 L 1190,162 L 1360,206 L 1490,174 L 1600,205 L 1600,620 L 0,620 Z" fill="#6b93bc" opacity="0.55"/>' +
        '<path d="M 0,290 L 140,232 L 290,262 L 420,208 L 555,250 L 790,206 L 960,248 L 1140,202 L 1320,246 L 1480,214 L 1600,240 L 1600,620 L 0,620 Z" fill="#92b6d9" opacity="0.65"/>' +
        '<path d="M 110,198 L 155,212 L 115,222 Z M 350,176 L 405,198 L 358,205 Z M 880,168 L 945,192 L 892,198 Z M 1190,162 L 1265,186 L 1205,195 Z" fill="#edf6fe" opacity="0.75"/>' +

        // Upper Sky Side Headers: MADARAO KOGEN (left) vs TANGRAM (right)
        '<g transform="translate(300, 96)">' +
          '<text y="0" text-anchor="middle" font-size="22" font-weight="600" letter-spacing="0.16em" fill="#f9f8f6" font-family="var(--font-display)" opacity="0.96">' +
            escapeHtml(isJa ? "斑尾高原スキー場" : "MADARAO KOGEN") +
          "</text>" +
          '<line x1="-84" y1="9" x2="84" y2="9" stroke="#cdae72" stroke-width="1" opacity="0.65"/>' +
          '<text y="24" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="0.14em" fill="#e4ca93" font-family="var(--font-sans)">' +
            escapeHtml(isJa ? "9リフト・32コース" : "9 LIFTS · 32 COURSES") +
          "</text>" +
        "</g>" +

        '<g transform="translate(1060, 96)">' +
          '<text y="0" text-anchor="middle" font-size="22" font-weight="600" letter-spacing="0.16em" fill="#f9f8f6" font-family="var(--font-display)" opacity="0.96">' +
            escapeHtml(isJa ? "タングラム" : "TANGRAM") +
          "</text>" +
          '<line x1="-68" y1="9" x2="68" y2="9" stroke="#cdae72" stroke-width="1" opacity="0.65"/>' +
          '<text y="24" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="0.14em" fill="#e4ca93" font-family="var(--font-sans)">' +
            escapeHtml(isJa ? "5リフト・20コース・Shiki Enclave" : "5 LIFTS · 20 COURSES · SHIKI ENCLAVE") +
          "</text>" +
        "</g>" +

        // Graceful little flock of alpine birds gliding across the winter sky
        '<g transform="translate(466, 126)" fill="none" stroke="rgba(246,241,231,0.82)" stroke-width="1.5" stroke-linecap="round">' +
          '<path d="M -28,8 Q -23,3 -18,7 Q -13,3 -8,8"/>' +
          '<path d="M -6,0 Q -2,-5 3,-1 Q 7,-5 12,0"/>' +
          '<path d="M 16,6 Q 20,2 24,5 Q 28,2 32,6"/>' +
          '<path d="M -12,-10 Q -8,-14 -4,-11 Q 0,-14 4,-10" opacity="0.72"/>' +
          '<path d="M 28,-5 Q 31,-8 34,-6 Q 37,-8 40,-5" opacity="0.65"/>' +
        "</g>" +

        // Easter Egg 5: Little Jet Plane cruising across the high winter sky with delicate contrail (enlarged)
        '<g class="map-interactive" data-map-plane="1" transform="translate(1372, 86) scale(1.35)" pointer-events="all">' +
          '<circle r="26" fill="rgba(255,255,255,0.001)"/>' +
          // Soft fading contrails behind the plane
          '<path d="M -86,25 Q -46,13 -12,3" fill="none" stroke="rgba(235,246,255,0.45)" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M -78,28 Q -42,17 -10,6" fill="none" stroke="rgba(235,246,255,0.28)" stroke-width="1.3" stroke-linecap="round"/>' +
          // Crisp miniature airplane silhouette angled slightly upward-right
          '<g transform="rotate(-16)">' +
            '<path d="M -11,0 L 12,0 C 15,0 16,-1.6 12,-2.2 L -10,-2.2 Z" fill="#f9f8f6"/>' +
            '<path d="M -2,-1.5 L -6,-9 L -2.5,-9 L 3.5,-1.5 Z" fill="#dcebf8"/>' +
            '<path d="M -1,-0.5 L -5,7.5 L -1.5,7.5 L 4,-0.5 Z" fill="#f9f8f6"/>' +
            '<path d="M -10,-1.5 L -13,-6.5 L -10.5,-6.5 L -7.5,-1.5 Z" fill="#cdae72"/>' +
          "</g>" +
        "</g>" +

        // Easter Egg 2: Alpine Hiker climbing the left-hand background mountain peak (enlarged)
        '<g class="map-interactive" data-map-hiker="1" transform="translate(316, 192) scale(1.55)" pointer-events="all">' +
          '<circle r="24" fill="rgba(255,255,255,0.001)"/>' +
          // Subtle bootpack tracks ascending the left background ridge toward peak (350, 176)
          '<path d="M -30,15 Q -14,7 -3,2" fill="none" stroke="rgba(237,246,254,0.65)" stroke-width="1.3" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>' +
          // Tiny hiker with gold backpack & trekking poles
          '<rect x="-5.5" y="-7.5" width="4.4" height="7" rx="1.2" fill="#cdae72" transform="rotate(-12)"/>' +
          '<path d="M 0,4 L 2,-4.5 L 5.5,-3.5 L 3.5,3" fill="none" stroke="#e05344" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="3.8" cy="-8.5" r="2.3" fill="#f9f8f6"/>' +
          '<line x1="5.5" y1="-3.5" x2="10.5" y2="3.5" stroke="#dcebf8" stroke-width="1"/>' +
          '<line x1="1" y1="-2.5" x2="-3.5" y2="5" stroke="#dcebf8" stroke-width="1"/>' +
        "</g>" +

        // 2. Lake Nojiri in upper-right valley + cute wooden fishing boat & fisherman
        '<path d="M 1110,272 C 1220,244 1390,232 1600,258 L 1600,445 C 1475,405 1315,356 1110,272 Z" fill="url(#lakeNojiri)"/>' +
        '<path d="M 1215,274 C 1310,266 1415,268 1535,286" fill="none" stroke="rgba(225,242,255,0.42)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="1456" y="294" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="0.12em" fill="rgba(232,244,255,0.88)" font-family="var(--font-sans)">' +
          escapeHtml(isJa ? "野尻湖" : "LAKE NOJIRI") +
        "</text>" +
        '<g class="map-interactive" data-map-boat="1" transform="translate(1332, 314) scale(1.38)" pointer-events="all">' +
          '<circle r="26" fill="rgba(255,255,255,0.001)"/>' +
          // Gentle water ripples under the boat
          '<ellipse cx="0" cy="8.5" rx="22" ry="3.2" fill="none" stroke="rgba(220,242,255,0.52)" stroke-width="1.2"/>' +
          '<path d="M -14,12.5 Q 0,14.5 14,12.5" fill="none" stroke="rgba(220,242,255,0.35)" stroke-width="1" stroke-linecap="round"/>' +
          // Fisherman seated in boat (warm red/gold winter jacket + beanie)
          '<path d="M -5,1 C -5,-5 -2,-8 1,-8 C 4,-8 6,-5 6,1 Z" fill="#c8332b"/>' +
          '<circle cx="0.5" cy="-11" r="3.4" fill="#f3d6b8"/>' +
          '<path d="M -3.2,-11.5 C -2.8,-15.5 3.8,-15.5 4.2,-11.5 Z" fill="#cdae72"/>' +
          '<circle cx="0.5" cy="-15.5" r="1.2" fill="#f9f8f6"/>' +
          // Fishing rod & delicate line dipping into Lake Nojiri
          '<path d="M 4,-4 Q 16,-16 28,-11" fill="none" stroke="#e4ca93" stroke-width="1.4" stroke-linecap="round"/>' +
          '<path d="M 28,-11 Q 29.5,-2 28.5,8.5" fill="none" stroke="rgba(235,246,255,0.85)" stroke-width="0.9" stroke-dasharray="2 1"/>' +
          '<ellipse cx="28.5" cy="9" rx="4.2" ry="1.3" fill="none" stroke="rgba(235,246,255,0.75)" stroke-width="1"/>' +
          // Wooden rowboat hull
          '<path d="M -18,0 L 18,0 L 13,7.5 L -13,7.5 Z" fill="#9a6b3e" stroke="#f6f1e7" stroke-width="0.9" stroke-linejoin="round"/>' +
          '<line x1="-16" y1="2.2" x2="16" y2="2.2" stroke="#d4aa72" stroke-width="1.1"/>' +
        "</g>" +
        // Cute leaping fish arcing out of Lake Nojiri near the fisherman (enlarged)
        '<g class="map-interactive" data-map-boat="1" transform="translate(1412, 330) scale(1.45)" pointer-events="all">' +
          '<circle r="18" fill="rgba(255,255,255,0.001)"/>' +
          '<ellipse cx="0" cy="8" rx="9" ry="2.2" fill="none" stroke="rgba(225,244,255,0.75)" stroke-width="1.1"/>' +
          '<path d="M -4,6 L -6,2 M 3,6 L 6,2 M 0,5 L 0,1" stroke="rgba(235,248,255,0.85)" stroke-width="1" stroke-linecap="round"/>' +
          '<g transform="translate(0, -3) rotate(-26)">' +
            '<path d="M -7,0 Q 0,-4.8 7.5,-0.5 Q 0,3.8 -7,0 Z" fill="#dbeafe" stroke="#1e3a5f" stroke-width="0.8"/>' +
            '<polygon points="-6.5,0 -10.5,-3.2 -10.5,3.2" fill="#93c5fd" stroke="#1e3a5f" stroke-width="0.7"/>' +
            '<circle cx="4.2" cy="-0.8" r="0.8" fill="#18222f"/>' +
          "</g>" +
        "</g>" +
        // Winter Ducks paddling in the quiet far cove of Lake Nojiri
        '<g class="map-interactive" data-map-ducks="1" transform="translate(1538, 316) scale(1.55)" pointer-events="all">' +
          '<circle r="22" fill="rgba(255,255,255,0.001)"/>' +
          '<ellipse cx="-4" cy="4" rx="7" ry="1.8" fill="none" stroke="rgba(225,250,255,0.62)" stroke-width="0.9"/>' +
          '<ellipse cx="-4" cy="1.5" rx="5.5" ry="3.2" fill="#f8fafc" stroke="#18222f" stroke-width="0.7"/>' +
          '<circle cx="1.5" cy="-1.8" r="2.4" fill="#15803d" stroke="#18222f" stroke-width="0.7"/>' +
          '<polygon points="3.5,-2 6.5,-1.2 3.5,-0.4" fill="#f59e0b"/>' +
          '<ellipse cx="10" cy="6" rx="4.2" ry="2.4" fill="#fde68a" stroke="#18222f" stroke-width="0.6"/>' +
          '<circle cx="14" cy="3.6" r="1.8" fill="#fde68a" stroke="#18222f" stroke-width="0.6"/>' +
          '<polygon points="15.5,3.4 17.5,4 15.5,4.6" fill="#f59e0b"/>' +
        "</g>" +

        // 3. Main Painted Mt. Madarao + Tangram Mountain Massif
        '<path d="M 0,530 C 120,445 275,355 435,272 C 535,218 615,164 670,148 C 728,162 818,220 935,268 C 986,282 1032,276 1082,296 C 1220,348 1395,418 1600,535 L 1600,960 L 0,960 Z" fill="url(#snowSlope)"/>' +

        // Sculpted 3D alpine ridge shadow facets (classic Niehues-style light-and-shadow relief)
        '<path d="M 670,148 C 636,240 598,352 558,475 C 516,608 480,722 444,826 L 615,838 C 668,728 712,604 744,480 C 756,368 730,232 670,148 Z" fill="url(#snowShadow)" opacity="0.34"/>' +
        '<path d="M 0,530 C 135,442 292,354 452,268 C 350,368 232,486 140,624 C 82,714 38,790 0,842 Z" fill="url(#snowShadow)" opacity="0.44"/>' +
        '<path d="M 670,148 C 744,218 820,308 898,424 C 966,522 1020,602 1068,690 L 944,724 C 864,638 796,544 744,442 C 720,340 698,238 670,148 Z" fill="url(#snowShadow)" opacity="0.22"/>' +
        '<path d="M 1054,288 C 1185,342 1355,416 1515,522 L 1600,618 L 1600,775 L 1418,684 C 1324,570 1205,452 1054,288 Z" fill="url(#snowShadow)" opacity="0.28"/>' +

        // Lower foreground valley & road shelf
        '<path d="M 0,836 C 260,858 550,868 850,842 C 1110,816 1350,782 1600,758 L 1600,960 L 0,960 Z" fill="url(#valleySnow)"/>' +

        // 4. Lush Evenly Distributed Evergreen Pine Forests (strictly clipped to the mountain silhouette)
        '<g clip-path="url(#mountainClip)">' +
          PRECOMPUTED_DASHBOARD_FOREST.winter +
        "</g>" +

        // 5. Shaded Tree-Run & Powder Area Bowls
        "<g>" + zoneElements + "</g>" +

        // 6. Classic Color-Coded Ski Runs (Green / Red / Black)
        "<g>" + lineElements + "</g>" +

        // 7. Madarao Kogen <-> Tangram Resort Border (classic magenta dashed line)
        '<path d="M 692,164 C 718,266 742,366 756,456 C 756,520 744,616 766,722 C 776,772 786,818 796,858" fill="none" stroke="#c84b89" stroke-width="3.2" stroke-dasharray="7 6" stroke-linecap="round"/>' +

        // 8. Summit Connection Markers (Connection 1 & 2 — interactive & highlight with Lift #1 / Lift #15)
        '<g class="map-interactive" data-map-lift="t-lift-1" transform="translate(758, 448)" pointer-events="all">' +
          (link1Selected ? '<circle class="shiki-pulse" r="13" fill="#e4ca93" opacity="0.85"/>' : "") +
          (link1Selected ? '<rect x="-60" y="-33" width="120" height="25" rx="5" fill="none" stroke="#e4ca93" stroke-width="3" opacity="0.95"/>' : "") +
          '<circle r="9" fill="' + (link1Selected ? "#e4ca93" : "#c84b89") + '" stroke="' + (link1Selected ? "#18222f" : "#ffffff") + '" stroke-width="2.2"/>' +
          '<text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="' + (link1Selected ? "#18222f" : "#ffffff") + '" font-family="var(--font-sans)">1</text>' +
          '<rect x="-56" y="-29" width="112" height="17" rx="3" fill="' + (link1Selected ? "#cdae72" : "rgba(24,34,47,0.88)") + '" stroke="' + (link1Selected ? "#ffffff" : "#c84b89") + '" stroke-width="' + (link1Selected ? "1.8" : "1") + '"/>' +
          '<text y="-17" text-anchor="middle" font-size="9.5" font-weight="' + (link1Selected ? "800" : "700") + '" fill="' + (link1Selected ? "#141d28" : "#ffffff") + '" font-family="var(--font-sans)">' +
            escapeHtml(isJa ? "連絡口① 斑尾へ" : "Link 1 · To Madarao") +
          "</text>" +
        "</g>" +
        '<g class="map-interactive" data-map-lift="m-lift-15" transform="translate(736, 496)" pointer-events="all">' +
          (link2Selected ? '<circle class="shiki-pulse" r="13" fill="#e4ca93" opacity="0.85"/>' : "") +
          (link2Selected ? '<rect x="-66" y="9" width="132" height="25" rx="5" fill="none" stroke="#e4ca93" stroke-width="3" opacity="0.95"/>' : "") +
          '<circle r="9" fill="' + (link2Selected ? "#e4ca93" : "#c84b89") + '" stroke="' + (link2Selected ? "#18222f" : "#ffffff") + '" stroke-width="2.2"/>' +
          '<text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="' + (link2Selected ? "#18222f" : "#ffffff") + '" font-family="var(--font-sans)">2</text>' +
          '<rect x="-62" y="13" width="124" height="17" rx="3" fill="' + (link2Selected ? "#cdae72" : "rgba(24,34,47,0.88)") + '" stroke="' + (link2Selected ? "#ffffff" : "#c84b89") + '" stroke-width="' + (link2Selected ? "1.8" : "1") + '"/>' +
          '<text y="25" text-anchor="middle" font-size="9.5" font-weight="' + (link2Selected ? "800" : "700") + '" fill="' + (link2Selected ? "#141d28" : "#ffffff") + '" font-family="var(--font-sans)">' +
            escapeHtml(isJa ? "連絡口② タングラムへ" : "Link 2 · To Tangram") +
          "</text>" +
        "</g>" +

        // 9. All 14 Live Ski Lifts (color-coded by live operational status)
        "<g>" + liftElements + "</g>" +

        // 9b. Crisp Top Text Layer (renders course & tree-run labels cleanly above lines & trees)
        "<g>" + zoneLabels.join("") + lineLabels.join("") + "</g>" +

        // 10. Base Roads (Route 504 + Hotel Tangram access road below Hotel Tangram; Shiki 4 sits across/under Route 504)
        '<g>' +
          '<path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M 920,906 C 1042,876 1138,858 1212,844 C 1312,824 1445,806 1600,794" fill="none" stroke="#e2e8f0" stroke-width="6.5" stroke-linecap="round"/>' +
          '<path d="M 1252,774 C 1244,802 1230,826 1212,844" fill="none" stroke="#64748b" stroke-width="7.5" stroke-linecap="round"/>' +
          '<path d="M 1252,774 C 1244,802 1230,826 1212,844" fill="none" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/>' +
          '<g transform="translate(1352, 820)">' +
            '<rect x="-18" y="-10" width="36" height="20" rx="5" fill="#2563a6" stroke="#ffffff" stroke-width="1.5"/>' +
            '<text y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff" font-family="var(--font-sans)">504</text>' +
          "</g>" +
        "</g>" +

        // 11. Aesthetic Illustrated Landmarks (classic ski-map architecture & cartographic typography — no boxy banners)

        // Summit Peak Cartographic Marker: Mt. Madarao 1,382 m
        '<g transform="translate(670, 146)">' +
          '<polygon points="0,-12 -7,2 7,2" fill="#cdae72" stroke="#18222f" stroke-width="1.5"/>' +
          '<text y="-32" text-anchor="middle" font-size="18" font-weight="700" letter-spacing="0.06em" fill="#f9f8f6" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(16,32,56,0.8);stroke-width:4px;">' +
            escapeHtml(isJa ? "斑尾山" : "MT. MADARAO") +
          "</text>" +
          '<text y="-17" text-anchor="middle" font-size="11.5" font-weight="600" letter-spacing="0.14em" fill="#e4ca93" font-family="var(--font-sans)">1,382 m</text>' +
        "</g>" +

        // Illustrated Wooden Lookout Deck: Nojiriko Terrace overlooking Lake Nojiri (clickable)
        '<g class="map-interactive" data-map-terrace="1" transform="translate(1044, 290)" pointer-events="all">' +
          '<rect x="-24" y="-18" width="166" height="40" rx="6" fill="rgba(255,255,255,0.001)"/>' +
          (state.selectedMapFeature?.kind === "terrace" ? '<circle cy="2" r="24" fill="rgba(254,240,138,0.28)" stroke="#fef08a" stroke-width="2.4"/>' : "") +
          '<path d="M -18,2 L 18,2 L 14,9 L -14,9 Z" fill="#8b633c" stroke="#18222f" stroke-width="1"/>' +
          '<line x1="-15" y1="2" x2="-15" y2="-6" stroke="#cdae72" stroke-width="1.5"/>' +
          '<line x1="15" y1="2" x2="15" y2="-6" stroke="#cdae72" stroke-width="1.5"/>' +
          '<line x1="-16" y1="-6" x2="16" y2="-6" stroke="#e4ca93" stroke-width="1.6" stroke-linecap="round"/>' +
          '<line x1="-8" y1="9" x2="-8" y2="15" stroke="#5e4024" stroke-width="2"/>' +
          '<line x1="8" y1="9" x2="8" y2="15" stroke="#5e4024" stroke-width="2"/>' +
          '<text x="26" y="-2" text-anchor="start" font-size="12.5" font-weight="700" fill="#f9f8f6" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(16,32,56,0.85);stroke-width:3.5px;">' +
            escapeHtml(isJa ? "野尻湖テラス" : "Nojiriko Terrace") +
          "</text>" +
          '<text x="26" y="10" text-anchor="start" font-size="9" font-weight="600" letter-spacing="0.08em" fill="#e4ca93" font-family="var(--font-sans)" style="paint-order:stroke;stroke:rgba(16,32,56,0.85);stroke-width:2.6px;">' +
            escapeHtml(isJa ? "展望デッキ 1,100 m" : "OUTLOOK · 1,100 m") +
          "</text>" +
        "</g>" +

        // Illustrated Base Lodge: Madarao Kogen Hotel (bottom-left)
        '<g transform="translate(132, 858)">' +
          '<rect x="-30" y="-12" width="60" height="22" rx="1.5" fill="#f2ece1" stroke="#364659" stroke-width="1.2"/>' +
          '<polygon points="-35,-11 0,-26 35,-11" fill="#7c352f" stroke="#2c1d1b" stroke-width="1.2"/>' +
          '<path d="M -33,-11 L 0,-24.5 L 33,-11" fill="none" stroke="#f7fafd" stroke-width="2.2" stroke-linecap="round"/>' +
          '<rect x="-22" y="-6" width="6" height="6" fill="#e6b655"/><rect x="-11" y="-6" width="6" height="6" fill="#e6b655"/>' +
          '<rect x="5" y="-6" width="6" height="6" fill="#e6b655"/><rect x="16" y="-6" width="6" height="6" fill="#e6b655"/>' +
          '<rect x="-3" y="1" width="6" height="9" fill="#5e3a28"/>' +
          '<text y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#18222f" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.92);stroke-width:3.5px;">' +
            escapeHtml(isJa ? "斑尾高原ホテル" : "Madarao Kogen Hotel") +
          "</text>" +
        "</g>" +

        // Refined Cartographic Zone Watermarks (Madarao Kogen left, Tangram right)
        '<g transform="translate(598, 886)">' +
          '<line x1="-88" y1="-14" x2="88" y2="-14" stroke="#b89763" stroke-width="1" opacity="0.8"/>' +
          '<text y="2" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="0.14em" fill="#18222f" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.88);stroke-width:3.6px;">' +
            escapeHtml(isJa ? "斑尾高原スキー場" : "MADARAO KOGEN") +
          "</text>" +
          '<line x1="-54" y1="10" x2="54" y2="10" stroke="#b89763" stroke-width="1" opacity="0.8"/>' +
        "</g>" +

        '<g transform="translate(884, 874)">' +
          '<line x1="-70" y1="-13" x2="70" y2="-13" stroke="#6c4aa3" stroke-width="1" opacity="0.75"/>' +
          '<text y="2" text-anchor="middle" font-size="15.5" font-weight="700" letter-spacing="0.12em" fill="#2d1f47" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.88);stroke-width:3.6px;">' +
            escapeHtml(isJa ? "タングラム斑尾" : "TANGRAM SKI CIRCUS") +
          "</text>" +
          '<line x1="-44" y1="10" x2="44" y2="10" stroke="#6c4aa3" stroke-width="1" opacity="0.75"/>' +
        "</g>" +

        // Illustrated Alpine Resort Hotel: Hotel Tangram
        '<g transform="translate(1254, 754)">' +
          '<rect x="-32" y="-14" width="64" height="24" rx="1.5" fill="#f5efe6" stroke="#364659" stroke-width="1.2"/>' +
          '<polygon points="-37,-13 0,-28 37,-13" fill="#465870" stroke="#18222f" stroke-width="1.2"/>' +
          '<path d="M -35,-13 L 0,-26.5 L 35,-13" fill="none" stroke="#f7fafd" stroke-width="2.4" stroke-linecap="round"/>' +
          '<rect x="-24" y="-8" width="6" height="5" fill="#e6b655"/><rect x="-13" y="-8" width="6" height="5" fill="#e6b655"/>' +
          '<rect x="-2" y="-8" width="6" height="5" fill="#e6b655"/><rect x="9" y="-8" width="6" height="5" fill="#e6b655"/><rect x="19" y="-8" width="5" height="5" fill="#e6b655"/>' +
          '<rect x="-24" y="0" width="6" height="5" fill="#e6b655"/><rect x="18" y="0" width="6" height="5" fill="#e6b655"/>' +
          '<rect x="-4" y="1" width="8" height="9" fill="#6b442c"/>' +
          '<text y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#18222f" font-family="var(--font-display)" style="paint-order:stroke;stroke:rgba(255,255,255,0.92);stroke-width:3.6px;">' +
            escapeHtml(isJa ? "ホテルタングラム" : "Hotel Tangram") +
          "</text>" +
        "</g>" +

        // Illustrated Lodge: Tokyu Harvest Club
        '<g transform="translate(1414, 738)">' +
          '<rect x="-18" y="-8" width="36" height="15" rx="1.5" fill="#ede6da" stroke="#364659" stroke-width="1"/>' +
          '<polygon points="-22,-7 0,-18 22,-7" fill="#5b6d82" stroke="#18222f" stroke-width="1"/>' +
          '<path d="M -20,-7 L 0,-16.8 L 20,-7" fill="none" stroke="#f7fafd" stroke-width="1.8" stroke-linecap="round"/>' +
          '<rect x="-11" y="-3" width="5" height="4" fill="#e6b655"/><rect x="6" y="-3" width="5" height="4" fill="#e6b655"/>' +
          '<text y="19" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e2d3f" font-family="var(--font-sans)" style="paint-order:stroke;stroke:rgba(255,255,255,0.9);stroke-width:3px;">' +
            escapeHtml(isJa ? "東急ハーヴェスト斑尾" : "Tokyu Harvest Club") +
          "</text>" +
        "</g>" +

        // 11b. Enlarged Nagano Winter Wildlife & Riders (shared module)
        WINTER_CRITTERS_SVG +

        // 12. SIGNATURE LANDMARK: Shiki 4 · Maison de Kuma (across/under Route 504)
        '<g class="map-interactive" data-map-shiki="1" transform="translate(1158, 902)" pointer-events="all">' +
          '<circle class="shiki-pulse" cy="-12" r="22" fill="rgba(245,158,11,0.34)" stroke="#f59e0b" stroke-width="4.2"/>' +
          '<circle class="shiki-pulse-delay" cy="-12" r="22" fill="rgba(254,240,138,0.28)" stroke="#fef08a" stroke-width="3.4"/>' +
          // Miniature Kuma Navy & Hinoki Gold chalet icon clearly on the lower (across-street) side of Route 504
          '<g transform="translate(0, -12)">' +
            '<rect x="-15" y="-6" width="30" height="20" rx="2" fill="#18222f" stroke="#f6f1e7" stroke-width="1.8"/>' +
            '<polygon points="-19,-5 0,-20 19,-5" fill="#fbbf24" stroke="#18222f" stroke-width="1.5"/>' +
            '<rect x="7" y="-17" width="4" height="8" fill="#fbbf24" stroke="#18222f" stroke-width="1"/>' +
            '<rect x="-9" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/>' +
            '<rect x="3" y="-1" width="6" height="6" rx="0.5" fill="#fef08a"/>' +
            '<rect x="-2.5" y="6" width="5" height="8" fill="#fbbf24"/>' +
          "</g>" +
          '<g transform="translate(0, 8)">' +
            '<rect class="shiki-pill-glow" x="-74" y="0" width="148" height="28" rx="4" fill="#18222f" stroke="#f59e0b" stroke-width="2.4"/>' +
            '<text x="0" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#fef08a" font-family="var(--font-sans)">' +
              "&#9733; " +
              escapeHtml(isJa ? "Shiki Enclave" : "Shiki Enclave") +
            "</text>" +
          "</g>" +
        "</g>";

      commitMapViewBox();

      // Bind interactive click handlers on lifts, trails, boat, and Shiki 4 pin
      trailSvgEl.querySelectorAll("[data-map-lift]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (customTrailStageEl.dataset.justDragged) return;
          e.stopPropagation();
          const lift = TRAIL_MAP_DATA.lifts.find(
            (l) => l.id === el.getAttribute("data-map-lift")
          );
          if (lift) {
            selectMapFeatureAndReveal({ kind: "lift", item: lift });
          }
        });
      });

      trailSvgEl.querySelectorAll("[data-map-trail]").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (customTrailStageEl.dataset.justDragged) return;
          e.stopPropagation();
          const trail = TRAIL_MAP_DATA.trails.find(
            (tItem) => tItem.id === el.getAttribute("data-map-trail")
          );
          if (trail) {
            selectMapFeatureAndReveal({ kind: "trail", item: trail });
          }
        });
      });

      const shikiEl = trailSvgEl.querySelector("[data-map-shiki]");
      if (shikiEl) {
        shikiEl.addEventListener("click", (e) => {
          if (customTrailStageEl.dataset.justDragged) return;
          e.stopPropagation();
          selectMapFeatureAndReveal({ kind: "shiki" });
        });
      }

      trailSvgEl.querySelectorAll("[data-map-boat]").forEach((boatEl) => {
        boatEl.addEventListener("click", (e) => {
          if (customTrailStageEl.dataset.justDragged) return;
          e.stopPropagation();
          selectMapFeatureAndReveal({ kind: "boat" });
        });
      });

      [
        ["[data-map-terrace]", "terrace"],
        ["[data-map-hiker]", "hiker"],
        ["[data-map-skier]", "skier"],
        ["[data-map-snowboarder]", "snowboarder"],
        ["[data-map-snowshoer]", "snowshoer"],
        ["[data-map-kuma]", "kuma"],
        ["[data-map-plane]", "plane"],
        ["[data-map-eagle]", "eagle"],
        ["[data-map-ducks]", "ducks"],
        ["[data-map-kamoshika]", "kamoshika"],
        ["[data-map-fox]", "fox"],
        ["[data-map-hare]", "hare"],
        ["[data-map-monkey]", "monkey"],
        ["[data-map-tanuki]", "tanuki"],
        ["[data-map-owl]", "owl"],
        ["[data-map-squirrel]", "squirrel"],
      ].forEach(([sel, kind]) => {
        trailSvgEl.querySelectorAll(sel).forEach((el) => {
          el.addEventListener("click", (e) => {
            if (customTrailStageEl.dataset.justDragged) return;
            e.stopPropagation();
            selectMapFeatureAndReveal({ kind });
          });
        });
      });

      trailSvgEl.onclick = () => {
        if (!state.mapFullscreen || customTrailStageEl.dataset.justDragged) return;
        if (state.selectedMapFeature) {
          state.selectedMapFeature = null;
          renderCustomTrailMap();
        }
      };

      // 3. Classic Trail Map Legend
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

      renderMapInspector();
    }

    function renderWeatherMap() {
      const t = tr();
      const summary =
        state.data?.summaries?.find((s) => s.resort.id === state.selectedResortId) ||
        getActiveResort();
      if (!summary) return;
      const isTrails = state.mapMode === "trails";
      const useCustomMap = isTrails && isHomeMountainSelected();

      document.getElementById("map-title").textContent = !isTrails
        ? t.mapTitle
        : useCustomMap
        ? t.trailMapTitle
        : t.dayTripMapTitle;
      document.getElementById("map-resort-pill").textContent = useCustomMap
        ? (state.lang === "ja" ? "斑尾高原 + タングラム" : "Madarao + Tangram")
        : resortPrimaryName(summary.resort) + " · " + prefLabel(summary.resort.prefecture);

      mapLayersEl.style.display = isTrails ? "none" : "inline-flex";
      customMapControlsEl.style.display = useCustomMap ? "inline-flex" : "none";
      trailControlsEl.style.display = isTrails && !useCustomMap ? "inline-flex" : "none";
      customTrailWrapEl.style.display = useCustomMap ? "block" : "none";
      mapWrapEl.style.display = useCustomMap ? "none" : "block";
      weatherIframeEl.classList.toggle("hidden", isTrails);
      trailIframeEl.classList.toggle("hidden", !isTrails || useCustomMap);
      mapWrapEl.classList.toggle("trail-mode", isTrails);

      if (useCustomMap) {
        renderCustomTrailMap();
        return;
      }

      if (state.activeTab !== "map") return;
      if (isTrails) {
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

    function kumaAvatarSvg() {
      return (
        '<svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">' +
          '<circle cx="7.5" cy="8.5" r="3.4" fill="#cdae72"/>' +
          '<circle cx="20.5" cy="8.5" r="3.4" fill="#cdae72"/>' +
          '<circle cx="14" cy="15" r="8.5" fill="#d9bc82"/>' +
          '<ellipse cx="14" cy="17.2" rx="4" ry="3" fill="#f6efe2"/>' +
          '<circle cx="11.2" cy="13.2" r="1.2" fill="#18222f"/>' +
          '<circle cx="16.8" cy="13.2" r="1.2" fill="#18222f"/>' +
          '<ellipse cx="14" cy="16.1" rx="1.6" ry="1.1" fill="#18222f"/>' +
        "</svg>"
      );
    }

    function renderHeaderKuma() {
      const btn = document.getElementById("kuma-peek-btn");
      if (!btn) return;
      const green = isGreenSeason();
      const seasonTag = green ? "green" : "winter";
      if (btn.dataset.season === seasonTag) return;
      btn.dataset.season = seasonTag;

      const winterAccent =
        // Cozy knit terracotta-red & cream chalet scarf tucked under Kuma-chan's chin + tiny snowflake on ear
        '<g>' +
          '<path d="M 35,51 Q 58,59 81,51 L 83,59 Q 58,66 33,59 Z" fill="#a84438" stroke="#16202c" stroke-width="1.4" stroke-linejoin="round"/>' +
          '<path d="M 43,53.5 L 44.5,60.2 M 53,55.8 L 53.5,62.4 M 63,55.8 L 62.5,62.4 M 73,53.5 L 71.5,60.2" stroke="#f3e6cc" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>' +
          '<path d="M 67,56 L 73,63 L 64,63.5 L 61,57 Z" fill="#92362c" stroke="#16202c" stroke-width="1.2" stroke-linejoin="round"/>' +
          '<g transform="translate(86, 15)" stroke="#eef7ff" stroke-width="1.2" stroke-linecap="round" opacity="0.92">' +
            '<line x1="0" y1="-4.5" x2="0" y2="4.5"/>' +
            '<line x1="-3.9" y1="-2.25" x2="3.9" y2="2.25"/>' +
            '<line x1="-3.9" y1="2.25" x2="3.9" y2="-2.25"/>' +
          "</g>" +
        "</g>";

      const greenAccent =
        // Cute Nagano mountain sprout & tiny blossom tucked by Kuma-chan's ear in Green Season
        '<g transform="translate(83, 18)">' +
          '<path d="M 0,4 Q 5,-4 12,-2 Q 7,6 0,4 Z" fill="#5da86a" stroke="#16202c" stroke-width="1.1"/>' +
          '<circle cx="-1" cy="-2" r="2.6" fill="#fef08a" stroke="#16202c" stroke-width="0.9"/>' +
          '<circle cx="-1" cy="-2" r="1" fill="#d97706"/>' +
        "</g>";

      btn.innerHTML =
        '<svg class="kuma-peek-svg" viewBox="0 0 116 64" aria-hidden="true">' +
          "<defs>" +
            '<radialGradient id="kumaFurGrad" cx="46%" cy="32%" r="68%">' +
              '<stop offset="0%" stop-color="#dfbf86"/>' +
              '<stop offset="56%" stop-color="#be965d"/>' +
              '<stop offset="100%" stop-color="#8c6739"/>' +
            "</radialGradient>" +
            '<radialGradient id="kumaHalo" cx="50%" cy="68%" r="52%">' +
              '<stop offset="0%" stop-color="rgba(232,197,132,0.28)"/>' +
              '<stop offset="100%" stop-color="rgba(232,197,132,0)"/>' +
            "</radialGradient>" +
          "</defs>" +
          // Warm chalet aura behind Kuma-chan
          '<ellipse cx="58" cy="48" rx="48" ry="26" fill="url(#kumaHalo)"/>' +
          // Round ears with cream inner fuzz
          '<circle cx="33" cy="21" r="11" fill="url(#kumaFurGrad)" stroke="#16202c" stroke-width="1.7"/>' +
          '<circle cx="33" cy="21.5" r="5.5" fill="#ead6b1"/>' +
          '<circle cx="83" cy="21" r="11" fill="url(#kumaFurGrad)" stroke="#16202c" stroke-width="1.7"/>' +
          '<circle cx="83" cy="21.5" r="5.5" fill="#ead6b1"/>' +
          // Plump friendly bear head peeking over the ledge
          '<ellipse cx="58" cy="39" rx="29.5" ry="24.5" fill="url(#kumaFurGrad)" stroke="#16202c" stroke-width="1.7"/>' +
          // Soft cream snout/muzzle
          '<ellipse cx="58" cy="44.5" rx="13" ry="9.8" fill="#f5e9d2"/>' +
          // Warm rosy cheeks
          '<ellipse cx="38.5" cy="41.5" rx="5.2" ry="3.1" fill="rgba(226,124,104,0.34)"/>' +
          '<ellipse cx="77.5" cy="41.5" rx="5.2" ry="3.1" fill="rgba(226,124,104,0.34)"/>' +
          // Expressive blinking eyes with cozy catchlights
          '<g class="kuma-eye">' +
            '<circle cx="46" cy="34.5" r="3.4" fill="#16202c"/>' +
            '<circle cx="47.2" cy="33.3" r="1.2" fill="#ffffff"/>' +
          "</g>" +
          '<g class="kuma-eye">' +
            '<circle cx="70" cy="34.5" r="3.4" fill="#16202c"/>' +
            '<circle cx="71.2" cy="33.3" r="1.2" fill="#ffffff"/>' +
          "</g>" +
          // Cute rounded nose + warm smile
          '<path d="M 53.5,39.8 Q 58,38.4 62.5,39.8 Q 61.8,44 58,44.4 Q 54.2,44 53.5,39.8 Z" fill="#16202c"/>' +
          '<ellipse cx="56.6" cy="40.5" rx="1.5" ry="0.7" fill="rgba(255,255,255,0.45)"/>' +
          '<path d="M 58,44.2 L 58,47.2 M 53.4,47.2 Q 58,51.2 62.6,47.2" fill="none" stroke="#16202c" stroke-width="1.6" stroke-linecap="round"/>' +
          // Seasonal chalet accent
          (green ? greenAccent : winterAccent) +
          // Two cute bear paws gripping the gold shelf line!
          '<g>' +
            '<ellipse cx="26.5" cy="57.5" rx="10.2" ry="6.2" fill="url(#kumaFurGrad)" stroke="#16202c" stroke-width="1.6"/>' +
            '<circle cx="22.8" cy="56.2" r="1.6" fill="#ead6b1"/>' +
            '<circle cx="26.5" cy="55.4" r="1.7" fill="#ead6b1"/>' +
            '<circle cx="30.2" cy="56.4" r="1.6" fill="#ead6b1"/>' +
          "</g>" +
          '<g>' +
            '<ellipse cx="89.5" cy="57.5" rx="10.2" ry="6.2" fill="url(#kumaFurGrad)" stroke="#16202c" stroke-width="1.6"/>' +
            '<circle cx="85.8" cy="56.4" r="1.6" fill="#ead6b1"/>' +
            '<circle cx="89.5" cy="55.4" r="1.7" fill="#ead6b1"/>' +
            '<circle cx="93.2" cy="56.2" r="1.6" fill="#ead6b1"/>' +
          "</g>" +
        "</svg>";
    }

    let kumaBubbleTimer = null;
    let kumaGreetIdx = 0;
    function triggerKumaHeaderGreeting() {
      const btn = document.getElementById("kuma-peek-btn");
      const bubble = document.getElementById("kuma-bubble");
      if (!btn || !bubble) return;
      const isJa = state.lang === "ja";
      const green = isGreenSeason();
      const hr = getJstHour();
      const tangram = (state.data?.summaries || []).find((r) => r.resort.id === "tangram");
      const s24 = tangram ? snowVal(tangram.bands.mid.totals, "next24hSnowCm") : 0;

      const timeWelcome = hr < 11
        ? (isJa ? "おはよう！Shiki 4 へようこそ。コーヒーを入れて今日の山をチェックしよう。" : "Good morning at Shiki 4! Put the kettle on & check the mountain.")
        : hr < 16
        ? (isJa ? "こんにちは！Shiki 4 でゆっくり自分の家みたいに過ごしてね。" : "Make yourself right at home at Shiki 4 — the mountains are yours today.")
        : (isJa ? "おかえりなさい！滑ったあとは檜風呂でゆっくり温まろう。" : "Welcome home! Kick off your boots — the hinoki ofuro is waiting.");

      const lines = green
        ? (isJa
            ? [
                timeWelcome,
                "ひみつ：エリアマップの森の中に僕と仲間たちが隠れてるよ！探してみてね。",
                "野尻湖テラスまでは徒歩6分のタングラム第5リフトですぐだよ。",
                "ご滞在案内では Wi-Fi や周辺レストランのGoogleマップQRをチェックできるよ！",
              ]
            : [
                timeWelcome,
                "Psst — can you spot me and my forest friends hiding on the Area Map?",
                "Nojiriko Terrace is a 6-min walk + scenic chairlift ride up to 1,100 m!",
                "Tap any dining or activity card to grab instant Google Maps directions on your phone!",
              ])
        : (isJa
            ? [
                s24 >= 10
                  ? "わぁい！24時間で " + fmtSnow(s24) + " のマダパウ予報！朝イチ準備しよう！"
                  : timeWelcome,
                "ひみつ：コースマップに僕やカモシカ・フクロウたちが隠れてるよ！見つけられる？",
                "タングラム第3・第5リフト＆温泉まではお散歩6分。近いでしょ？",
                "今夜のディナー探しは「雪遊び・温泉・グルメ」へ！28軒の地図QRがすぐ見られるよ。",
              ]
            : [
                s24 >= 10
                  ? "Woohoo — " + fmtSnow(s24) + " of fresh Madapow in the next 24h! Wax those skis!"
                  : timeWelcome,
                "Psst — can you find me, the owls & kamoshika hiding on the Trail Map?",
                "Tangram lifts & hot springs are just a 6-minute stroll up the lane.",
                "Hungry tonight? Tap Activities, Onsen & Dining for 28 Tangram & Madarao spots with Maps QR!",
              ]);

      const msg = lines[kumaGreetIdx % lines.length];
      kumaGreetIdx += 1;
      bubble.textContent = msg;
      bubble.classList.add("show");
      btn.classList.add("is-greeting");

      // Also gently cycle the concierge tip bar if forecast data is loaded
      state.kumaTipIndex = (state.kumaTipIndex || 0) + 1;
      if (state.data) renderAlertBanner();

      if (kumaBubbleTimer) clearTimeout(kumaBubbleTimer);
      kumaBubbleTimer = setTimeout(() => {
        bubble.classList.remove("show");
        btn.classList.remove("is-greeting");
      }, 6500);
    }

    function hideKumaBubble() {
      const bubble = document.getElementById("kuma-bubble");
      const btn = document.getElementById("kuma-peek-btn");
      if (bubble) bubble.classList.remove("show");
      if (btn) btn.classList.remove("is-greeting");
      if (kumaBubbleTimer) {
        clearTimeout(kumaBubbleTimer);
        kumaBubbleTimer = null;
      }
    }

    const kumaPeekBtn = document.getElementById("kuma-peek-btn");
    if (kumaPeekBtn) {
      kumaPeekBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerKumaHeaderGreeting();
      });
    }

    // Tapping or clicking anywhere outside Kuma-chan & his bubble immediately dismisses it (capture phase catches all buttons & touch taps)
    function dismissKumaOnOutsideTap(e) {
      const bubble = document.getElementById("kuma-bubble");
      const btn = document.getElementById("kuma-peek-btn");
      if (!bubble || !bubble.classList.contains("show")) return;
      const target = e.target;
      if (btn && btn.contains(target)) return;
      if (bubble.contains(target)) return;
      hideKumaBubble();
    }
    document.addEventListener("pointerdown", dismissKumaOnOutsideTap, true);
    document.addEventListener("click", dismissKumaOnOutsideTap, true);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideKumaBubble();
    });

    const MINI_SNOWFLAKE_SVG =
      '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">' +
        '<line x1="12" y1="2" x2="12" y2="22"/>' +
        '<line x1="3.3" y1="7" x2="20.7" y2="17"/>' +
        '<line x1="3.3" y1="17" x2="20.7" y2="7"/>' +
        '<circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>' +
      "</svg>";

    function renderTopbarAmbient() {
      const container = document.getElementById("topbar-ambient");
      if (!container) return;
      const summaries = state.data?.summaries || [];
      const tangram = summaries.find((r) => r.resort.id === "tangram") || summaries[0];
      const green = isGreenSeason();
      const s24 = tangram ? snowVal(tangram.bands.mid.totals, "next24hSnowCm") : 0;
      const cond = tangram?.bands?.mid?.current?.condition || "";
      const mode = green
        ? "gold"
        : s24 >= 6 || /snow|powder/i.test(cond)
        ? "snow-heavy"
        : "snow-gentle";
      if (state.ambientMode === mode) return;
      state.ambientMode = mode;

      if (mode === "gold") {
        // Warm golden Nagano fireflies / sunlight motes in Green Season
        const fireflies = [
          [7, 11.5, -1.2, 6, 16], [18, 13.0, -4.5, 5, -14], [29, 10.8, -7.2, 7, 18],
          [42, 12.6, -2.8, 5, -12], [55, 11.0, -6.1, 6, 15], [68, 13.2, -3.6, 5, 20],
          [80, 10.4, -8.0, 7, -16], [92, 12.2, -5.0, 6, 14],
        ];
        container.innerHTML = fireflies
          .map(
            ([left, dur, del, sz, drift]) =>
              '<span class="ambient-flake gold" style="left:' + left + "%;--dur:" + dur + "s;--del:" + del + "s;--sz:" + sz + "px;--drift:" + drift + 'px;"></span>'
          )
          .join("");
        return;
      }

      // Gentle falling snow ALL winter long — richer snowfall when powder is falling
      // [left%, durSec, delaySec, sizePx, driftPx, opacity, isCrystal]
      const baseFlakes = [
        [4, 9.2, -1.1, 11, 22, 0.85, 1],
        [11, 7.6, -4.2, 6, 16, 0.88, 0],
        [18, 10.4, -6.5, 5, 28, 0.72, 0],
        [25, 8.8, -2.4, 12, 24, 0.88, 1],
        [32, 7.2, -5.8, 6, 14, 0.84, 0],
        [39, 9.8, -0.7, 5, 26, 0.78, 0],
        [46, 8.4, -3.9, 11, 20, 0.86, 1],
        [53, 10.8, -7.4, 6, 30, 0.80, 0],
        [60, 7.9, -2.1, 5, 18, 0.85, 0],
        [67, 9.5, -5.2, 12, 24, 0.88, 1],
        [74, 8.1, -1.6, 6, 16, 0.82, 0],
        [81, 10.2, -6.8, 5, 26, 0.76, 0],
        [88, 8.6, -3.3, 11, 22, 0.86, 1],
        [95, 7.5, -4.9, 6, 18, 0.84, 0],
        [22, 11.4, -8.3, 4, 20, 0.68, 0],
        [57, 11.0, -9.1, 4, 22, 0.70, 0],
        [77, 11.8, -2.9, 4, 18, 0.68, 0],
      ];

      const extraStormFlakes =
        mode === "snow-heavy"
          ? [
              [8, 6.4, -2.8, 6, 26, 0.90, 0],
              [15, 7.1, -5.1, 10, 30, 0.84, 1],
              [29, 6.8, -0.9, 5, 24, 0.88, 0],
              [42, 6.2, -3.5, 11, 28, 0.86, 1],
              [50, 7.4, -6.2, 6, 22, 0.90, 0],
              [63, 6.6, -1.8, 5, 26, 0.86, 0],
              [71, 7.0, -4.4, 10, 30, 0.84, 1],
              [85, 6.5, -0.4, 6, 24, 0.90, 0],
              [92, 7.2, -5.9, 5, 28, 0.82, 0],
            ]
          : [];

      const flakes = [...baseFlakes, ...extraStormFlakes];
      container.innerHTML = flakes
        .map(([left, dur, del, sz, drift, op, isCrystal]) =>
          '<span class="ambient-flake' +
          (isCrystal ? " crystal" : "") +
          '" style="left:' + left + "%;--dur:" + dur + "s;--del:" + del + "s;--sz:" + sz + "px;--drift:" + drift + "px;--op:" + op + ';">' +
          (isCrystal ? MINI_SNOWFLAKE_SVG : "") +
          "</span>"
        )
        .join("");
    }

    function getJstHour() {
      const nowJst = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" })
      );
      return nowJst.getHours();
    }

    function isChaletEvening(green) {
      const nowJst = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" })
      );
      const mins = nowJst.getHours() * 60 + nowJst.getMinutes();
      return green ? mins >= 17 * 60 + 30 || mins < 4 * 60 : mins >= 16 * 60 + 30 || mins < 4 * 60;
    }

    function getKumaConciergeMessage(tangram, green) {
      const isJa = state.lang === "ja";
      const hr = getJstHour();
      const evening = isChaletEvening(green);
      const mid = tangram.bands.mid;
      const s24 = snowVal(mid.totals, "next24hSnowCm");
      const rain24 = mid.totals?.next24hRainMm ?? 0;

      const liveWhisper = green
        ? (evening
            ? (isJa ? "くまちゃんメモ：高原の涼しい夜。檜風呂でゆったり温まって、明日の野尻湖やトレッキングを計画しよう。" : "Kuma-chan's Note: Cool alpine evening at Shiki 4 — enjoy the hinoki bath and unwind for tomorrow's lake & trail plans.")
            : rain24 >= 8
            ? (isJa ? "くまちゃんメモ：雨の日はタングラム温泉や小布施の栗スイーツ＆酒蔵めぐりが最高です。" : "Kuma-chan's Note: Cozy rainy day—perfect for Tangram Onsen or Obuse sake & chestnut cafés.")
            : hr < 11
            ? (isJa ? "くまちゃんメモ：朝の野尻湖は鏡のように穏やか。SUPやバス釣りのゴールデンタイム！" : "Kuma-chan's Note: Lake Nojiri is glass-calm this morning—prime window for SUP or bass fishing!")
            : (isJa ? "くまちゃんメモ：野尻湖テラスの観光リフトで1,100mの絶景コーヒーはいかが？" : "Kuma-chan's Note: Ride the scenic lift up to Nojiriko Terrace (1,100 m) for coffee above the lake."))
        : (evening
            ? (s24 >= 10
                ? (isJa ? "くまちゃんメモ：本日のリフト営業終了。今夜から " + fmtSnow(s24) + " の降雪予報！檜風呂で温まって明朝のファーストチェアに備えよう。" : "Kuma-chan's Note: Lifts are wrapped & " + fmtSnow(s24) + " is moving in overnight — soak in the hinoki bath tonight, tomorrow morning looks magic!")
                : (isJa ? "くまちゃんメモ：お疲れさまでした！暖炉のぬくもりでゆっくり温まったら、ルドルフやどんぐり亭、タングラム THE GLADE で素敵な夜を。" : "Kuma-chan's Note: Lifts are wrapped for the day — warm up by the fireplace and check tonight's dinner picks (Rudolf, Donguri-tei & THE GLADE)."))
            : s24 >= 20
            ? (isJa ? "くまちゃんメモ：極上マダパウ到来！朝イチはタングラム第5クワッド、午後はツリーランへ。" : "Kuma-chan's Note: Deep Madapow alert! Catch first chair on Tangram Quad #5, then dive into the beech trees.")
            : hr < 10
            ? (isJa ? "くまちゃんメモ：おはようございます！タングラムのリフト乗り場まで徒歩6分、良い1日を！" : "Kuma-chan's Note: Good morning from Shiki 4! Tangram's lifts are a 6-minute stroll away—have an epic day.")
            : (isJa ? "くまちゃんメモ：ひと休みなら標高1,100mの野尻湖テラスへ。妙高連山の大パノラマが絶景です。" : "Kuma-chan's Note: Need a midday break? Ride Quad #5 to Nojiriko Terrace for panoramic Mt. Myoko views."));

      const bonusTips = green
        ? [
            { en: "Secret: Open the full-screen Area Map and hunt for all 12 hidden Nagano creatures!", ja: "豆知識：エリアマップ全画面で12種類の長野の動物探しに挑戦してみて！" },
            { en: "Local tip: The 16 km Lake Nojiri cycling loop takes ~1 hr and passes charming lakeside cafés.", ja: "おすすめ：野尻湖1周16kmサイクリングは約1時間、湖畔のカフェ巡りにぴったり。" },
            { en: "Did you know? Mt. Madarao sits right on the 110 km Shinetsu Trail beech-forest ridge.", ja: "豆知識：斑尾山は全長110kmの信越トレイルの起点。ブナ林の涼しさが格別です。" },
            { en: "Need inspiration? Tap 'Outdoor Activities' and try the random Adventure Picker!", ja: "迷ったら「釣り・ハイク・自転車」タブのおすすめランダム提案を試してみて！" },
          ]
        : [
            { en: "Fun challenge: Open the full-screen Trail Map and try finding all 11 hidden mountain creatures!", ja: "お楽しみ：コースマップ全画面で11種類の山の仲間（フクロウやタヌキ等）を全部見つけてみて！" },
            { en: "Insider tip: On snowy days, Tangram's north-facing slopes hold dry powder well into the afternoon.", ja: "豆知識：タングラムの北向き斜面は午後まで軽いパウダースノーが残りやすい穴場です。" },
            { en: "Non-ski day? Check 'Activities, Onsen & Dining' for onsen, local dining, snowshoeing & snow monkeys!", ja: "スキー以外も充実：「雪遊び・温泉・グルメ」タブで温泉・ダイニング・スノーシューをチェック！" },
            { en: "Summit link tip: Always check Lift #15's last chair time before skiing back from Madarao to Tangram.", ja: "連絡リフト注意：斑尾側からタングラムへ戻る第15リフトの最終運行時間を事前に確認しましょう。" },
          ];

      const idx = state.kumaTipIndex % (bonusTips.length + 1);
      if (idx === 0) return liveWhisper;
      const tip = bonusTips[idx - 1];
      return isJa ? tip.ja : tip.en;
    }

    function renderAlertBanner() {
      const t = tr();
      const isJa = state.lang === "ja";
      const summaries = state.data.summaries || [];
      const tangram =
        summaries.find((r) => r.resort.id === "tangram") ||
        summaries.find((r) => r.resort.group === "home") ||
        summaries[0];
      if (!tangram) return;

      if (isGreenSeason()) {
        const sub = getGreenSubSeason();
        const sun = computeSunTimesJst();
        const mid = tangram.bands.mid;
        const rain24 = mid.totals?.next24hRainMm ?? 0;
        const wind = Math.round(mid.current.windKmh || 0);
        const subTag =
          sub === "summer"
            ? isJa ? "夏の高原" : "Highland Summer"
            : sub === "autumn"
            ? isJa ? "紅葉シーズン" : "Autumn Foliage"
            : isJa ? "新緑シーズン" : "Spring Green";
        const headline =
          rain24 >= 8
            ? isJa
              ? "本日は雨の予報 · 温泉や小布施・野尻湖博物館めぐりがおすすめ"
              : "Showers expected today · Great day for Tangram Onsen, Obuse & lakeside cafés"
            : wind >= 25
            ? isJa
              ? "稜線はやや風あり · ハイキング・サイクリングは防風シェル携帯がおすすめ"
              : "Breezy ridge conditions · Pack a light wind shell for summit hikes & cycling"
            : isJa
            ? "爽やかな高原日和 · 野尻湖フィッシング・斑尾山ハイク・サイクリングに最適"
            : "Crisp Nagano highland weather · Prime conditions for fishing, hiking & cycling";
        const gearText =
          rain24 >= 8
            ? isJa ? "レインシェル推奨" : "Pack a rain shell"
            : isJa ? "日の出 " + sun.sunrise + " · 日の入 " + sun.sunset : "Sunrise " + sun.sunrise + " · Sunset " + sun.sunset;
        const whisper = getKumaConciergeMessage(tangram, true);
        const evening = isChaletEvening(true);

        const container = document.getElementById("alert-container");
        container.innerHTML =
          '<div class="alert-bar quiet' + (evening ? " evening-mode" : "") + '">' +
          '<div style="display:flex;align-items:center;gap:12px;flex:1 1 360px;min-width:0;">' +
          '<button type="button" class="kuma-concierge-btn" id="kuma-tip-btn" title="' + escapeHtml(isJa ? "タップでクマの豆知識を切り替え" : "Tap Kuma for another chalet tip") + '">' +
            '<span class="kuma-avatar">' + kumaAvatarSvg() + "</span>" +
            '<span class="kuma-tip-cycle">' + escapeHtml(isJa ? "くまちゃんメモ ↻" : "Kuma-chan Tip ↻") + "</span>" +
          "</button>" +
          '<div class="kuma-note-copy">' +
            '<div class="kuma-note-lead" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span class="alert-tag">' + escapeHtml(subTag) + "</span>" +
              (evening
                ? '<button type="button" class="evening-pill" data-open-hearth="1">' + uiIcon("flame", 12) + escapeHtml(isJa ? "Shiki 4 の夜 · 暖炉" : "Evening at Shiki 4") + "</button>"
                : "") +
              "<span>" + escapeHtml(headline) + "</span>" +
            "</div>" +
            '<div class="kuma-note-whisper">' + escapeHtml(whisper) + "</div>" +
          "</div>" +
          "</div>" +
          '<div class="alert-right">' +
          '<span class="gear-cue num">' + uiIcon("sun", 13) + " " + escapeHtml(gearText) + "</span>" +
          "</div>" +
          "</div>";
        const kumaBtn = document.getElementById("kuma-tip-btn");
        if (kumaBtn) {
          kumaBtn.addEventListener("click", () => {
            state.kumaTipIndex += 1;
            renderAlertBanner();
          });
        }
        const eveningHearthBtn = container.querySelector("[data-open-hearth]");
        if (eveningHearthBtn) {
          eveningHearthBtn.addEventListener("click", openHearthMode);
        }
        return;
      }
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
      const top24 = snowVal(tangram.bands.top.totals, "next24hSnowCm");
      const top72 = snowVal(tangram.bands.top.totals, "next72hSnowCm");
      const isAlert = m24 >= 5 || m72 >= 15;

      const tag =
        m24 >= 25
          ? t.alertEpic
          : m24 >= 12
          ? t.alertPowder
          : m24 >= 5
          ? t.alertFresh
          : m72 >= 35
          ? (isJa ? "降雪接近" : "Storm Ahead")
          : t.alertQuiet;

      const leaderResort =
        snowVal(topJapan24.bands.mid.totals, "next24hSnowCm") >= 5
          ? topJapan24
          : topJapan72;
      const leaderMetric =
        snowVal(topJapan24.bands.mid.totals, "next24hSnowCm") >= 5
          ? fmtSnow(snowVal(topJapan24.bands.mid.totals, "next24hSnowCm")) + " / 24h"
          : fmtSnow(snowVal(topJapan72.bands.mid.totals, "next72hSnowCm")) + " / 72h";

      const headline = (() => {
        if (m24 >= 30 || m72 >= 65) {
          if (m24 >= 20) {
            return isJa
              ? "大雪予報：" + fmtSnow(m24) + " / 24h（72時間 " + fmtSnow(m72) + "）の見込み"
              : "Deep storm incoming: " + fmtSnow(m24) + " in 24h (" + fmtSnow(m72) + " / 72h)";
          }
          return isJa
            ? "大雪接近中：今後72時間で " + fmtSnow(m72) + "（山頂 " + fmtSnow(top72) + "）の見込み"
            : "Big storm on the horizon: " + fmtSnow(m72) + " over 72h (" + fmtSnow(top72) + " up top)";
        }
        if (m24 >= 15 || m72 >= 35) {
          if (m24 >= 12) {
            return isJa
              ? "パウダー予報：24時間で " + fmtSnow(m24) + "（山頂 " + fmtSnow(top24) + "）の降雪見込み"
              : "Powder day shaping up: " + fmtSnow(m24) + " in 24h (" + fmtSnow(top24) + " up top)";
          }
          return isJa
            ? "降雪接近中：今後72時間で " + fmtSnow(m72) + "（山頂 " + fmtSnow(top72) + "）の見込み"
            : "Storm building over 72h: " + fmtSnow(m72) + " expected (" + fmtSnow(top72) + " up top)";
        }
        if (m24 >= 5 || m72 >= 15) {
          if (m24 >= 5) {
            return isJa
              ? "新雪予報：今後24時間で " + fmtSnow(m24) + " の降雪見込み"
              : "Fresh refill expected: " + fmtSnow(m24) + " over the next 24h";
          }
          return isJa
            ? "新雪予報：今後72時間で " + fmtSnow(m72) + " の降雪見込み"
            : "Snow on the way: " + fmtSnow(m72) + " expected over the next 72h";
        }
        return state.lang === "ja" && tangram.powderAlert.headlineJa
          ? tangram.powderAlert.headlineJa
          : tangram.powderAlert.headline;
      })();

      const gear = buildGearCue(tangram);
      const whisper = getKumaConciergeMessage(tangram, false);
      const evening = isChaletEvening(false);

      const container = document.getElementById("alert-container");
      container.innerHTML =
        '<div class="alert-bar ' +
        (isAlert ? "" : "quiet ") +
        (evening ? "evening-mode" : "") +
        '">' +
        '<div style="display:flex;align-items:center;gap:12px;flex:1 1 360px;min-width:0;">' +
        '<button type="button" class="kuma-concierge-btn" id="kuma-tip-btn" title="' + escapeHtml(isJa ? "タップでクマの豆知識を切り替え" : "Tap Kuma for another chalet tip") + '">' +
          '<span class="kuma-avatar">' + kumaAvatarSvg() + "</span>" +
          '<span class="kuma-tip-cycle">' + escapeHtml(isJa ? "くまちゃんメモ ↻" : "Kuma-chan Tip ↻") + "</span>" +
        "</button>" +
        '<div class="kuma-note-copy">' +
          '<div class="kuma-note-lead" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span class="alert-tag">' + escapeHtml(tag) + "</span>" +
            (evening
              ? '<button type="button" class="evening-pill" data-open-hearth="1">' + uiIcon("flame", 12) + escapeHtml(isJa ? "Shiki 4 の夜 · 暖炉" : "Evening at Shiki 4") + "</button>"
              : "") +
            "<span>" + escapeHtml(headline) + "</span>" +
          "</div>" +
          '<div class="kuma-note-whisper">' + escapeHtml(whisper) + "</div>" +
        "</div>" +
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

      const kumaBtn = document.getElementById("kuma-tip-btn");
      if (kumaBtn) {
        kumaBtn.addEventListener("click", () => {
          state.kumaTipIndex += 1;
          renderAlertBanner();
        });
      }

      const jumpBtn = container.querySelector("[data-jump-resort]");
      if (jumpBtn) {
        jumpBtn.addEventListener("click", () => {
          selectResort(jumpBtn.getAttribute("data-jump-resort"), false);
          setActiveTab("forecast");
        });
      }

      const eveningHearthBtn = container.querySelector("[data-open-hearth]");
      if (eveningHearthBtn) {
        eveningHearthBtn.addEventListener("click", openHearthMode);
      }
    }

    function renderHomeMountains() {
      const t = tr();
      const isJa = state.lang === "ja";
      const summaries = state.data.summaries || [];

      if (isGreenSeason()) {
        const tangram = summaries.find((r) => r.resort.id === "tangram") || summaries[0];
        const madarao = summaries.find((r) => r.resort.id === "madarao") || tangram;
        if (!tangram) return;
        const mid = tangram.bands.mid;
        const base = tangram.bands.base;
        const sun = computeSunTimesJst();
        const rain24 = mid.totals?.next24hRainMm ?? 0;
        const rain72 = mid.totals?.next72hRainMm ?? 0;
        const lakeWind = Math.round(base.current.windKmh || 0);
        const lakeStatus =
          lakeWind <= 12
            ? isJa ? "凪・SUP＆釣り絶好調" : "Calm · Prime SUP & Fishing"
            : lakeWind <= 22
            ? isJa ? "そよ風・快適" : "Light Breeze · Great"
            : isJa ? "やや強風・注意" : "Breezy · Choppy Water";

        const sub = getGreenSubSeason();
        const seasonHighlight =
          sub === "summer"
            ? isJa ? "ラベンダー・ゆり＆野尻湖テラス" : "Lavender Park & Nojiriko Terrace"
            : sub === "autumn"
            ? isJa ? "紅葉リフト・信越トレイル" : "Autumn Foliage & Shinetsu Trail"
            : isJa ? "新緑ハイク・高原ゴルフ" : "Spring Trails & Highland Golf";

        const homeGrid = document.getElementById("home-grid");
        const homeSelected = !state.selectedGreenTripId;
        const trailVibe =
          rain24 >= 8
            ? { pct: 34, label: isJa ? "雨の森・温泉＆カフェ日和" : "Cozy Rainy Onsen Day", tier: isJa ? "まったり" : "Onsen Day" }
            : Math.round(mid.current.windKmh || 0) >= 24
            ? { pct: 64, label: isJa ? "爽風トレッキング日和" : "Breezy Ridge Hike", tier: isJa ? "防風シェル" : "Wind Shell" }
            : { pct: 92, label: isJa ? "絶好の山頂ハイク＆自転車日和" : "Prime Summit & Bike Day", tier: isJa ? "最高コンデ" : "Prime Day" };
        const lakeCalmPct = Math.max(18, Math.min(96, Math.round(100 - lakeWind * 2.6)));
        const lakeVibeLabel =
          lakeWind <= 12
            ? isJa ? "鏡のような湖面・SUP＆バス日和" : "Glass-Calm Water · Prime SUP"
            : lakeWind <= 22
            ? isJa ? "心地よい湖畔のそよ風" : "Gentle Lakeside Breeze"
            : isJa ? "波立ちあり・湖畔サイクリング向き" : "Breezy Cove · Great Cycling";
        homeGrid.innerHTML =
          '<article class="mountain-panel ' + (homeSelected && state.selectedBand !== "base" ? "active" : "") + '" data-green-band="mid">' +
            '<div class="mp-header">' +
              '<div class="mp-title">' +
                "<h2>" +
                escapeHtml(isJa ? "タングラム・斑尾山" : "Tangram & Mt. Madarao") +
                ' <span class="mp-proximity">' + escapeHtml(isJa ? "徒歩6分" : "6 min walk") + "</span></h2>" +
                '<span style="font-size:0.76rem;color:var(--ink-muted);">' + escapeHtml(seasonHighlight) + " &middot; " + fmtElev(1060) + "</span>" +
              "</div>" +
              '<div class="mp-hero-weather">' +
                weatherIcon(mid.current.condition, 40) +
                '<div class="mp-hero-temp-col">' +
                  '<span class="mp-hero-temp num">' + fmtTemp(mid.current.tempC) + "</span>" +
                  '<span class="mp-hero-cond">' + escapeHtml(condLabel(mid.current.condition)) + "</span>" +
                "</div>" +
              "</div>" +
            "</div>" +
            '<div class="ops-hero-grid">' +
              '<div class="ops-kpi is-open ops-kpi-clickable" data-open-green="hiking"><div class="ops-kpi-top"><span>' + escapeHtml(isJa ? "ハイキング" : "Hiking") + '</span>' + uiIcon("trails", 15) + '</div><div class="ops-kpi-val">' + escapeHtml(isJa ? "斑尾山・湿原" : "Summit & Marsh") + '</div></div>' +
              '<div class="ops-kpi is-open ops-kpi-clickable" data-open-green="cycling"><div class="ops-kpi-top"><span>' + escapeHtml(isJa ? "サイクリング" : "Cycling") + '</span>' + uiIcon("car", 15) + '</div><div class="ops-kpi-val">' + escapeHtml(isJa ? "県道504・MTB" : "Rt.504 & MTB") + '</div></div>' +
              '<div class="ops-kpi is-open ops-kpi-clickable" data-open-green="activity"><div class="ops-kpi-top"><span>' + escapeHtml(isJa ? "野尻湖テラス" : "Terrace & Golf") + '</span>' + uiIcon("sun", 15) + '</div><div class="ops-kpi-val">' + escapeHtml(isJa ? "徒歩6分" : "6 min walk") + '</div></div>' +
            "</div>" +
            '<div class="totals-row">' +
              '<div class="total-cell">' +
                '<span class="total-label">' + uiIcon("raindrop", 13) + escapeHtml(isJa ? "24時間降水" : "24h Rain") + "</span>" +
                '<span class="total-val num">' + fmtRainVal(rain24) + '<span style="font-size:0.86rem;font-weight:600;"> ' + rainUnit() + "</span></span>" +
                '<span class="total-sub">' + escapeHtml(isJa ? "斑尾中腹" : "Mt. Madarao") + "</span>" +
              "</div>" +
              '<div class="total-cell">' +
                '<span class="total-label">' + uiIcon("raindrop", 13) + escapeHtml(isJa ? "3日間降水" : "72h Rain") + "</span>" +
                '<span class="total-val num">' + fmtRainVal(rain72) + '<span style="font-size:0.86rem;font-weight:600;"> ' + rainUnit() + "</span></span>" +
                '<span class="total-sub num">' + fmtElev(1060) + "</span>" +
              "</div>" +
              '<div class="total-cell">' +
                '<span class="total-label">' + uiIcon("wind", 13) + escapeHtml(isJa ? "稜線の風" : "Ridge Wind") + "</span>" +
                '<span class="total-val num">' + fmtWindNum(mid.current.windKmh) + '<span style="font-size:0.86rem;font-weight:600;"> ' + windUnit() + "</span></span>" +
                '<span class="total-sub">' + escapeHtml(cardinalLabel(mid.current.windCardinal)) + "</span>" +
              "</div>" +
            "</div>" +
            '<div class="vibe-strip">' +
              '<span class="vibe-badge">' + uiIcon("trails", 13) + " " + escapeHtml(trailVibe.label) + "</span>" +
              '<div class="powder-gauge">' +
                '<div class="powder-gauge-track"><div class="powder-gauge-fill" style="width:' + trailVibe.pct + '%;background:linear-gradient(90deg,#34d399 0%,#cdae72 70%,#fde047 100%);"></div></div>' +
                '<span class="powder-gauge-label">' + escapeHtml(trailVibe.tier) + "</span>" +
              "</div>" +
            "</div>" +
          "</article>" +
          '<article class="mountain-panel ' + (homeSelected && state.selectedBand === "base" ? "active" : "") + '" data-green-band="base">' +
            '<div class="mp-header">' +
              '<div class="mp-title">' +
                "<h2>" +
                escapeHtml(isJa ? "野尻湖・湖畔エリア" : "Lake Nojiri & Valley") +
                ' <span class="mp-proximity">' + escapeHtml(isJa ? "車10分" : "10 min drive") + "</span></h2>" +
                '<span style="font-size:0.76rem;color:var(--ink-muted);">' + escapeHtml(isJa ? "バス釣り · SUP · 湖畔1周16km" : "Smallmouth Bass · SUP · 16km Loop") + " &middot; " + fmtElev(654) + "</span>" +
              "</div>" +
              '<div class="mp-hero-weather">' +
                weatherIcon(base.current.condition, 40) +
                '<div class="mp-hero-temp-col">' +
                  '<span class="mp-hero-temp num">' + fmtTemp(base.current.tempC) + "</span>" +
                  '<span class="mp-hero-cond">' + escapeHtml(condLabel(base.current.condition)) + "</span>" +
                "</div>" +
              "</div>" +
            "</div>" +
            '<div class="ops-hero-grid">' +
              '<div class="ops-kpi is-open ops-kpi-clickable" data-open-green="fishing" style="grid-column:span 2;"><div class="ops-kpi-top"><span>' + escapeHtml(isJa ? "湖面・フィッシング状況" : "Water & Fishing Outlook") + '</span>' + uiIcon("wind", 15) + '</div><div class="ops-kpi-val">' + escapeHtml(lakeStatus) + '</div></div>' +
              '<div class="ops-kpi is-open ops-kpi-clickable" data-open-green="onsen"><div class="ops-kpi-top"><span>' + escapeHtml(isJa ? "日帰り温泉" : "Hot Springs") + '</span>' + uiIcon("sun", 15) + '</div><div class="ops-kpi-val">' + escapeHtml(isJa ? "タングラム他" : "Tangram+") + '</div></div>' +
            "</div>" +
            '<div class="totals-row">' +
              '<div class="total-cell">' +
                '<span class="total-label">' + uiIcon("wind", 13) + escapeHtml(isJa ? "湖面の風" : "Lake Wind") + "</span>" +
                '<span class="total-val num">' + fmtWindNum(lakeWind) + '<span style="font-size:0.86rem;font-weight:600;"> ' + windUnit() + "</span></span>" +
                '<span class="total-sub">' + escapeHtml(cardinalLabel(base.current.windCardinal)) + "</span>" +
              "</div>" +
              '<div class="total-cell">' +
                '<span class="total-label">' + uiIcon("sun", 13) + escapeHtml(isJa ? "日の出" : "Sunrise") + "</span>" +
                '<span class="total-val num">' + sun.sunrise + "</span>" +
                '<span class="total-sub">JST</span>' +
              "</div>" +
              '<div class="total-cell">' +
                '<span class="total-label">' + uiIcon("moon", 13) + escapeHtml(isJa ? "日の入" : "Sunset") + "</span>" +
                '<span class="total-val num">' + sun.sunset + "</span>" +
                '<span class="total-sub">JST</span>' +
              "</div>" +
            "</div>" +
            '<div class="vibe-strip">' +
              '<span class="vibe-badge">' + uiIcon("sun", 13) + " " + escapeHtml(lakeVibeLabel) + "</span>" +
              '<div class="powder-gauge">' +
                '<div class="powder-gauge-track"><div class="powder-gauge-fill" style="width:' + lakeCalmPct + '%;background:linear-gradient(90deg,#38bdf8 0%,#2dd4bf 60%,#fde047 100%);"></div></div>' +
                '<span class="powder-gauge-label">' + escapeHtml(isJa ? "凪度" : "Calm") + "</span>" +
              "</div>" +
            "</div>" +
          "</article>";

        homeGrid.querySelectorAll("[data-green-band]").forEach((card) => {
          card.addEventListener("click", () => {
            state.selectedGreenTripId = null;
            state.selectedBand = card.getAttribute("data-green-band");
            state.selectedResortId = "tangram";
            renderHomeMountains();
            renderAreaTable();
            renderDetailForecast();
          });
        });
        homeGrid.querySelectorAll("[data-open-green]").forEach((el) => {
          el.addEventListener("click", (e) => {
            e.stopPropagation();
            state.greenActivityFilter = el.getAttribute("data-open-green") || "all";
            setActiveTab("ops");
            renderOpsPanel();
          });
        });
        return;
      }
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
              escapeHtml(t.trails) +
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
              (ops.reportedSnowDepthCm !== null ? fmtDepth(ops.reportedSnowDepthCm) : "—") +
              "</div>" +
              '<div class="ops-kpi-sub">' +
              escapeHtml(snowQualText || t.liveOps) +
              "</div>" +
              "</div>" +
              "</div>"
            : "";

          const powderVibe = (() => {
            if (s72 >= 55 || s24 >= 25) {
              return {
                pct: 96,
                label: isJa ? "腰パウダー級・マダパウ祭り" : "Waist-Deep Madapow",
                tier: isJa ? "3日間 " + fmtSnow(s72) : "Waist-Deep",
              };
            }
            if (s72 >= 30 || s24 >= 12) {
              return {
                pct: 74,
                label: isJa ? "膝パウダー級・ツリーラン日和" : "Knee-Deep Powder",
                tier: isJa ? "膝上レベル" : "Knee-Deep",
              };
            }
            if (s72 >= 12 || s24 >= 5) {
              return {
                pct: 48,
                label: isJa ? "ブーツトップ新雪・快適クルーズ" : "Boot-Top Fresh Snow",
                tier: isJa ? "ブーツ丈" : "Boot-Top",
              };
            }
            if (mid.current.condition === "Bluebird" || mid.current.condition === "Partly Cloudy") {
              return {
                pct: 26,
                label: isJa ? "快晴コーデュロイ・絶景日和" : "Bluebird Corduroy",
                tier: isJa ? "圧雪ベスト" : "Cruiser",
              };
            }
            return {
              pct: 20,
              label: isJa ? "穏やかなゲレンデ＆温泉日和" : "Mellow Slopes & Onsen",
              tier: isJa ? "まったり" : "Chill Day",
            };
          })();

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
            fmtElevRange(base.elevationM, top.elevationM) +
            "</span>" +
            "</div>" +
            '<div class="mp-hero-weather">' +
            weatherIcon(mid.current.condition, 40) +
            '<div class="mp-hero-temp-col">' +
            '<span class="mp-hero-temp num">' +
            fmtTemp(mid.current.tempC) +
            "</span>" +
            '<span class="mp-hero-cond">' +
            escapeHtml(condLabel(mid.current.condition)) +
            ' <span class="num" style="opacity:0.75;">· ' +
            fmtTemp(top.current.tempC) +
            "/" +
            fmtTemp(base.current.tempC) +
            "</span></span>" +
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
            '<span style="font-size:0.86rem;font-weight:600;"> ' + snowUnit() + "</span></span>" +
            '<span class="total-sub num">' +
            escapeHtml(t.top) +
            " " +
            fmtSnow(top24) +
            "</span>" +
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
            '<span style="font-size:0.86rem;font-weight:600;"> ' + snowUnit() + "</span></span>" +
            '<span class="total-sub num">' +
            escapeHtml(t.mid) +
            " " +
            fmtElev(mid.elevationM) +
            "</span>" +
            "</div>" +
            '<div class="total-cell">' +
            '<span class="total-label">' +
            uiIcon("snowflake", 13) +
            escapeHtml(t.next7d) +
            "</span>" +
            '<span class="total-val num">' +
            fmtCm(s7d) +
            '<span style="font-size:0.86rem;font-weight:600;"> ' + snowUnit() + "</span></span>" +
            '<span class="total-sub num">' +
            escapeHtml(state.slrMode === "madapow" ? t.slrMadapow : t.slrBase) +
            "</span>" +
            "</div>" +
            "</div>" +
            '<div class="vibe-strip">' +
              '<span class="vibe-badge">' + uiIcon("snowflake", 13) + " " + escapeHtml(powderVibe.label) + "</span>" +
              '<div style="display:flex;align-items:center;gap:8px;flex:1 1 auto;justify-content:flex-end;">' +
                '<div class="powder-gauge" title="' + escapeHtml(isJa ? "72時間積雪ポテンシャル" : "72-hour fresh powder potential") + '">' +
                  '<div class="powder-gauge-track"><div class="powder-gauge-fill" style="width:' + powderVibe.pct + '%;"></div></div>' +
                  '<span class="powder-gauge-label">' + escapeHtml(powderVibe.tier) + "</span>" +
                "</div>" +
                (!snowToBase
                  ? '<span class="green-tag family num" title="' + escapeHtml(t.snowAboveElev(snowLine)) + '">' +
                      uiIcon("raindrop", 11) +
                      escapeHtml((isJa ? "雪線 " : "Snow >") + fmtElevCompact(snowLine)) +
                    "</span>"
                  : "") +
              "</div>" +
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

      const isGreen = isGreenSeason();
      const isJa = state.lang === "ja";
      const availableBands = isGreen ? ["mid", "base"] : ["top", "mid", "base"];
      if (!isGreen && rf.bands.custom) availableBands.push("custom");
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
          ? "JMA MSM 5km: " + fmtSnow(mc.byModelMidElevation.jma_msm.next24hSnowCm)
          : "",
        mc.byModelMidElevation.ecmwf.available
          ? "ECMWF: " + fmtSnow(mc.byModelMidElevation.ecmwf.next24hSnowCm)
          : "",
        mc.byModelMidElevation.gfs.available
          ? "GFS: " + fmtSnow(mc.byModelMidElevation.gfs.next24hSnowCm)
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

      const activeGreenTrip = isGreen && state.selectedGreenTripId
        ? GREEN_SEASON_DATA.dayTrips.find((dt) => dt.id === state.selectedGreenTripId) || null
        : null;
      const bandLabelMap = isGreen
        ? activeGreenTrip
          ? { mid: isJa ? "高原" : "Highland", base: isJa ? "エリア標高" : "Base / Valley" }
          : { mid: isJa ? "斑尾・タングラム" : "Mt. Madarao", base: isJa ? "野尻湖" : "Lake Nojiri" }
        : { top: t.top, mid: t.mid, base: t.base, custom: t.custom };
      const bandButtons = availableBands
        .map((key) => {
          const b = rf.bands[key];
          const displayElev =
            isGreen && !activeGreenTrip && key === "base"
              ? 654
              : isGreen && activeGreenTrip && key === activeGreenTrip.weatherBand
              ? activeGreenTrip.elevationM
              : b.elevationM;
          return (
            '<button type="button" data-band="' +
            key +
            '" aria-pressed="' +
            String(key === state.selectedBand) +
            '">' +
            escapeHtml(bandLabelMap[key] || b.label) +
            " " +
            fmtElevCompact(displayElev) +
            "</button>"
          );
        })
        .join("");

      const dayHeaders = expandedColsByDay
        .map(({ day: d, isExpanded, slots }) => {
          const dSnow = snowVal(d, "snowCm");
          const dRain = d.rainMm || 0;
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
            (isGreen
              ? dRain >= 1
                ? '<span class="num" style="color:var(--rain);">' + fmtRainVal(dRain) + " " + rainUnit() + "</span>"
                : ""
              : dSnow >= 1
              ? '<span class="num" style="color:var(--snow-deep);">' + fmtSnow(dSnow) + "</span>"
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

      const hasAnyRain = isGreen || allPeriods.some((p) => p.rainMm >= 0.5);
      const rainLabelDyn = isJa ? "降雨量 (" + rainUnit() + ")" : "Rain (" + rainUnit() + ")";
      const snowLabelDyn = isJa ? "降雪量 (" + snowUnit() + ")" : "Snow (" + snowUnit() + ")";
      const windLabelDyn = isJa ? "風速 (" + windUnit() + ")" : "Wind (" + windUnit() + ")";
      const rainRow = hasAnyRain
        ? '<tr><td class="row-label"><span class="row-label-inner">' +
          uiIcon("raindrop", 14) +
          escapeHtml(rainLabelDyn) +
          "</span></td>" +
          allPeriods
            .map(
              (p) =>
                '<td class="num ' +
                (p.isDayEnd ? "day-end" : "") +
                '">' +
                (p.rainMm >= 0.5
                  ? '<span class="rain-num">' + uiIcon("raindrop", 12) + fmtRainNum(p.rainMm) + "</span>"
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
            fmtTemp(p.tempMaxC, true) +
            '</strong><div style="font-size:0.72rem;color:var(--ink-muted);">' +
            fmtTemp(p.tempMinC, true) +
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
            fmtWindNum(p.windAvgKmh) +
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
      const isNonHome = isGreen ? Boolean(activeGreenTrip) : rf.resort.group !== "home";
      const detailTitleText = isGreen
        ? activeGreenTrip
          ? isJa ? activeGreenTrip.nameJa : activeGreenTrip.nameEn
          : state.selectedBand === "base"
          ? isJa ? "野尻湖・湖畔エリア" : "Lake Nojiri & Valley"
          : isJa ? "タングラム・斑尾山" : "Tangram & Mt. Madarao"
        : resortPrimaryName(rf.resort, true);
      const detailPrefText = isGreen && activeGreenTrip
        ? isJa ? activeGreenTrip.prefectureJa : activeGreenTrip.prefectureEn
        : prefLabel(rf.resort.prefecture);
      panel.innerHTML =
        '<div class="section-head">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        (isNonHome
          ? '<button type="button" class="btn" id="back-tangram-btn">&larr; ' +
            escapeHtml(isGreen ? (isJa ? "タングラム・斑尾" : "Tangram & Madarao") : t.backToTangram) +
            "</button>"
          : "") +
        "<h3>" +
        escapeHtml(detailTitleText) +
        ' <span class="region-pill">' +
        escapeHtml(detailPrefText) +
        "</span></h3>" +
        '<div class="segmented" role="group" aria-label="Elevation band">' +
        bandButtons +
        "</div>" +
        '<span style="font-size:0.75rem;color:var(--ink-muted);">' +
        escapeHtml(t.tapDayHint) +
        "</span>" +
        "</div>" +
        '<div class="model-strip">' +
        (isGreen ? "" : slrToggleHtml) +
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
        (isGreen ? "" : '<tr><td class="row-label"><span class="row-label-inner">' + uiIcon("snowflake", 14) + escapeHtml(snowLabelDyn) + "</span></td>" + snowRow + "</tr>") +
        rainRow +
        '<tr><td class="row-label"><span class="row-label-inner">' + uiIcon("temp", 14) + escapeHtml(t.rowTemp + " (°" + state.tempUnit + ")") + "</span></td>" + tempRow + "</tr>" +
        '<tr><td class="row-label"><span class="row-label-inner">' + uiIcon("wind", 14) + escapeHtml(windLabelDyn) + "</span></td>" + windRow + "</tr>" +
        "</tbody>" +
        "</table>" +
        "</div>";

      const backBtn = document.getElementById("back-tangram-btn");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          state.selectedGreenTripId = null;
          state.selectedBand = "mid";
          selectResort("tangram", false);
        });
      }

      panel.querySelectorAll("[data-band]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedBand = btn.getAttribute("data-band");
          renderHomeMountains();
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

    function renderWinterActivitiesPanel() {
      const panel = document.getElementById("activities-panel");
      if (!panel) return;
      if (isGreenSeason()) {
        panel.innerHTML = "";
        return;
      }
      const isJa = state.lang === "ja";
      const activeCat = state.winterActivityFilter || "all";
      const cats = [
        ["all", isJa ? "すべて" : "All"],
        ["onsen", isJa ? "温泉" : "Onsen"],
        ["dining", isJa ? "グルメ・アプレ" : "Dining & Après"],
        ["snow", isJa ? "スノーシュー・モービル" : "Snow Tours"],
        ["family", isJa ? "雪遊び・釣り" : "Family & Fishing"],
        ["culture", isJa ? "観光・名所" : "Culture & Sights"],
      ];
      const catNames = Object.fromEntries(cats);
      const items = WINTER_ACTIVITIES.filter(
        (a) => activeCat === "all" || a.category === activeCat
      );

      const renderWinterCard = (a) =>
        '<article class="green-activity-card ' +
        (a.featured ? "featured " : "") +
        (a.id === state.spotlightWinterActId ? "spotlight" : "") +
        '" data-act-card="' + a.id + '">' +
        '<div class="green-activity-head">' +
        "<div>" +
        '<div class="green-activity-title">' + escapeHtml(isJa ? a.nameJa : a.nameEn) + "</div>" +
        '<div class="green-activity-sub">' + escapeHtml((isJa ? a.areaJa : a.areaEn) + " · " + (isJa ? a.travelJa : a.travelEn)) + "</div>" +
        "</div>" +
        '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end;">' +
        (a.featured ? '<span class="fav-badge">&#9733; ' + escapeHtml(isJa ? "おすすめ" : "Favorite") + "</span>" : "") +
        '<span class="green-tag ' + a.category + '">' + escapeHtml(catNames[a.category] || a.category) + "</span>" +
        "</div>" +
        "</div>" +
        '<div class="green-activity-body">' + escapeHtml(isJa ? a.highlightsJa : a.highlightsEn) + "</div>" +
        ((isJa ? a.houseNoteJa : a.houseNoteEn)
          ? '<div class="house-note-quote">&#8220;' + escapeHtml(isJa ? a.houseNoteJa : a.houseNoteEn) + "&#8221;</div>"
          : "") +
        '<div class="green-activity-meta">' +
        '<span class="green-tag">' + escapeHtml(isJa ? a.seasonJa : a.seasonEn) + "</span>" +
        '<span class="green-tag num">' + escapeHtml(isJa ? a.hoursJa : a.hoursEn) + "</span>" +
        '<span class="card-qr-cue">' + uiIcon("qr", 12) + escapeHtml(isJa ? "地図QR ›" : "Maps QR ›") + "</span>" +
        "</div>" +
        "</article>";

      const winterCardsHtml =
        activeCat === "dining"
          ? getDiningLocationGroups(isJa)
              .map((grp) => {
                const grpItems = items.filter((a) => (a.diningGroup || "regional") === grp.key);
                if (!grpItems.length) return "";
                return (
                  '<div class="dining-group-head">' +
                    '<span class="dining-group-title">' + escapeHtml(grp.title) + ' <span style="font-family:var(--font-sans);font-size:0.78rem;color:var(--ink-muted);font-weight:600;">(' + grpItems.length + ")</span></span>" +
                    '<span class="dining-group-sub">' + escapeHtml(grp.sub) + "</span>" +
                  "</div>" +
                  grpItems.map(renderWinterCard).join("")
                );
              })
              .join("")
          : items.map(renderWinterCard).join("");

      panel.innerHTML =
        '<div class="section-head">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        "<h3>" + escapeHtml(isJa ? "冬のアクティビティ・温泉＆ダイニング" : "Off-Slope Activities, Onsen & Dining") + "</h3>" +
        '<span class="region-pill">' + escapeHtml(isJa ? "スキー以外の楽しみ方" : "Beyond the Slopes") + "</span>" +
        '<button type="button" class="surprise-btn" id="winter-surprise-btn">&#10022; ' + escapeHtml(isJa ? "おすすめをランダム提案" : "Pick an Adventure") + "</button>" +
        "</div>" +
        '<div class="segmented" role="group" aria-label="Filter winter activities">' +
        cats
          .map(
            ([k, lbl]) => {
              const cnt = k === "all"
                ? WINTER_ACTIVITIES.length
                : WINTER_ACTIVITIES.filter((a) => a.category === k).length;
              return (
                '<button type="button" data-winter-act="' +
                k +
                '" aria-pressed="' +
                String(activeCat === k) +
                '">' +
                escapeHtml(lbl) +
                ' <span style="opacity:0.72;font-weight:500;">(' + cnt + ")</span>" +
                "</button>"
              );
            }
          )
          .join("") +
        "</div>" +
        "</div>" +
        '<div class="green-activity-grid">' +
        winterCardsHtml +
        "</div>" +
        renderMapsTipBarHtml();

      panel.querySelectorAll("[data-act-card]").forEach((card) => {
        card.addEventListener("click", () => {
          const id = card.getAttribute("data-act-card");
          const a = WINTER_ACTIVITIES.find((it) => it.id === id);
          if (!a) return;
          openPlaceDirectionsModal({
            title: isJa ? a.nameJa : a.nameEn,
            sub: (isJa ? a.areaJa : a.areaEn) + " · " + (isJa ? a.travelJa : a.travelEn),
            hours: isJa ? a.hoursJa : a.hoursEn,
            mapsUrl: a.mapsUrl,
          });
        });
      });

      const winterSurpriseBtn = document.getElementById("winter-surprise-btn");
      if (winterSurpriseBtn && items.length > 0) {
        winterSurpriseBtn.addEventListener("click", () => {
          const pool = items.length > 1 ? items.filter((it) => it.id !== state.spotlightWinterActId) : items;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          state.spotlightWinterActId = pick.id;
          renderWinterActivitiesPanel();
          const card = panel.querySelector('[data-act-card="' + pick.id + '"]');
          if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }

      panel.querySelectorAll("[data-winter-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.winterActivityFilter = btn.getAttribute("data-winter-act") || "all";
          state.spotlightWinterActId = null;
          renderWinterActivitiesPanel();
        });
      });
    }

    function renderOpsPanel() {
      const panel = document.getElementById("ops-panel");
      const t = tr();
      const isJa = state.lang === "ja";

      if (isGreenSeason()) {
        const activeCat = state.greenActivityFilter || "all";
        const cats = [
          ["all", isJa ? "すべて" : "All"],
          ["fishing", isJa ? "釣り" : "Fishing"],
          ["hiking", isJa ? "ハイキング" : "Hiking"],
          ["cycling", isJa ? "サイクリング" : "Cycling"],
          ["dining", isJa ? "グルメ・カフェ" : "Dining & Cafés"],
          ["activity", isJa ? "湖・ゴルフ・体験" : "Lake & Golf"],
          ["onsen", isJa ? "温泉" : "Onsen"],
        ];
        const catNames = Object.fromEntries(cats);
        const items = GREEN_SEASON_DATA.activities.filter(
          (a) => activeCat === "all" || a.category === activeCat
        );
        const renderGreenCard = (a) =>
          '<article class="green-activity-card ' +
          (a.featured ? "featured " : "") +
          (a.id === state.spotlightGreenActId ? "spotlight" : "") +
          '" data-act-card="' + a.id + '">' +
          '<div class="green-activity-head">' +
          "<div>" +
          '<div class="green-activity-title">' + escapeHtml(isJa ? a.nameJa : a.nameEn) + "</div>" +
          '<div class="green-activity-sub">' + escapeHtml((isJa ? a.areaJa : a.areaEn) + " · " + (isJa ? a.travelJa : a.travelEn)) + "</div>" +
          "</div>" +
          '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end;">' +
          (a.featured ? '<span class="fav-badge">&#9733; ' + escapeHtml(isJa ? "おすすめ" : "Favorite") + "</span>" : "") +
          '<span class="green-tag ' + a.category + '">' + escapeHtml(catNames[a.category] || a.category) + "</span>" +
          "</div>" +
          "</div>" +
          '<div class="green-activity-body">' + escapeHtml(isJa ? a.highlightsJa : a.highlightsEn) + "</div>" +
          ((isJa ? a.houseNoteJa : a.houseNoteEn)
            ? '<div class="house-note-quote">&#8220;' + escapeHtml(isJa ? a.houseNoteJa : a.houseNoteEn) + "&#8221;</div>"
            : "") +
          '<div class="green-activity-meta">' +
          '<span class="green-tag">' + escapeHtml(isJa ? a.seasonJa : a.seasonEn) + "</span>" +
          '<span class="green-tag num">' + escapeHtml(isJa ? a.hoursJa : a.hoursEn) + "</span>" +
          '<span class="card-qr-cue">' + uiIcon("qr", 12) + escapeHtml(isJa ? "地図QR ›" : "Maps QR ›") + "</span>" +
          "</div>" +
          "</article>";

        const greenCardsHtml =
          activeCat === "dining"
            ? getDiningLocationGroups(isJa)
                .map((grp) => {
                  const grpItems = items.filter((a) => (a.diningGroup || "regional") === grp.key);
                  if (!grpItems.length) return "";
                  return (
                    '<div class="dining-group-head">' +
                      '<span class="dining-group-title">' + escapeHtml(grp.title) + ' <span style="font-family:var(--font-sans);font-size:0.78rem;color:var(--ink-muted);font-weight:600;">(' + grpItems.length + ")</span></span>" +
                      '<span class="dining-group-sub">' + escapeHtml(grp.sub) + "</span>" +
                    "</div>" +
                    grpItems.map(renderGreenCard).join("")
                  );
                })
                .join("")
            : items.map(renderGreenCard).join("");

        panel.innerHTML =
          '<div class="section-head">' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
          "<h3>" + escapeHtml(isJa ? "周辺アウトドア＆アクティビティ" : "Local Outdoor Activities & Hours") + "</h3>" +
          '<span class="region-pill">' + escapeHtml(isJa ? "Shiki Enclave 周辺" : "Around Shiki Enclave") + "</span>" +
          '<button type="button" class="surprise-btn" id="green-surprise-btn">&#10022; ' + escapeHtml(isJa ? "おすすめをランダム提案" : "Pick an Adventure") + "</button>" +
          "</div>" +
          '<div class="segmented" role="group" aria-label="Filter green activities">' +
          cats
            .map(
              ([k, lbl]) => {
                const cnt = k === "all"
                  ? GREEN_SEASON_DATA.activities.length
                  : GREEN_SEASON_DATA.activities.filter((a) => a.category === k).length;
                return (
                  '<button type="button" data-green-act="' +
                  k +
                  '" aria-pressed="' +
                  String(activeCat === k) +
                  '">' +
                  escapeHtml(lbl) +
                  ' <span style="opacity:0.72;font-weight:500;">(' + cnt + ")</span>" +
                  "</button>"
                );
              }
            )
            .join("") +
          "</div>" +
          "</div>" +
          '<div class="green-activity-grid">' +
          greenCardsHtml +
          "</div>" +
          renderMapsTipBarHtml();

        panel.querySelectorAll("[data-act-card]").forEach((card) => {
          card.addEventListener("click", () => {
            const id = card.getAttribute("data-act-card");
            const a = GREEN_SEASON_DATA.activities.find((it) => it.id === id);
            if (!a) return;
            openPlaceDirectionsModal({
              title: isJa ? a.nameJa : a.nameEn,
              sub: (isJa ? a.areaJa : a.areaEn) + " · " + (isJa ? a.travelJa : a.travelEn),
              hours: isJa ? a.hoursJa : a.hoursEn,
              mapsUrl: a.mapsUrl,
            });
          });
        });

        const greenSurpriseBtn = document.getElementById("green-surprise-btn");
        if (greenSurpriseBtn && items.length > 0) {
          greenSurpriseBtn.addEventListener("click", () => {
            const pool = items.length > 1 ? items.filter((it) => it.id !== state.spotlightGreenActId) : items;
            const pick = pool[Math.floor(Math.random() * pool.length)];
            state.spotlightGreenActId = pick.id;
            renderOpsPanel();
            const card = panel.querySelector('[data-act-card="' + pick.id + '"]');
            if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
          });
        }

        panel.querySelectorAll("[data-green-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.greenActivityFilter = btn.getAttribute("data-green-act") || "all";
            state.spotlightGreenActId = null;
            renderOpsPanel();
          });
        });
        return;
      }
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
              ["groomed", t.filterGroomed],
              ["ungroomed", t.filterUngroomed],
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
            fmtDepth(ops.reportedSnowDepthCm) +
            "</span>"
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
      const isJa = state.lang === "ja";

      if (isGreenSeason()) {
        const summaries = state.data.summaries;
        const tbody = document.getElementById("area-tbody");
        const countLabel = document.getElementById("resort-count-label");
        countLabel.textContent = isJa
          ? "全 " + GREEN_SEASON_DATA.dayTrips.length + " スポット · タップで6日間天気を表示"
          : GREEN_SEASON_DATA.dayTrips.length + " destinations · Tap any row for 6-day weather";
        const tagLabels = {
          fishing: isJa ? "釣り" : "Fishing",
          hiking: isJa ? "ハイク" : "Hiking",
          cycling: isJa ? "自転車" : "Cycling",
          activity: isJa ? "観光" : "Explore",
          onsen: isJa ? "温泉" : "Onsen",
        };
        tbody.innerHTML = GREEN_SEASON_DATA.dayTrips
          .map((trip) => {
            const rf = summaries.find((r) => r.resort.id === trip.weatherResortId) || summaries[0];
            const b = rf.bands[trip.weatherBand] || rf.bands.base;
            const rain24 = b.totals?.next24hRainMm ?? 0;
            const wind = Math.round(b.current.windKmh || 0);
            return (
              '<tr data-green-trip="' +
              trip.id +
              '" class="' +
              (trip.id === state.selectedGreenTripId ? "selected" : "") +
              '">' +
              "<td>" +
              '<div class="resort-cell-name">' + escapeHtml(isJa ? trip.nameJa : trip.nameEn) + "</div>" +
              '<div class="resort-cell-meta">' + escapeHtml(isJa ? trip.summaryJa : trip.summaryEn) + "</div>" +
              "</td>" +
              '<td class="num-col num">' + trip.driveMinutes + " " + escapeHtml(t.minShort) + "</td>" +
              '<td class="num-col num"><strong>' + fmtTemp(b.current.tempC) + "</strong></td>" +
              '<td class="num-col num">' + fmtRainVal(rain24) + " " + rainUnit() + "</td>" +
              '<td class="num-col num">' + fmtWind(wind) + "</td>" +
              "<td>" +
              trip.tags
                .map((tg) => '<span class="green-tag ' + tg + '" style="margin-right:4px;">' + escapeHtml(tagLabels[tg] || tg) + "</span>")
                .join("") +
              "</td>" +
              '<td><span class="' + badgeClass(b.current.condition) + '">' + escapeHtml(condLabel(b.current.condition, true)) + "</span></td>" +
              "</tr>"
            );
          })
          .join("");
        tbody.querySelectorAll("tr[data-green-trip]").forEach((row) => {
          row.addEventListener("click", () => {
            const tripId = row.getAttribute("data-green-trip");
            const trip = GREEN_SEASON_DATA.dayTrips.find((dt) => dt.id === tripId);
            if (!trip) return;
            state.selectedGreenTripId = trip.id;
            state.selectedBand = trip.weatherBand || "base";
            setActiveTab("forecast");
            selectResort(trip.weatherResortId, true);
          });
        });
        return;
      }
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
      } else {
        const homeOrder = (id) => (id === "tangram" ? 0 : id === "madarao" ? 1 : 2);
        list = [...list].sort((a, b) => homeOrder(a.resort.id) - homeOrder(b.resort.id));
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
            fmtElevRange(base.elevationM, top.elevationM) +
            "</div>" +
            "</td>" +
            '<td class="num-col num"><span class="snow-pill ' +
            (s24 >= 10 ? "strong" : "") +
            '">' +
            fmtSnow(s24) +
            "</span></td>" +
            '<td class="num-col num"><span class="snow-pill ' +
            (s72 >= 25 ? "strong" : "") +
            '">' +
            fmtSnow(s72) +
            "</span></td>" +
            '<td class="num-col num">' +
            fmtSnow(s7d) +
            "</td>" +
            '<td class="num-col num">' +
            fmtTemp(top.current.tempC) +
            " / " +
            fmtTemp(base.current.tempC) +
            "</td>" +
            '<td class="num-col num">' +
            fmtElev(mid.current.snowLineM) +
            "</td>" +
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
          const green = isGreenSeason();
          const depth = green
            ? st.windKmh !== null
              ? fmtWind(st.windKmh)
              : "n/a"
            : st.snowDepthCm !== null
            ? fmtDepth(st.snowDepthCm)
            : "n/a";
          const delta = green
            ? st.precip1hMm !== null && st.precip1hMm > 0
              ? fmtRainVal(st.precip1hMm) + " " + rainUnit() + "/h"
              : isJa ? "風速" : "Wind"
            : st.snow24hCm !== null && st.snow24hCm > 0
            ? "+" + fmtSnow(st.snow24hCm) + " / 24h"
            : st.snow6hCm !== null && st.snow6hCm > 0
            ? "+" + fmtSnow(st.snow6hCm) + " / 6h"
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
            fmtElev(st.elevationM) +
            "</div>" +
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

    // =========================================================================
    // COZY FIRESIDE HEARTH MODE (Kuma-chan Sitting by the Chalet Fireplace)
    // =========================================================================
    const hearthOverlayEl = document.getElementById("hearth-overlay");
    let hearthOpen = false;
    let hearthLastOpenedAt = 0;

    function renderHearthScene() {
      const mount = document.getElementById("hearth-scene-mount");
      if (!mount) return;
      const green = isGreenSeason();
      const tag = green ? "green" : "winter";
      if (mount.dataset.season === tag) return;
      mount.dataset.season = tag;

      const leftWinParticles = green
        ? [
            [72, 184, 4.8, -1.0], [126, 212, 5.5, -2.6], [192, 176, 5.0, -0.4],
            [258, 224, 5.9, -3.4], [308, 192, 4.7, -1.8],
          ]
            .map(([cx, cy, dur, del]) =>
              '<circle cx="' + cx + '" cy="' + cy + '" r="2.4" fill="#fef08a" opacity="0.8" class="hearth-ember" style="--edur:' + dur + "s;--edel:" + del + 's;--edrift:8px;"/>'
            )
            .join("")
        : [
            [56, 134, 6.2, -0.6, 2.0], [98, 130, 7.6, -3.1, 1.7], [142, 134, 5.9, -1.9, 2.3],
            [188, 128, 6.9, -4.4, 1.8], [236, 134, 7.2, -2.5, 2.2], [284, 130, 6.1, -5.0, 1.8],
            [322, 134, 7.8, -1.3, 1.6], [120, 132, 8.2, -3.9, 1.5], [262, 132, 6.6, -0.8, 2.0],
          ]
            .map(([cx, cy, dur, del, r]) =>
              '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eef7ff" class="hearth-win-flake" style="--wdur:' + dur + "s;--wdel:" + del + 's;"/>'
            )
            .join("");

      const rightWinParticles = green
        ? [
            [768, 190, 5.2, -1.4], [824, 218, 4.9, -3.1], [886, 180, 5.6, -0.7],
          ]
            .map(([cx, cy, dur, del]) =>
              '<circle cx="' + cx + '" cy="' + cy + '" r="2.4" fill="#fef08a" opacity="0.8" class="hearth-ember" style="--edur:' + dur + "s;--edel:" + del + 's;--edrift:-8px;"/>'
            )
            .join("")
        : [
            [756, 132, 6.5, -1.1, 2.0], [798, 128, 7.4, -3.6, 1.8], [842, 134, 6.0, -2.2, 2.2],
            [884, 130, 7.1, -4.8, 1.7], [918, 132, 6.7, -0.5, 2.0],
          ]
            .map(([cx, cy, dur, del, r]) =>
              '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eef7ff" class="hearth-win-flake" style="--wdur:' + dur + "s;--wdel:" + del + 's;"/>'
            )
            .join("");

      // Subtle ceramic tile grid lines on the dark green corner hearth surround
      const greenTileLines =
        '<g stroke="rgba(220,235,220,0.09)" stroke-width="1">' +
          '<line x1="362" y1="262" x2="618" y2="262"/>' +
          '<line x1="362" y1="296" x2="618" y2="296"/>' +
          '<line x1="362" y1="330" x2="618" y2="330"/>' +
          '<line x1="398" y1="228" x2="398" y2="372"/>' +
          '<line x1="436" y1="228" x2="436" y2="372"/>' +
          '<line x1="490" y1="228" x2="490" y2="372"/>' +
          '<line x1="544" y1="228" x2="544" y2="372"/>' +
          '<line x1="582" y1="228" x2="582" y2="372"/>' +
        "</g>";

      const embers = [
        [478, 336, 2.4, -0.3, -4], [488, 332, 2.9, -1.2, 5], [496, 338, 2.2, -1.9, -3], [484, 339, 2.7, -0.8, 4],
      ]
        .map(([cx, cy, dur, del, drift]) =>
          '<circle cx="' + cx + '" cy="' + cy + '" r="1.4" fill="#fde047" class="hearth-ember" style="--edur:' + dur + "s;--edel:" + del + "s;--edrift:" + drift + 'px;"/>'
        )
        .join("");

      const kumaWinterScarf = green
        ? '<path d="M 190,305 Q 224,316 254,302 L 258,314 Q 224,327 186,315 Z" fill="#4f7c62" opacity="0.92"/>'
        : '<g>' +
            '<path d="M 188,303 Q 224,315 256,301 L 260,315 Q 224,328 184,315 Z" fill="#9c382c"/>' +
            '<path d="M 198,307 L 200,317 M 212,310 L 213,320 M 228,310 L 227,320 M 242,307 L 240,317" stroke="#f0dfc2" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/>' +
            '<path d="M 234,312 L 246,334 L 233,337 L 226,316 Z" fill="#812c22"/>' +
          "</g>";

      const wifeAccent = green
        ? '<g transform="translate(766, 250)"><path d="M 0,4 Q 6,-4 13,-1 Q 7,6 0,4 Z" fill="#639a6e"/><circle cx="-1" cy="-1" r="3.4" fill="#fef08a"/><circle cx="-1" cy="-1" r="1.3" fill="#d97706"/></g>'
        : '<g transform="translate(764, 249)">' +
            '<circle cx="0" cy="0" r="6" fill="#be3b34"/>' +
            '<circle cx="-4" cy="2" r="4.2" fill="#d14b43"/>' +
            '<circle cx="3.5" cy="2.5" r="4" fill="#a83029"/>' +
            '<circle cx="0" cy="1" r="2.1" fill="#f7d782"/>' +
            '<path d="M 5,3 Q 11,1 13,6 Q 8,8 5,3 Z" fill="#3f6e4b"/>' +
          "</g>";

      mount.innerHTML =
        '<svg class="hearth-scene-svg" viewBox="0 0 960 468" role="img" aria-label="Shiki 4 living room with wood stove, moon lantern, and Kuma-chan and his wife relaxing in leather armchairs">' +
          "<defs>" +
            '<linearGradient id="hPlaster" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#dec39c"/>' +
              '<stop offset="55%" stop-color="#c4a279"/>' +
              '<stop offset="100%" stop-color="#8f6e49"/>' +
            "</linearGradient>" +
            '<linearGradient id="hCedar" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#6b4225"/>' +
              '<stop offset="50%" stop-color="#4a2b16"/>' +
              '<stop offset="100%" stop-color="#2b170a"/>' +
            "</linearGradient>" +
            '<linearGradient id="hOakFloor" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#9c6a3b"/>' +
              '<stop offset="45%" stop-color="#764b26"/>' +
              '<stop offset="100%" stop-color="#3c2310"/>' +
            "</linearGradient>" +
            '<radialGradient id="hMoonOrb" cx="44%" cy="38%" r="60%">' +
              '<stop offset="0%" stop-color="#fffef6"/>' +
              '<stop offset="46%" stop-color="#fbe1ad"/>' +
              '<stop offset="80%" stop-color="#dfad64"/>' +
              '<stop offset="100%" stop-color="#b87c38"/>' +
            "</radialGradient>" +
            '<radialGradient id="hMoonAura" cx="50%" cy="50%" r="50%">' +
              '<stop offset="0%" stop-color="rgba(255,222,150,0.52)"/>' +
              '<stop offset="52%" stop-color="rgba(235,172,88,0.16)"/>' +
              '<stop offset="100%" stop-color="rgba(235,172,88,0)"/>' +
            "</radialGradient>" +
            '<radialGradient id="hStoveGlow" cx="50%" cy="58%" r="58%">' +
              '<stop offset="0%" stop-color="rgba(255,168,64,0.62)"/>' +
              '<stop offset="45%" stop-color="rgba(234,120,38,0.22)"/>' +
              '<stop offset="100%" stop-color="rgba(234,120,38,0)"/>' +
            "</radialGradient>" +
            '<linearGradient id="hNightSky" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#0a1322"/>' +
              '<stop offset="100%" stop-color="#172740"/>' +
            "</linearGradient>" +
            '<linearGradient id="hGreenTile" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#182e24"/>' +
              '<stop offset="50%" stop-color="#213d2f"/>' +
              '<stop offset="100%" stop-color="#12231b"/>' +
            "</linearGradient>" +
            '<linearGradient id="hLeatherL" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#5a3622"/>' +
              '<stop offset="44%" stop-color="#3a2013"/>' +
              '<stop offset="100%" stop-color="#1d0f08"/>' +
            "</linearGradient>" +
            '<linearGradient id="hLeatherSeatL" x1="0.2" y1="0" x2="0.8" y2="1">' +
              '<stop offset="0%" stop-color="#653d26"/>' +
              '<stop offset="48%" stop-color="#3d2214"/>' +
              '<stop offset="100%" stop-color="#23120a"/>' +
            "</linearGradient>" +
            '<linearGradient id="hLeatherR" x1="1" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#5a3622"/>' +
              '<stop offset="44%" stop-color="#3a2013"/>' +
              '<stop offset="100%" stop-color="#1d0f08"/>' +
            "</linearGradient>" +
            '<linearGradient id="hLeatherSeatR" x1="0.8" y1="0" x2="0.2" y2="1">' +
              '<stop offset="0%" stop-color="#653d26"/>' +
              '<stop offset="48%" stop-color="#3d2214"/>' +
              '<stop offset="100%" stop-color="#23120a"/>' +
            "</linearGradient>" +
            '<radialGradient id="hFurWarmL" cx="62%" cy="38%" r="68%">' +
              '<stop offset="0%" stop-color="#ecc88c"/>' +
              '<stop offset="56%" stop-color="#c3955a"/>' +
              '<stop offset="100%" stop-color="#875f32"/>' +
            "</radialGradient>" +
            '<radialGradient id="hFurWarmR" cx="38%" cy="38%" r="68%">' +
              '<stop offset="0%" stop-color="#f0ce96"/>' +
              '<stop offset="56%" stop-color="#c99c62"/>' +
              '<stop offset="100%" stop-color="#8c6336"/>' +
            "</radialGradient>" +
            '<radialGradient id="hRoomVignette" cx="50%" cy="54%" r="64%">' +
              '<stop offset="0%" stop-color="rgba(0,0,0,0)"/>' +
              '<stop offset="68%" stop-color="rgba(16,10,6,0.08)"/>' +
              '<stop offset="100%" stop-color="rgba(14,8,4,0.44)"/>' +
            "</radialGradient>" +
            '<clipPath id="hFrameClip"><rect x="14" y="14" width="932" height="440" rx="20"/></clipPath>' +
            '<clipPath id="hWinLClip"><rect x="28" y="128" width="320" height="150" rx="3"/></clipPath>' +
            '<clipPath id="hWinRClip"><rect x="734" y="128" width="200" height="150" rx="3"/></clipPath>' +
            '<clipPath id="hStoveDoorClip"><path d="M 468,358 L 468,324 Q 468,306 488,306 Q 508,306 508,324 L 508,358 Z"/></clipPath>' +
          "</defs>" +

          '<g clip-path="url(#hFrameClip)">' +
            // 1. Warm Plaster Walls & Exposed Cedar Ceiling
            '<rect x="14" y="14" width="932" height="366" fill="url(#hPlaster)"/>' +
            // Signature vermilion-orange upper corner accent wall (straight from Shiki 4!)
            '<polygon points="484,54 716,24 716,102 484,102" fill="#ba3c22" opacity="0.92"/>' +
            // Timber ceiling vault & exposed rafters
            '<path d="M 14,14 L 946,14 L 946,96 L 690,46 L 478,76 L 14,104 Z" fill="#361f10"/>' +
            '<g stroke="#211107" stroke-width="2" opacity="0.68">' +
              '<line x1="88" y1="14" x2="112" y2="96"/><line x1="176" y1="14" x2="196" y2="92"/>' +
              '<line x1="264" y1="14" x2="282" y2="86"/><line x1="354" y1="14" x2="368" y2="82"/>' +
              '<line x1="592" y1="14" x2="584" y2="58"/><line x1="782" y1="14" x2="770" y2="66"/>' +
              '<line x1="868" y1="14" x2="854" y2="80"/>' +
            "</g>" +
            // Heavy exposed solid timber cross-beams cleanly anchored edge-to-edge
            '<polygon points="14,68 486,42 946,70 946,102 486,72 14,102" fill="url(#hCedar)"/>' +
            '<polygon points="270,104 612,14 666,14 334,104" fill="url(#hCedar)"/>' +
            '<line x1="276" y1="102" x2="618" y2="14" stroke="rgba(244,198,136,0.16)" stroke-width="1.6"/>' +
            '<rect x="14" y="102" width="932" height="16" fill="url(#hCedar)"/>' +
            // Vertical timber corner & wall posts
            '<rect x="352" y="114" width="16" height="266" fill="url(#hCedar)"/>' +
            '<rect x="614" y="106" width="16" height="274" fill="url(#hCedar)"/>' +
            '<rect x="716" y="106" width="16" height="274" fill="url(#hCedar)"/>' +

            // 2. Warm Honey-Oak Plank Floorboards
            '<rect x="14" y="370" width="932" height="86" fill="url(#hOakFloor)"/>' +
            '<g stroke="rgba(48,26,12,0.3)" stroke-width="1.2">' +
              '<line x1="14" y1="388" x2="946" y2="388"/>' +
              '<line x1="14" y1="408" x2="946" y2="408"/>' +
              '<line x1="14" y1="430" x2="946" y2="430"/>' +
              '<line x1="210" y1="370" x2="148" y2="454"/>' +
              '<line x1="398" y1="370" x2="366" y2="454"/>' +
              '<line x1="564" y1="370" x2="594" y2="454"/>' +
              '<line x1="746" y1="370" x2="808" y2="454"/>' +
            "</g>" +

            // 3. LEFT & RIGHT Wide Timber-Framed Chalet Windows (Snowy Nagano Night!)
            '<g>' +
              '<rect x="22" y="122" width="332" height="162" rx="4" fill="#3b2313"/>' +
              '<g clip-path="url(#hWinLClip)">' +
                '<rect x="28" y="128" width="320" height="150" fill="url(#hNightSky)"/>' +
                '<path d="M 28,242 L 96,204 L 166,226 L 238,194 L 314,224 L 350,210 L 350,280 L 28,280 Z" fill="' + (green ? "#172d25" : "#223650") + '"/>' +
                '<path d="M 28,256 Q 112,246 196,254 T 350,252 L 350,280 L 28,280 Z" fill="' + (green ? "#1d382d" : "#9db6d2") + '" opacity="0.52"/>' +
                '<polygon points="62,274 74,224 86,274" fill="#0d1826"/>' +
                '<polygon points="94,276 110,214 126,276" fill="#101e2e"/>' +
                '<polygon points="274,274 290,220 306,274" fill="#0d1826"/>' +
                // Soft warm reflection of the moon lantern in the dark glass pane (just like the real photo!)
                '<circle cx="242" cy="172" r="24" fill="#fae2b0" opacity="0.16"/>' +
                '<circle cx="242" cy="172" r="14" fill="#fff3d4" opacity="0.14"/>' +
                leftWinParticles +
              "</g>" +
              '<rect x="20" y="278" width="336" height="8" rx="2" fill="#5a361d"/>' +
            "</g>" +

            '<g>' +
              '<rect x="728" y="122" width="212" height="162" rx="4" fill="#3b2313"/>' +
              '<g clip-path="url(#hWinRClip)">' +
                '<rect x="734" y="128" width="200" height="150" fill="url(#hNightSky)"/>' +
                '<path d="M 734,244 L 804,208 L 876,228 L 936,200 L 936,280 L 734,280 Z" fill="' + (green ? "#172d25" : "#223650") + '"/>' +
                '<polygon points="764,274 778,222 792,274" fill="#0d1826"/>' +
                '<polygon points="888,274 902,218 916,274" fill="#0f1d2d"/>' +
                '<circle cx="822" cy="174" r="22" fill="#fae2b0" opacity="0.15"/>' +
                rightWinParticles +
              "</g>" +
              '<rect x="726" y="278" width="216" height="8" rx="2" fill="#5a361d"/>' +
            "</g>" +

            // 4. Iconic Vintage Vertical Wooden Japanese Signboard (right of wood stove, cleanly clear of sofa!)
            '<g transform="translate(646, 122)">' +
              '<polyline points="26,0 13,15 39,15 26,0" fill="none" stroke="#8a6c4c" stroke-width="1.3"/>' +
              '<rect x="6" y="14" width="40" height="154" rx="2" fill="#ba894d" opacity="0.96"/>' +
              '<rect x="6" y="14" width="40" height="154" rx="2" fill="none" stroke="#6c4822" stroke-width="1.5"/>' +
              '<line x1="15" y1="18" x2="15" y2="164" stroke="rgba(90,56,24,0.16)" stroke-width="1.1"/>' +
              '<line x1="36" y1="18" x2="36" y2="164" stroke="rgba(90,56,24,0.14)" stroke-width="1.1"/>' +
              '<g fill="none" stroke="#3c2614" stroke-width="2.5" stroke-linecap="round" opacity="0.82">' +
                '<path d="M 20,36 L 32,36 M 26,30 L 26,46 M 18,48 Q 26,43 34,48"/>' +
                '<path d="M 19,65 L 33,65 M 26,58 L 26,80 M 20,75 L 32,75"/>' +
                '<path d="M 21,95 Q 26,91 32,95 L 30,112 L 21,112 Z M 26,95 L 26,115"/>' +
                '<path d="M 19,130 L 33,130 M 21,140 L 31,140 M 26,125 L 26,150 M 20,151 L 33,148"/>' +
              "</g>" +
            "</g>" +

            // 5. CENTER CORNER: Dark Forest-Green Glazed Tile Hearth + Cast-Iron Wood Stove!
            '<g>' +
              // Green tiled corner walls & tiled hearth floor pad
              '<rect x="366" y="226" width="248" height="148" fill="url(#hGreenTile)"/>' +
              '<polygon points="366,374 614,374 590,398 390,398" fill="#13231b"/>' +
              greenTileLines +
              // Matte-black vertical stovepipe rising straight up behind the moon lantern
              '<rect x="478" y="102" width="20" height="180" fill="#1b1c1e"/>' +
              '<rect x="482" y="102" width="4" height="180" fill="rgba(255,220,175,0.12)"/>' +
              // Iron fireplace tool stand (left of stove)
              '<g stroke="#1b1b1c" stroke-width="2" stroke-linecap="round">' +
                '<line x1="398" y1="308" x2="398" y2="368"/>' +
                '<line x1="392" y1="316" x2="394" y2="364"/>' +
                '<line x1="404" y1="316" x2="402" y2="364"/>' +
                '<ellipse cx="398" cy="368" rx="11" ry="3.2" fill="#1d1e20" stroke="none"/>' +
              "</g>" +
              // Vintage wooden firewood crate (right of stove)
              '<g transform="translate(546, 304)">' +
                '<rect x="0" y="10" width="54" height="58" rx="2" fill="#9a5c2c"/>' +
                '<rect x="0" y="10" width="54" height="58" rx="2" fill="none" stroke="#4f2a10" stroke-width="1.5"/>' +
                '<line x1="4" y1="29" x2="50" y2="29" stroke="#5b3113" stroke-width="1.2"/>' +
                '<line x1="4" y1="48" x2="50" y2="48" stroke="#5b3113" stroke-width="1.2"/>' +
                '<circle cx="16" cy="9" r="6" fill="#ba8652"/><circle cx="30" cy="8" r="6.5" fill="#9d6b3b"/><circle cx="42" cy="10" r="5.5" fill="#ba8652"/>' +
              "</g>" +

              // Warm pulsing firelight cast from wood stove onto tiles & oak floor
              '<ellipse cx="488" cy="348" rx="220" ry="104" fill="url(#hStoveGlow)"/>' +

              // Classic Cast-Iron Wood Stove body
              '<rect x="444" y="280" width="88" height="90" rx="5" fill="#232422"/>' +
              '<rect x="439" y="276" width="98" height="9" rx="3" fill="#323430"/>' +
              '<line x1="444" y1="278" x2="532" y2="278" stroke="rgba(255,214,158,0.22)" stroke-width="1.4"/>' +
              '<rect x="441" y="366" width="94" height="8" rx="2" fill="#1b1c1a"/>' +
              '<rect x="448" y="372" width="7" height="10" rx="2" fill="#181918"/>' +
              '<rect x="521" y="372" width="7" height="10" rx="2" fill="#181918"/>' +

              // Steaming Cast-Iron Tetsubin Kettle resting on top of the wood stove (warm bronze highlight!)
              '<g transform="translate(472, 254)">' +
                '<path class="hearth-steam" style="--sdur:3.5s;--sdel:0s;" d="M 16,2 Q 11,-8 17,-18" fill="none" stroke="rgba(255,244,226,0.52)" stroke-width="1.8" stroke-linecap="round"/>' +
                '<path class="hearth-steam" style="--sdur:4.1s;--sdel:-1.6s;" d="M 23,3 Q 28,-7 22,-17" fill="none" stroke="rgba(255,244,226,0.42)" stroke-width="1.6" stroke-linecap="round"/>' +
                '<path d="M 5,18 Q 16,3 27,18" fill="none" stroke="#8b6b4d" stroke-width="2" stroke-linecap="round"/>' +
                '<path d="M 27,16 L 34,11" stroke="#6c523b" stroke-width="2.6" stroke-linecap="round"/>' +
                '<ellipse cx="16" cy="18" rx="13" ry="8" fill="#46372c" stroke="#785c44" stroke-width="1"/>' +
                '<ellipse cx="16" cy="13.5" rx="6.5" ry="2.2" fill="#5c4738"/>' +
                '<circle cx="16" cy="11.5" r="2" fill="#9c7a58"/>' +
              "</g>" +

              // Arched Wood-Stove Glass Firebox Door with Animated Crackling Wood Fire!
              '<path d="M 462,362 L 462,322 Q 462,300 488,300 Q 514,300 514,322 L 514,362 Z" fill="#171716" stroke="#45443e" stroke-width="2"/>' +
              '<g clip-path="url(#hStoveDoorClip)">' +
                '<rect x="466" y="304" width="44" height="56" fill="#2c1106"/>' +
                '<ellipse cx="488" cy="348" rx="22" ry="12" fill="#dc2626" opacity="0.65"/>' +
                '<path d="M 468,354 L 506,344 L 508,353 L 470,359 Z" fill="#2a160c"/>' +
                '<path class="hearth-flame-outer" d="M 472,354 C 469,336 478,322 486,312 C 490,322 496,316 500,310 C 507,324 510,338 504,354 Z" fill="#ea580c"/>' +
                '<path class="hearth-flame-mid" d="M 477,354 C 476,340 483,328 489,319 C 495,328 501,338 498,354 Z" fill="#f59e0b"/>' +
                '<path class="hearth-flame-core" d="M 482,354 C 482,344 486,336 490,329 C 494,336 496,344 494,354 Z" fill="#fef08a"/>' +
                embers +
              "</g>" +
            "</g>" +

            // 6. OVERHEAD CENTER: Glowing Full-Moon Washi Paper Pendant Lantern!
            '<g>' +
              '<line x1="486" y1="74" x2="486" y2="108" stroke="#e4d2b4" stroke-width="1.5" opacity="0.85"/>' +
              '<circle cx="486" cy="154" r="122" fill="url(#hMoonAura)"/>' +
              '<circle cx="486" cy="154" r="48" fill="url(#hMoonOrb)"/>' +
              '<path d="M 454,136 Q 478,124 512,138" fill="none" stroke="rgba(255,250,235,0.34)" stroke-width="2.2" stroke-linecap="round"/>' +
              '<path d="M 446,158 Q 486,148 526,162" fill="none" stroke="rgba(182,124,58,0.2)" stroke-width="1.8" stroke-linecap="round"/>' +
              '<path d="M 458,178 Q 486,172 516,182" fill="none" stroke="rgba(182,124,58,0.18)" stroke-width="1.6" stroke-linecap="round"/>' +
            "</g>" +

            // 7. LOW WOODEN COFFEE TABLE with Sake Tokkuri & Cups (center foreground)
            '<g transform="translate(396, 378)">' +
              '<ellipse cx="92" cy="56" rx="88" ry="12" fill="rgba(14,8,4,0.45)"/>' +
              '<rect x="14" y="22" width="10" height="32" rx="2" fill="#3a1f10"/>' +
              '<rect x="160" y="22" width="10" height="32" rx="2" fill="#3a1f10"/>' +
              '<rect x="6" y="14" width="172" height="12" rx="3" fill="#6d3e1e"/>' +
              '<line x1="12" y1="17" x2="172" y2="17" stroke="rgba(255,214,158,0.28)" stroke-width="1.4"/>' +
              '<ellipse cx="96" cy="14" rx="44" ry="7" fill="#7c201a"/>' +
              '<ellipse cx="96" cy="13" rx="38" ry="5" fill="#9a2c24"/>' +
              '<path d="M 86,12 Q 84,3 88,-2 L 88,-6 L 94,-6 L 94,-2 Q 98,3 96,12 Z" fill="#f5eee2"/>' +
              '<rect x="104" y="4" width="9" height="8" rx="2" fill="#f5eee2"/>' +
              '<rect x="116" y="5" width="9" height="7" rx="2" fill="#f5eee2"/>' +
            "</g>" +

            // 8. LEFT PLUSH LEATHER ARMCHAIR + KUMA-CHAN (head, cozy shoulders & cocoa mug — no legs!)
            '<g>' +
              '<ellipse cx="192" cy="438" rx="146" ry="20" fill="rgba(12,7,4,0.52)"/>' +
              // Backrest with sculpted leather top highlight
              '<path d="M 52,272 Q 54,234 118,236 L 246,246 Q 282,250 286,288 L 284,386 L 54,378 Z" fill="url(#hLeatherL)"/>' +
              '<path d="M 66,244 Q 146,238 242,250" fill="none" stroke="rgba(244,196,136,0.2)" stroke-width="2" stroke-linecap="round"/>' +
              // Crimson kimono-silk accent cushion tucked beside Kuma-chan (just like the photo!)
              '<path d="M 106,274 Q 134,254 166,276 Q 178,308 158,334 Q 124,344 102,318 Q 92,294 106,274 Z" fill="#a82c22"/>' +
              '<path d="M 114,284 Q 136,274 156,286 M 112,302 Q 136,294 158,304" fill="none" stroke="rgba(244,204,132,0.44)" stroke-width="1.4"/>' +

              // KUMA-CHAN snuggled warmly into the left leather armchair
              '<g>' +
                '<ellipse cx="222" cy="336" rx="46" ry="42" fill="#5e432c"/>' +
                '<ellipse cx="222" cy="332" rx="42" ry="36" fill="url(#hFurWarmL)"/>' +
                '<circle cx="194" cy="246" r="12.5" fill="url(#hFurWarmL)"/>' +
                '<circle cx="195" cy="247" r="6" fill="#e8cfa6"/>' +
                '<circle cx="248" cy="246" r="12.5" fill="url(#hFurWarmL)"/>' +
                '<circle cx="247" cy="247" r="6" fill="#e8cfa6"/>' +
                '<ellipse cx="222" cy="272" rx="34" ry="30" fill="url(#hFurWarmL)"/>' +
                '<ellipse cx="231" cy="279" rx="14" ry="10.5" fill="#f5e7cf"/>' +
                '<ellipse cx="206" cy="277" rx="5.5" ry="3.2" fill="rgba(232,126,96,0.34)"/>' +
                '<ellipse cx="247" cy="277" rx="5" ry="3" fill="rgba(232,126,96,0.32)"/>' +
                '<g class="kuma-eye"><circle cx="215" cy="267" r="3.4" fill="#23160d"/><circle cx="216.2" cy="265.8" r="1.1" fill="#fff7e6"/></g>' +
                '<g class="kuma-eye"><circle cx="239" cy="267" r="3.4" fill="#23160d"/><circle cx="240.2" cy="265.8" r="1.1" fill="#fff7e6"/></g>' +
                '<ellipse cx="232" cy="274" rx="4.6" ry="3.2" fill="#23160d"/>' +
                '<path d="M 232,277 L 232,280.5 M 226.5,280.5 Q 232,285 237.5,280.5" fill="none" stroke="#23160d" stroke-width="1.6" stroke-linecap="round"/>' +
                kumaWinterScarf +
                '<g transform="translate(242, 314)">' +
                  '<path class="hearth-steam" style="--sdur:3.2s;--sdel:-0.2s;" d="M 10,-4 Q 6,-13 12,-20" fill="none" stroke="rgba(255,248,236,0.55)" stroke-width="1.7" stroke-linecap="round"/>' +
                  '<path class="hearth-steam" style="--sdur:3.8s;--sdel:-1.5s;" d="M 17,-3 Q 22,-12 16,-20" fill="none" stroke="rgba(255,248,236,0.46)" stroke-width="1.5" stroke-linecap="round"/>' +
                  '<rect x="3" y="0" width="23" height="22" rx="4" fill="#f3e8d4"/>' +
                  '<path d="M 26,5 Q 32,5 32,11 Q 32,17 26,17" fill="none" stroke="#f3e8d4" stroke-width="2.6" stroke-linecap="round"/>' +
                  '<ellipse cx="14.5" cy="2" rx="9.5" ry="2.5" fill="#5e3620"/>' +
                  '<line x1="6" y1="11" x2="23" y2="11" stroke="#c9a464" stroke-width="1.8"/>' +
                "</g>" +
                '<ellipse cx="239" cy="328" rx="11" ry="8" transform="rotate(14 239 328)" fill="url(#hFurWarmL)"/>' +
                '<ellipse cx="268" cy="326" rx="10" ry="7.5" transform="rotate(-16 268 326)" fill="url(#hFurWarmL)"/>' +
              "</g>" +

              // Sculpted foreground plush leather armrest, seat cushion & ottoman base
              '<path d="M 46,322 Q 52,298 106,304 L 222,334 Q 252,344 260,368 L 328,378 Q 344,386 340,418 L 332,442 L 62,438 Q 44,436 44,410 Z" fill="url(#hLeatherL)"/>' +
              '<path d="M 186,368 Q 254,362 326,378 Q 342,386 338,408 L 194,404 Q 178,386 186,368 Z" fill="url(#hLeatherSeatL)"/>' +
              '<path d="M 54,314 Q 124,308 214,336 Q 244,348 250,372" fill="none" stroke="rgba(255,204,142,0.28)" stroke-width="2.4" stroke-linecap="round"/>' +
              '<path d="M 192,374 Q 262,372 328,385" fill="none" stroke="rgba(255,204,142,0.26)" stroke-width="2.2" stroke-linecap="round"/>' +
              '<path d="M 188,404 L 334,408" stroke="rgba(20,10,5,0.52)" stroke-width="2.2"/>' +
            "</g>" +

            // 9. RIGHT PLUSH LEATHER ARMCHAIR + MRS. KUMA-CHAN (tucked with cream throw & teacup!)
            '<g>' +
              '<ellipse cx="768" cy="438" rx="146" ry="20" fill="rgba(12,7,4,0.52)"/>' +
              '<path d="M 908,272 Q 906,234 842,236 L 714,246 Q 678,250 674,288 L 676,386 L 906,378 Z" fill="url(#hLeatherR)"/>' +
              '<path d="M 894,244 Q 814,238 718,250" fill="none" stroke="rgba(244,196,136,0.2)" stroke-width="2" stroke-linecap="round"/>' +
              // Soft cream knitted throw blanket draped over the back of the right sofa (just like the photo!)
              '<path d="M 792,238 Q 856,232 908,254 L 916,328 Q 870,320 832,334 Q 814,286 792,238 Z" fill="#efe2cd"/>' +
              '<path d="M 812,250 Q 860,248 902,266 M 824,274 Q 866,272 906,288" fill="none" stroke="rgba(182,156,122,0.34)" stroke-width="1.5"/>' +
              '<path d="M 798,278 Q 828,262 856,284 Q 866,312 846,334 Q 814,342 794,320 Z" fill="#f3e9d8"/>' +

              // MRS. KUMA-CHAN nestled cozily into the right leather sofa facing Kuma-chan
              '<g>' +
                '<ellipse cx="738" cy="334" rx="42" ry="36" fill="url(#hFurWarmR)"/>' +
                '<path d="M 698,308 Q 738,322 778,308 Q 786,336 774,358 L 702,358 Q 690,336 698,308 Z" fill="#e8d4bc"/>' +
                '<path d="M 706,324 Q 738,334 770,324 M 708,338 Q 738,348 768,338" fill="none" stroke="rgba(176,112,98,0.38)" stroke-width="1.6"/>' +
                '<circle cx="712" cy="248" r="12" fill="url(#hFurWarmR)"/>' +
                '<circle cx="713" cy="249" r="5.6" fill="#ecd6b0"/>' +
                '<circle cx="764" cy="248" r="12" fill="url(#hFurWarmR)"/>' +
                '<circle cx="763" cy="249" r="5.6" fill="#ecd6b0"/>' +
                '<ellipse cx="738" cy="274" rx="33" ry="29" fill="url(#hFurWarmR)"/>' +
                '<ellipse cx="729" cy="281" rx="13.5" ry="10" fill="#f7ead4"/>' +
                '<ellipse cx="713" cy="279" rx="5.2" ry="3" fill="rgba(232,120,104,0.38)"/>' +
                '<ellipse cx="753" cy="279" rx="5.5" ry="3.2" fill="rgba(232,120,104,0.36)"/>' +
                '<g class="kuma-eye">' +
                  '<circle cx="721" cy="269" r="3.3" fill="#23160d"/><circle cx="719.8" cy="267.8" r="1.1" fill="#fff7e6"/>' +
                  '<path d="M 716,266 L 718.5,267.6" stroke="#23160d" stroke-width="1.3" stroke-linecap="round"/>' +
                "</g>" +
                '<g class="kuma-eye">' +
                  '<circle cx="745" cy="269" r="3.3" fill="#23160d"/><circle cx="743.8" cy="267.8" r="1.1" fill="#fff7e6"/>' +
                  '<path d="M 749.5,266 L 747,267.6" stroke="#23160d" stroke-width="1.3" stroke-linecap="round"/>' +
                "</g>" +
                '<ellipse cx="728" cy="276" rx="4.2" ry="3" fill="#23160d"/>' +
                '<path d="M 728,279 L 728,282 Q 723,286.5 722.5,282 M 728,282 Q 733,286.5 733.5,282" fill="none" stroke="#23160d" stroke-width="1.5" stroke-linecap="round"/>' +
                wifeAccent +
                '<g transform="translate(690, 316)">' +
                  '<path class="hearth-steam" style="--sdur:3.4s;--sdel:-0.8s;" d="M 10,-4 Q 6,-13 12,-20" fill="none" stroke="rgba(255,248,236,0.52)" stroke-width="1.6" stroke-linecap="round"/>' +
                  '<path class="hearth-steam" style="--sdur:4.0s;--sdel:-2.0s;" d="M 16,-3 Q 20,-12 15,-19" fill="none" stroke="rgba(255,248,236,0.44)" stroke-width="1.4" stroke-linecap="round"/>' +
                  '<path d="M 4,2 L 22,2 Q 21,20 13,21 Q 5,20 4,2 Z" fill="#d9cbb6"/>' +
                  '<ellipse cx="13" cy="2.5" rx="8.5" ry="2.2" fill="#8b9c64"/>' +
                "</g>" +
                '<ellipse cx="692" cy="328" rx="10" ry="7.5" transform="rotate(14 692 328)" fill="url(#hFurWarmR)"/>' +
                '<ellipse cx="719" cy="329" rx="10.5" ry="7.8" transform="rotate(-14 719 329)" fill="url(#hFurWarmR)"/>' +
              "</g>" +

              // Sculpted foreground plush leather armrest, seat cushion & ottoman base
              '<path d="M 914,322 Q 908,298 854,304 L 738,334 Q 708,344 700,368 L 632,378 Q 616,386 620,418 L 628,442 L 898,438 Q 916,436 916,410 Z" fill="url(#hLeatherR)"/>' +
              '<path d="M 774,368 Q 706,362 634,378 Q 618,386 622,408 L 766,404 Q 782,386 774,368 Z" fill="url(#hLeatherSeatR)"/>' +
              '<path d="M 906,314 Q 836,308 746,336 Q 716,348 710,372" fill="none" stroke="rgba(255,204,142,0.28)" stroke-width="2.4" stroke-linecap="round"/>' +
              '<path d="M 768,374 Q 698,372 632,385" fill="none" stroke="rgba(255,204,142,0.26)" stroke-width="2.2" stroke-linecap="round"/>' +
              '<path d="M 772,404 L 626,408" stroke="rgba(20,10,5,0.52)" stroke-width="2.2"/>' +
            "</g>" +

            // Warm candlelight vignette around the room perimeter so the moon lantern & wood stove glow pops!
            '<rect x="14" y="14" width="932" height="440" rx="20" fill="url(#hRoomVignette)" pointer-events="none"/>' +
            '<rect x="14" y="14" width="932" height="440" rx="20" fill="none" stroke="rgba(222,184,122,0.44)" stroke-width="2"/>' +
          "</g>" +
        "</svg>";
    }

    function updateHearthReadout() {
      const clockEl = document.getElementById("hearth-clock");
      const dateEl = document.getElementById("hearth-date");
      const metricsEl = document.getElementById("hearth-metrics");
      const wakeEl = document.getElementById("hearth-wake-hint");
      if (!clockEl || !dateEl || !metricsEl) return;

      const isJa = state.lang === "ja";
      const green = isGreenSeason();
      const now = new Date();
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      dateEl.textContent =
        new Intl.DateTimeFormat(isJa ? "ja-JP" : "en-GB", {
          timeZone: "Asia/Tokyo",
          weekday: "long",
          month: "short",
          day: "numeric",
        }).format(now) + " · Shiki 4 · Maison de Kuma";

      if (wakeEl) {
        wakeEl.textContent = isJa
          ? "画面のどこかをタップするとダッシュボードに戻ります"
          : "Tap anywhere to wake the chalet dashboard";
      }

      const summaries = state.data?.summaries || [];
      const tangram = summaries.find((r) => r.resort.id === "tangram") || summaries[0];
      const tStatus = state.data?.resortStatuses?.tangram;
      if (!tangram) {
        metricsEl.innerHTML = "";
        return;
      }

      const mid = tangram.bands.mid;
      const base = tangram.bands.base;
      const chips = [];
      if (green) {
        chips.push(
          '<span class="hearth-chip">' + escapeHtml(isJa ? "斑尾高原" : "Mt. Madarao") + " <strong>" + fmtTemp(mid.current.tempC) + "</strong></span>"
        );
        chips.push(
          '<span class="hearth-chip">' + escapeHtml(isJa ? "野尻湖" : "Lake Nojiri") + " <strong>" + fmtTemp(base.current.tempC) + "</strong></span>"
        );
        chips.push(
          '<span class="hearth-chip">' + escapeHtml(condLabel(mid.current.condition, true)) + "</span>"
        );
      } else {
        const s24 = snowVal(mid.totals, "next24hSnowCm");
        const s72 = snowVal(mid.totals, "next72hSnowCm");
        chips.push(
          '<span class="hearth-chip">' + escapeHtml(isJa ? "タングラム" : "Tangram") + " <strong>" + fmtTemp(mid.current.tempC) + "</strong></span>"
        );
        if (tStatus?.reportedSnowDepthCm != null) {
          chips.push(
            '<span class="hearth-chip">' + escapeHtml(isJa ? "積雪" : "Base") + " <strong>" + fmtDepth(tStatus.reportedSnowDepthCm) + "</strong></span>"
          );
        }
        chips.push(
          '<span class="hearth-chip">' +
            escapeHtml(isJa ? "今後24h / 72h" : "Next 24h / 72h") +
            " <strong>" + fmtSnow(s24) + " · " + fmtSnow(s72) + "</strong></span>"
        );
      }
      metricsEl.innerHTML = chips.join("");
    }

    function openHearthMode() {
      if (!hearthOverlayEl) return;
      renderHearthScene();
      updateHearthReadout();
      hearthOpen = true;
      hearthLastOpenedAt = Date.now();
      hearthOverlayEl.classList.add("open");
    }

    function closeHearthMode() {
      if (!hearthOverlayEl || !hearthOpen) return;
      hearthOpen = false;
      hearthOverlayEl.classList.remove("open");
    }

    const hearthBtnEl = document.getElementById("hearth-btn");
    if (hearthBtnEl) {
      hearthBtnEl.addEventListener("click", (e) => {
        e.stopPropagation();
        openHearthMode();
      });
    }

    if (hearthOverlayEl) {
      hearthOverlayEl.addEventListener("click", () => {
        if (Date.now() - hearthLastOpenedAt < 250) return;
        closeHearthMode();
      });
    }

    // =========================================================================
    // CENTERED SEASONAL WELCOME POSTCARD MODAL
    // =========================================================================
    const welcomeModalBackdrop = document.getElementById("welcome-modal-backdrop");
    const welcomeSceneBg = document.getElementById("welcome-scene-bg");
    const welcomeParticlesEl = document.getElementById("welcome-particles");
    const welcomePostcardEl = document.getElementById("welcome-postcard");

    function renderWelcomeModal() {
      if (!welcomeModalBackdrop || !welcomeSceneBg || !welcomeParticlesEl || !welcomePostcardEl) return;
      const isJa = state.lang === "ja";
      const green = isGreenSeason();
      const seasonKey = green ? "green" : "winter";

      if (welcomeSceneBg.dataset.season !== seasonKey) {
        welcomeSceneBg.dataset.season = seasonKey;
        if (green) {
          welcomeSceneBg.innerHTML =
            '<svg class="welcome-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">' +
              "<defs>" +
                '<linearGradient id="wGreenSky" x1="0" y1="0" x2="0" y2="1">' +
                  '<stop offset="0%" stop-color="#0d2320"/>' +
                  '<stop offset="48%" stop-color="#194237"/>' +
                  '<stop offset="100%" stop-color="#2a5c47"/>' +
                "</linearGradient>" +
                '<radialGradient id="wGreenSun" cx="50%" cy="22%" r="46%">' +
                  '<stop offset="0%" stop-color="rgba(254,238,176,0.34)"/>' +
                  '<stop offset="60%" stop-color="rgba(205,174,114,0.08)"/>' +
                  '<stop offset="100%" stop-color="rgba(205,174,114,0)"/>' +
                "</radialGradient>" +
              "</defs>" +
              '<rect width="1440" height="900" fill="url(#wGreenSky)"/>' +
              '<rect width="1440" height="900" fill="url(#wGreenSun)"/>' +
              '<path d="M 0,660 L 210,500 L 420,585 L 690,445 L 980,560 L 1220,475 L 1440,565 L 1440,900 L 0,900 Z" fill="#183e32"/>' +
              '<path d="M 0,730 Q 360,645 720,710 T 1440,685 L 1440,900 L 0,900 Z" fill="#112f26"/>' +
              '<ellipse cx="720" cy="835" rx="520" ry="42" fill="rgba(126,204,218,0.18)"/>' +
              '<g fill="#0a2019">' +
                '<polygon points="60,900 104,705 148,900"/><polygon points="128,900 176,665 224,900"/>' +
                '<polygon points="1210,900 1262,670 1314,900"/><polygon points="1296,900 1344,715 1392,900"/>' +
              "</g>" +
            "</svg>";
          const fireflies = [
            [8, 12, -1, 7, 26], [16, 14, -5, 6, -20], [24, 11, -8, 8, 30], [34, 13, -3, 6, -18],
            [66, 12, -6, 7, 22], [75, 15, -2, 6, -28], [84, 11, -9, 8, 24], [92, 13, -4, 7, -22],
            [12, 16, -10, 5, 18], [88, 15, -7, 6, -20], [45, 14, -3, 5, 16], [56, 13, -8, 6, -16],
          ];
          welcomeParticlesEl.innerHTML = fireflies
            .map(([l, d, del, sz, dr]) =>
              '<span class="welcome-flake firefly" style="left:' + l + "%;--wdur:" + d + "s;--wdel:" + del + "s;--wsz:" + sz + "px;--wdrift:" + dr + 'px;"></span>'
            )
            .join("");
        } else {
          welcomeSceneBg.innerHTML =
            '<svg class="welcome-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">' +
              "<defs>" +
                '<linearGradient id="wSnowSky" x1="0" y1="0" x2="0" y2="1">' +
                  '<stop offset="0%" stop-color="#0b1526"/>' +
                  '<stop offset="52%" stop-color="#172a45"/>' +
                  '<stop offset="100%" stop-color="#243d5e"/>' +
                "</linearGradient>" +
                '<radialGradient id="wMoonGlow" cx="80%" cy="18%" r="32%">' +
                  '<stop offset="0%" stop-color="rgba(255,246,214,0.34)"/>' +
                  '<stop offset="55%" stop-color="rgba(205,174,114,0.09)"/>' +
                  '<stop offset="100%" stop-color="rgba(205,174,114,0)"/>' +
                "</radialGradient>" +
              "</defs>" +
              '<rect width="1440" height="900" fill="url(#wSnowSky)"/>' +
              '<rect width="1440" height="900" fill="url(#wMoonGlow)"/>' +
              '<circle cx="1152" cy="158" r="34" fill="#fef5dc" opacity="0.88"/>' +
              '<g fill="#fff8dc" opacity="0.72">' +
                '<circle cx="180" cy="110" r="1.8"/><circle cx="340" cy="170" r="1.4"/><circle cx="520" cy="88" r="1.6"/>' +
                '<circle cx="880" cy="124" r="1.5"/><circle cx="1010" cy="82" r="1.7"/><circle cx="1310" cy="210" r="1.4"/>' +
              "</g>" +
              // Snow-capped Mt. Madarao & cedar silhouettes framing the centered postcard
              '<path d="M 0,665 L 220,515 L 430,595 L 700,450 L 970,575 L 1220,485 L 1440,585 L 1440,900 L 0,900 Z" fill="#1d324d"/>' +
              '<path d="M 220,515 L 295,552 L 246,568 L 194,552 Z M 700,450 L 792,498 L 732,516 L 664,504 Z M 1220,485 L 1300,528 L 1236,542 L 1172,524 Z" fill="#dceaf8" opacity="0.72"/>' +
              '<path d="M 0,745 Q 340,675 720,735 T 1440,715 L 1440,900 L 0,900 Z" fill="#dbe9f7" opacity="0.88"/>' +
              '<g fill="#122236">' +
                '<polygon points="48,900 96,680 144,900"/><polygon points="118,900 172,640 226,900"/>' +
                '<polygon points="212,900 250,735 288,900"/><polygon points="1165,900 1205,725 1245,900"/>' +
                '<polygon points="1220,900 1272,645 1324,900"/><polygon points="1306,900 1354,690 1402,900"/>' +
              "</g>" +
            "</svg>";
          const snow = [
            [4, 10.5, -1, 7, 36], [10, 12.8, -4, 5, 24], [16, 9.4, -7, 8, 44], [23, 11.6, -2, 6, 30],
            [30, 13.4, -9, 5, 26], [38, 10.2, -5, 7, 40], [46, 12.0, -3, 5, 28], [54, 11.0, -8, 6, 34],
            [62, 9.8, -1.5, 8, 42], [70, 12.5, -6, 5, 24], [77, 10.4, -4.5, 7, 38], [84, 11.8, -9.5, 6, 30],
            [90, 9.2, -2.5, 8, 44], [96, 13.0, -7.2, 5, 26], [14, 14.5, -11, 4, 20], [86, 14.0, -5.8, 4, 22],
          ];
          welcomeParticlesEl.innerHTML = snow
            .map(([l, d, del, sz, dr]) =>
              '<span class="welcome-flake" style="left:' + l + "%;--wdur:" + d + "s;--wdel:" + del + "s;--wsz:" + sz + "px;--wdrift:" + dr + 'px;"></span>'
            )
            .join("");
        }
      }

      const langCls = isJa ? "is-ja" : "is-en";
      welcomePostcardEl.innerHTML =
        '<button type="button" class="welcome-postcard-close" id="welcome-close-btn" aria-label="Close welcome note">&times;</button>' +
        '<img class="welcome-crest" src="/logo.png" alt="Maison de Kuma" />' +
        '<div class="welcome-eyebrow">' + escapeHtml(isJa ? "四季 Shiki 4 · メゾン・ド・クマ" : "Shiki 4 · Maison de Kuma") + "</div>" +
        '<div class="welcome-divider"></div>' +
        '<h2 class="welcome-heading" id="welcome-modal-heading">' + escapeHtml(isJa ? "メゾン・ド・クマへようこそ" : "Welcome to Maison de Kuma") + "</h2>" +
        '<p class="welcome-letter-body ' + langCls + '">' +
          escapeHtml(
            isJa
              ? "私たちの山の家、メゾン・ド・クマ（Shiki 4）へようこそ。お越しいただき本当に嬉しく思います。どうぞ快適なご滞在をお楽しみください。お困りごとやご要望がありましたら、Emily（エミリー）までメッセージやお電話でいつでもお気軽にご連絡ください。素晴らしい休暇になりますように。"
              : "Welcome to our mountain home, Maison de Kuma – Shiki 4. We're so happy you're here and we hope your stay is enjoyable. If there's anything you need, Emily is just a message or call away. Have a wonderful vacation."
          ) +
        "</p>" +
        '<div class="welcome-letter-sig ' + langCls + '">' +
          escapeHtml(
            isJa
              ? "— Matya ＆ くまちゃん（Shiki ＆ Snowball Family 一同）"
              : "— Matya and Kuma-chan, on behalf of the whole Shiki and Snowball Family"
          ) +
        "</div>" +
        '<div class="welcome-tap-hint">' + escapeHtml(isJa ? "背景をタップして閉じる" : "Tap outside card to close") + "</div>";

      const closeBtn = document.getElementById("welcome-close-btn");
      if (closeBtn) closeBtn.addEventListener("click", closeWelcomeModal);
    }

    function openWelcomeModal() {
      if (!welcomeModalBackdrop) return;
      renderWelcomeModal();
      welcomeModalBackdrop.classList.add("open");
    }

    function closeWelcomeModal() {
      if (!welcomeModalBackdrop) return;
      welcomeModalBackdrop.classList.remove("open");
    }

    const brandLogoBtnEl = document.getElementById("brand-logo-btn");
    if (brandLogoBtnEl) {
      brandLogoBtnEl.addEventListener("click", () => {
        state.selectedGreenTripId = null;
        setActiveTab("forecast");
        selectResort(DEFAULT_RESORT_ID, false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const welcomeBtnEl = document.getElementById("welcome-btn");
    if (welcomeBtnEl) {
      welcomeBtnEl.addEventListener("click", (e) => {
        e.stopPropagation();
        openWelcomeModal();
      });
    }
    if (welcomeModalBackdrop) {
      welcomeModalBackdrop.addEventListener("click", (e) => {
        if (e.target === welcomeModalBackdrop) closeWelcomeModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && welcomeModalBackdrop?.classList.contains("open")) {
        closeWelcomeModal();
      }
      if (hearthOpen && (e.key === "Escape" || e.key === " " || e.key === "Enter")) {
        closeHearthMode();
      }
    });

    // 5-minute idle auto-reset for stand tablet: quietly resets & glides into cozy Fireplace Mode
    let idleTimer = null;
    function resetIdleTimer() {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        const needsReset =
          state.mapFullscreen ||
          qrModalBackdrop.classList.contains("open") ||
          chaletDrawerBackdrop.classList.contains("open") ||
          Boolean(welcomeModalBackdrop?.classList.contains("open")) ||
          state.selectedGreenTripId !== null ||
          state.activeTab !== "forecast" ||
          state.selectedResortId !== DEFAULT_RESORT_ID ||
          state.selectedBand !== "mid" ||
          state.expandedDays.size > 0;
        if (needsReset) {
          if (state.mapFullscreen) closeMapFullscreen();
          closeQrModal();
          closeChaletDrawer();
          closeWelcomeModal();
          state.selectedGreenTripId = null;
          state.expandedDays.clear();
          state.selectedBand = "mid";
          setActiveTab("forecast");
          selectResort(DEFAULT_RESORT_ID, false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        if (!hearthOpen) {
          openHearthMode();
        }
      }, 5 * 60 * 1000);
    }
    ["pointerdown", "touchstart", "keydown", "wheel"].forEach((evt) => {
      window.addEventListener(evt, resetIdleTimer, { passive: true });
    });
    resetIdleTimer();

    applyStaticTranslations();
    renderHeaderKuma();
    renderTopbarAmbient();
    fetchForecasts(false);
    setInterval(() => fetchForecasts(false), 15 * 60 * 1000);
  </script>
</body>
</html>`;
}
