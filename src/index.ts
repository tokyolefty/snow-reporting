import type { Env } from "../cloudflare.config.ts";
import { fetchNearbyAmedasObservations } from "./amedas.ts";
import { renderDashboardHtml } from "./dashboard.ts";
import { renderCommercialEmbedHtml } from "./embed.ts";
import { getCommercialForecast } from "./metNorway.ts";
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

    if (request.method !== "GET" && request.method !== "HEAD") {
      return jsonResponse({ error: "Method not allowed" }, 405, 0);
    }

    try {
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

      // Crisp geometric 6-branch snowflake SVG favicon
      if (pathname === "/favicon.svg" || pathname === "/favicon.ico") {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#2563a6"/>
  <g stroke="#f6f9fc" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <line x1="32" y1="10" x2="32" y2="54"/>
    <polyline points="25.5,16.5 32,22 38.5,16.5"/>
    <polyline points="25.5,47.5 32,42 38.5,47.5"/>
    <g transform="rotate(60 32 32)">
      <line x1="32" y1="10" x2="32" y2="54"/>
      <polyline points="25.5,16.5 32,22 38.5,16.5"/>
      <polyline points="25.5,47.5 32,42 38.5,47.5"/>
    </g>
    <g transform="rotate(120 32 32)">
      <line x1="32" y1="10" x2="32" y2="54"/>
      <polyline points="25.5,16.5 32,22 38.5,16.5"/>
      <polyline points="25.5,47.5 32,42 38.5,47.5"/>
    </g>
    <circle cx="32" cy="32" r="3.5" fill="#f6f9fc"/>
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
            name: "Japan Snow",
            short_name: "Japan Snow",
            start_url: "/?kiosk=1",
            display: "standalone",
            orientation: "landscape",
            background_color: "#f4f6f9",
            theme_color: "#2563a6",
            icons: [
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
              "/api/commercial/forecast?resorts=madarao,tangram",
              "/api/dashboard?resort=madarao&elevation=1000",
              "/api/status",
              "/api/resorts",
              "/api/forecast?resort=madarao&elevation=1000",
              "/api/forecast/all",
              "/api/observations",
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
    console.log(
      JSON.stringify({
        message: "scheduled snow forecast refresh started",
        cron: controller.cron,
        scheduledTime: new Date(controller.scheduledTime).toISOString(),
      })
    );
    ctx.waitUntil(refreshAllForecasts(env.SNOW_CACHE, env.AI));
  },
} satisfies ExportedHandler<Env>;
