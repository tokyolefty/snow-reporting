import { bindings, defineConfig, defineWorker, triggers } from "cf/config";
import type { InferEnv, UnwrapConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const worker = defineWorker({
  name: "madarao-snow-forecast",
  entrypoint,
  compatibilityDate: "2026-12-23",
  compatibilityFlags: ["nodejs_compat"],
  observability: {
    enabled: true,
    logs: {
      enabled: true,
      headSamplingRate: 1,
    },
    traces: {
      enabled: true,
      headSamplingRate: 0.05,
    },
  },
  triggers: [
    // Refresh cached resort forecasts & JMA AMeDAS observations hourly at :15
    triggers.scheduled({ schedule: "15 * * * *" }),
  ],
  env: {
    SNOW_CACHE: bindings.kv(),
    AI: bindings.ai(),
    INGEST_SECRET: bindings.secret(),
  },
});

export type Env = InferEnv<UnwrapConfig<typeof worker>>;

export default defineConfig({
  worker,
});
