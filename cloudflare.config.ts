import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "domain-health",
    compatibilityDate: "2026-12-08",
    entrypoint,
    assets: {
      runWorkerFirst: ["/check", "/whoami"],
    },
    env: {
      APP_NAME: bindings.text("Domain Health Checker"),
      APP_DESCRIPTION: bindings.text("A Cloudflare Worker that checks the health of a domain."),
      CACHE: bindings.kv({ id: "60adce3e95b14f5fa4b2acffcbcbe52f" }),
      AI: bindings.ai({ dev: { remote: true } }),
    },
  },
});
