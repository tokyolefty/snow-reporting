import { timingSafeEqual } from "node:crypto";
import type { Env } from "../cloudflare.config.ts";
import { fetchNearbyAmedasObservations } from "./amedas.ts";
import { getBrandLogoPng } from "./brandAssets.ts";
import { renderDashboardHtml } from "./dashboard.ts";
import { renderCommercialEmbedHtml } from "./embed.ts";
import { getDiningApiPayload } from "./diningCatalog.ts";
import { renderQrSvg } from "./qrCode.ts";
import { renderTrailMapEmbedHtml } from "./trailMapEmbed.ts";
import {
  getCommercialForecast,
  storeCommercialEnsemble,
  type CommercialEnsembleEnvelope,
} from "./metNorway.ts";
import {
  formatVerificationCsv,
  getSeasonVerificationReport,
  maybeRecordScheduledVerification,
  recordDailyVerification,
} from "./history.ts";
import { getCachedResortStatuses } from "./resortStatus.ts";
import { AMEDAS_STATIONS, RESORTS } from "./resorts.ts";
import {
  getAllForecasts,
  getDashboardPayload,
  getSingleResortForecast,
  refreshAllForecasts,
} from "./service.ts";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResponse(
  body: unknown,
  status = 200,
  cacheSeconds = 300
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control":
        cacheSeconds > 0
          ? `public, max-age=${cacheSeconds}, stale-while-revalidate=600`
          : "no-store",
      ...CORS_HEADERS,
    },
  });
}

function timingSafeEqualStrings(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.byteLength !== bb.byteLength) return false;
  return timingSafeEqual(ab, bb);
}

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);
    const { pathname, searchParams } = url;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // Authenticated ingest endpoint for GitHub Actions ECMWF + NOAA GFS commercial ensemble
    if (pathname === "/api/internal/ingest-commercial") {
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed" }, 405, 0);
      }
      const secret = env.INGEST_SECRET;
      if (!secret) {
        return jsonResponse({ error: "INGEST_SECRET not configured" }, 503, 0);
      }
      const auth = request.headers.get("Authorization") ?? "";
      const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
      if (!token || !timingSafeEqualStrings(token, secret)) {
        return jsonResponse({ error: "Unauthorized" }, 401, 0);
      }
      try {
        const body = (await request.json()) as CommercialEnsembleEnvelope;
        if (
          !body ||
          typeof body.generatedAt !== "string" ||
          typeof body.modelsByResort !== "object" ||
          !body.modelsByResort
        ) {
          return jsonResponse({ error: "Invalid ensemble payload" }, 400, 0);
        }
        const stored = await storeCommercialEnsemble(env.SNOW_CACHE, body);
        return jsonResponse({ ok: true, ...stored }, 200, 0);
      } catch (err) {
        console.error(
          JSON.stringify({
            message: "commercial ensemble ingest failed",
            error: err instanceof Error ? err.message : String(err),
          })
        );
        return jsonResponse({ error: "Invalid JSON payload" }, 400, 0);
      }
    }

    // Authenticated trigger to capture/refresh today's historical verification snapshot
    if (pathname === "/api/internal/record-history") {
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed" }, 405, 0);
      }
      const secret = env.INGEST_SECRET;
      if (!secret) {
        return jsonResponse({ error: "INGEST_SECRET not configured" }, 503, 0);
      }
      const auth = request.headers.get("Authorization") ?? "";
      const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
      if (!token || !timingSafeEqualStrings(token, secret)) {
        return jsonResponse({ error: "Unauthorized" }, 401, 0);
      }
      try {
        const modeParam = searchParams.get("mode");
        const mode = modeParam === "actuals_only" ? "actuals_only" : "full";
        const force = searchParams.get("force") === "1";
        const result = await recordDailyVerification(
          env.SNOW_CACHE,
          env.AI,
          new Date(),
          { mode, force }
        );
        return jsonResponse(
          {
            ok: true,
            mode: result.mode,
            date: result.snapshot.date,
            season: result.snapshot.season,
            actuals: result.snapshot.actuals,
            leadsRecorded: result.snapshot.forecastsIssued.length,
          },
          200,
          0
        );
      } catch (err) {
        console.error(
          JSON.stringify({
            message: "manual verification snapshot failed",
            error: err instanceof Error ? err.message : String(err),
          })
        );
        return jsonResponse(
          {
            error: "Failed to record verification snapshot",
            detail: err instanceof Error ? err.message : String(err),
          },
          500,
          0
        );
      }
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return jsonResponse({ error: "Method not allowed" }, 405, 0);
    }

    try {
      // Crawler guidance for SEO
      if (pathname === "/robots.txt") {
        return new Response("User-agent: *\nAllow: /\n", {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=86400",
          },
        });
      }

      // Wall display UI
      if (pathname === "/" || pathname === "/index.html") {
        return new Response(renderDashboardHtml(), {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      }

      // Commercial-safe embeddable widget for accommodation sites (MET Norway CC BY 4.0 + JMA)
      if (pathname === "/embed/madarao" || pathname === "/embed") {
        return new Response(renderCommercialEmbedHtml(), {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      }

      // Standalone embeddable Mt. Madarao & Tangram live interactive trail map
      if (pathname === "/embed/trail-map" || pathname === "/embed/map") {
        return new Response(renderTrailMapEmbedHtml(), {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      }

      // First-party SVG QR code endpoint for Phone Map & dynamic chalet Wi-Fi QR codes
      if (pathname === "/api/qr") {
        const text = (searchParams.get("text") || "").trim();
        if (!text || text.length > 106) {
          return jsonResponse({ error: "QR text required (max 106 bytes)" }, 400, 0);
        }
        return new Response(renderQrSvg(text), {
          status: 200,
          headers: {
            "Content-Type": "image/svg+xml; charset=utf-8",
            "Cache-Control": "public, max-age=86400",
            ...CORS_HEADERS,
          },
        });
      }

      // Maison de Kuma brand logo PNG (used in wall display header & iPad home screen icon)
      if (pathname === "/logo.png") {
        const png = getBrandLogoPng();
        return new Response(png, {
          status: 200,
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=604800",
          },
        });
      }

      // Crisp geometric 6-branch snowflake SVG favicon in Kuma Navy & Hinoki Gold
      if (pathname === "/favicon.svg" || pathname === "/favicon.ico") {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="10" fill="#18222f"/>
  <rect x="3" y="3" width="58" height="58" rx="7" fill="none" stroke="#b89763" stroke-width="2.2"/>
  <g stroke="#f9f8f6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <line x1="32" y1="12" x2="32" y2="52"/>
    <polyline points="26,18 32,23 38,18"/>
    <polyline points="26,46 32,41 38,46"/>
    <g transform="rotate(60 32 32)">
      <line x1="32" y1="12" x2="32" y2="52"/>
      <polyline points="26,18 32,23 38,18"/>
      <polyline points="26,46 32,41 38,46"/>
    </g>
    <g transform="rotate(120 32 32)">
      <line x1="32" y1="12" x2="32" y2="52"/>
      <polyline points="26,18 32,23 38,18"/>
      <polyline points="26,46 32,41 38,46"/>
    </g>
    <circle cx="32" cy="32" r="3.4" fill="#cdae72" stroke="none"/>
  </g>
</svg>`;
        return new Response(svg, {
          status: 200,
          headers: {
            "Content-Type": "image/svg+xml; charset=utf-8",
            "Cache-Control": "public, max-age=604800",
          },
        });
      }

      // PWA manifest for full-screen Add-to-Home-Screen on wall tablets
      if (pathname === "/manifest.webmanifest") {
        return new Response(
          JSON.stringify({
            name: "Shiki 4 · Maison de Kuma — Snowball Family",
            short_name: "Maison de Kuma",
            start_url: "/?kiosk=1",
            display: "standalone",
            orientation: "landscape",
            background_color: "#18222f",
            theme_color: "#18222f",
            icons: [
              {
                src: "/logo.png",
                sizes: "400x350",
                type: "image/png",
                purpose: "any",
              },
              {
                src: "/favicon.svg",
                sizes: "any",
                type: "image/svg+xml",
                purpose: "any maskable",
              },
            ],
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/manifest+json; charset=utf-8",
              "Cache-Control": "public, max-age=86400",
            },
          }
        );
      }

      // Unified dining & onsen catalog (shared single source of truth with maisondekuma.com)
      if (pathname === "/api/dining") {
        return jsonResponse(getDiningApiPayload(), 200, 3600);
      }

      // List configured resorts & nearby AMeDAS stations
      if (pathname === "/api/resorts") {
        return jsonResponse(
          {
            resorts: RESORTS,
            amedasStations: AMEDAS_STATIONS,
          },
          200,
          3600
        );
      }

      // Commercial-safe forecast API (MET Norway CC BY 4.0 + JMA AMeDAS, zero Open-Meteo)
      if (pathname === "/api/commercial/forecast") {
        const resortsParam =
          searchParams.get("resorts") ||
          searchParams.get("resort") ||
          "madarao,tangram";
        const resortIds = resortsParam.split(",").map((s) => s.trim()).filter(Boolean);
        const rawElev = searchParams.get("elevation");
        const customElevationM =
          rawElev !== null && rawElev.trim() !== "" ? Number(rawElev) : undefined;
        const forceRefresh = searchParams.get("refresh") === "1";

        if (
          customElevationM !== undefined &&
          (!Number.isFinite(customElevationM) ||
            customElevationM < 0 ||
            customElevationM > 4000)
        ) {
          return jsonResponse(
            {
              error: "Invalid elevation parameter. Provide meters between 0 and 4000.",
            },
            400,
            0
          );
        }

        const payload = await getCommercialForecast(resortIds, env.SNOW_CACHE, ctx, {
          customElevationM,
          forceRefresh,
        });
        return jsonResponse(payload, 200, forceRefresh ? 0 : 600);
      }

      // Lean dashboard payload: summaries for all 19 resorts + 6-day detail for selected resort + live status
      if (pathname === "/api/dashboard") {
        const resortId = searchParams.get("resort") || "madarao";
        const rawElev = searchParams.get("elevation");
        const customElevationM =
          rawElev !== null && rawElev.trim() !== "" ? Number(rawElev) : undefined;
        const forceRefresh = searchParams.get("refresh") === "1";

        if (
          customElevationM !== undefined &&
          (!Number.isFinite(customElevationM) ||
            customElevationM < 0 ||
            customElevationM > 4000)
        ) {
          return jsonResponse(
            {
              error: "Invalid elevation parameter. Provide meters between 0 and 4000.",
            },
            400,
            0
          );
        }

        const payload = await getDashboardPayload(env.SNOW_CACHE, env.AI, ctx, {
          resortId,
          customElevationM,
          forceRefresh,
        });
        return jsonResponse(payload, 200, forceRefresh ? 0 : 300);
      }

      // Live lift, trail, tree-run, and grooming status for Madarao & Tangram
      if (pathname === "/api/status") {
        const forceRefresh = searchParams.get("refresh") === "1";
        const resortId = searchParams.get("resort");
        const statuses = await getCachedResortStatuses(env.SNOW_CACHE, env.AI, ctx, {
          forceRefresh,
        });
        if (resortId) {
          const item = statuses[resortId.toLowerCase()];
          if (!item) {
            return jsonResponse(
              {
                error: `Live lift/trail parsing is available for: ${Object.keys(statuses).join(", ")}`,
                availableLiveStatus: Object.keys(statuses),
              },
              404,
              0
            );
          }
          return jsonResponse(item, 200, forceRefresh ? 0 : 300);
        }
        return jsonResponse(
          {
            generatedAt: new Date().toISOString(),
            statuses,
          },
          200,
          forceRefresh ? 0 : 300
        );
      }

      // All resorts forecast + live AMeDAS observations
      if (pathname === "/api/forecast/all") {
        const forceRefresh = searchParams.get("refresh") === "1";
        const payload = await getAllForecasts(env.SNOW_CACHE, ctx, {
          forceRefresh,
        });
        return jsonResponse(payload, 200, forceRefresh ? 0 : 300);
      }

      // Single resort forecast (+ optional ?elevation=1020 and ?hourly=1)
      if (pathname === "/api/forecast") {
        const resortId = searchParams.get("resort") || "madarao";
        const rawElev = searchParams.get("elevation");
        const customElevationM =
          rawElev !== null && rawElev.trim() !== "" ? Number(rawElev) : undefined;
        const includeHourly = searchParams.get("hourly") === "1";
        const forceRefresh = searchParams.get("refresh") === "1";

        if (
          customElevationM !== undefined &&
          (!Number.isFinite(customElevationM) ||
            customElevationM < 0 ||
            customElevationM > 4000)
        ) {
          return jsonResponse(
            {
              error: "Invalid elevation parameter. Provide meters between 0 and 4000.",
            },
            400,
            0
          );
        }

        const result = await getSingleResortForecast(
          resortId,
          env.SNOW_CACHE,
          ctx,
          { customElevationM, includeHourly, forceRefresh }
        );

        if (!result) {
          return jsonResponse(
            {
              error: `Unknown resort "${resortId}".`,
              availableResorts: RESORTS.map((r) => r.id),
            },
            404,
            0
          );
        }

        return jsonResponse(result, 200, forceRefresh ? 0 : 300);
      }

      // Live nearby JMA AMeDAS observations
      if (pathname === "/api/observations") {
        const observations = await fetchNearbyAmedasObservations();
        return jsonResponse(
          {
            generatedAt: new Date().toISOString(),
            source: "Japan Meteorological Agency (JMA AMeDAS)",
            observations,
          },
          200,
          300
        );
      }

      // Historical forecast-vs-actuals verification report (JSON)
      if (pathname === "/api/history") {
        const season = searchParams.get("season");
        const { report, rawSnapshots } = await getSeasonVerificationReport(
          env.SNOW_CACHE,
          season
        );
        return jsonResponse({ ...report, rawSnapshots }, 200, 300);
      }

      // Historical forecast-vs-actuals verification dataset (CSV download)
      if (pathname === "/api/history.csv") {
        const season = searchParams.get("season");
        const { report } = await getSeasonVerificationReport(
          env.SNOW_CACHE,
          season
        );
        const csv = formatVerificationCsv(report);
        return new Response(csv, {
          status: 200,
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": `attachment; filename="madarao-snow-verification-${report.season}.csv"`,
            "Cache-Control": "public, max-age=300",
            ...CORS_HEADERS,
          },
        });
      }

      // Health & metadata
      if (pathname === "/api/health") {
        return jsonResponse(
          {
            ok: true,
            service: "madarao-snow-forecast",
            resorts: RESORTS.map((r) => r.id),
            endpoints: [
              "/",
              "/embed/madarao",
              "/embed/trail-map",
              "/api/commercial/forecast?resorts=madarao,tangram",
              "/api/dashboard?resort=madarao&elevation=1000",
              "/api/status",
              "/api/resorts",
              "/api/dining",
              "/api/forecast?resort=madarao&elevation=1000",
              "/api/forecast/all",
              "/api/observations",
              "/api/history",
              "/api/history.csv",
              "/api/health",
            ],
          },
          200,
          60
        );
      }

      return jsonResponse({ error: "Not found" }, 404, 0);
    } catch (err) {
      console.error(
        JSON.stringify({
          message: "worker request failed",
          path: pathname,
          error: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse(
        {
          error: "Failed to generate snow forecast",
          detail: err instanceof Error ? err.message : String(err),
        },
        502,
        0
      );
    }
  },

  async scheduled(
    controller: ScheduledController,
    env: Env,
    ctx: ExecutionContext
  ): Promise<void> {
    const now = new Date(controller.scheduledTime);
    console.log(
      JSON.stringify({
        message: "scheduled snow forecast refresh started",
        cron: controller.cron,
        scheduledTime: now.toISOString(),
      })
    );
    ctx.waitUntil(
      (async () => {
        await refreshAllForecasts(env.SNOW_CACHE, env.AI, now);
        await maybeRecordScheduledVerification(env.SNOW_CACHE, env.AI, now);
      })()
    );
  },
} satisfies ExportedHandler<Env>;
