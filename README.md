# Madarao & Japan Snow Forecast (Cloudflare Worker)

A personal Cloudflare Worker serving a Snow-Forecast-inspired multi-elevation snow forecast API and a touchscreen wall-display dashboard covering **19 major Japan ski resorts**:

- **Home Mountain:** Madarao Mountain Resort, Tangram Ski Circus
- **Nearby (<45 min):** Nozawa Onsen, Myoko Suginohara, Akakura Onsen & Kanko, Seki Onsen, Lotte Arai, Togakushi
- **Nagano & Niigata:** Shiga Kogen, Hakuba Happo-One, Naeba, Kagura (Yuzawa), GALA Yuzawa
- **Hokkaido & Tohoku:** Niseko United, Rusutsu, Furano, Kiroro, Zao Onsen, Appi Kogen

## How the Forecast Model Works

Inspired by [Snow-Forecast.com's methodology](https://www.snow-forecast.com/pages/faq#model), extended for Sea-of-Japan storms:

1. **Multi-model blend via Open-Meteo (personal/non-commercial free tier):**
   - **JMA MSM (5 km)** carries the highest weight over days 1–3 to resolve localized Sea-of-Japan snowbands.
   - **ECMWF IFS** and **NOAA GFS** blend across days 1–7 and provide an inter-model agreement rating.
2. **Elevation & lapse-rate downscaling:** Computes dynamic atmospheric lapse rates from 925 hPa and 850 hPa levels (falling back to 6.5 °C/km) to downscale temperatures to each resort's **Top**, **Mid**, **Base**, and optional **House/Custom** elevation.
3. **Wet-bulb rain/snow threshold:** Uses Stull's wet-bulb temperature approximation to classify snow vs. mixed vs. rain accurately in humid maritime Nagano storms.
4. **Dual Snow-to-Liquid Ratio (SLR):**
   - **Madapow SLR (default):** Temperature- and wind-adjusted SLR curve (6:1 near 0 °C up to 15:1 in cold dendritic powder).
   - **8:1 Base (`snowCmConservative`):** Snow-Forecast.com's conservative 8:1 baseline for side-by-side comparison.
5. **Live Ground Truth:** Pulls 10-minute observations (snow depth & air temperature) from nearby **JMA AMeDAS** stations (Shinano-machi 685 m, Nozawa Onsen 576 m, Iiyama 165 m, Sekiyama 350 m).

## API Endpoints (CORS enabled)

| Endpoint | Description |
| --- | --- |
| `/` | Bilingual EN / 日本語 wall-display dashboard (`?lang=ja`, `?theme=dark`, `?kiosk=1`, `?resort=madarao`, `?elevation=1000`, `?slr=conservative`, `?map=0`) |
| `/api/dashboard` | Lean initial payload (~21 KB gzipped): all 19 resort summaries + 6-day/3-hour forecast for the selected resort + live AMeDAS + Madarao/Tangram live lifts & trails |
| `/api/status` | Live parsed Madarao & Tangram lift, trail, tree-run, and grooming status (with Workers AI EN translation of Japanese notices) |
| `/api/forecast?resort=madarao&elevation=1000` | Single resort forecast with optional custom house elevation in meters (`&hourly=1` for raw 48h array) |
| `/api/forecast/all` | Full 7-day multi-elevation forecast for all 19 resorts + live AMeDAS observations |
| `/api/resorts` | Configured resorts, coordinates, elevations, and AMeDAS stations |
| `/api/observations` | Live JMA AMeDAS observations around Madarao |
| `/api/health` | Service status and available endpoints |

## Local Development & Deployment

```bash
# 1. Run locally (opens at http://localhost:5173)
npm run dev

# 2. Run tests & typecheck
npm test
npm run typecheck

# 3. Sign in to Cloudflare (first time only)
npx cf auth login

# 4. Deploy to Cloudflare Workers Free Tier
npm run deploy
```

A Cron Trigger (`15 * * * *`) refreshes forecasts into Workers KV every hour so wall displays and secondary projects get instant cached responses without hitting upstream rate limits.
