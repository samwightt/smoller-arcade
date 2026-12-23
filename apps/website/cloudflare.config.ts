import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./worker/index.ts" with { type: "cf-worker" };

const name = "smoller-arcade";

export default defineConfig({
  worker: {
    name,
    compatibilityDate: "2026-12-17",
    entrypoint,
    observability: { enabled: true },
    env: {
      // PartyServer finds rooms through this binding. It doesn't support `exports.Room`
      // from `cloudflare:workers`, which `cf` suggests instead.
      Room: bindings.durableObject({ worker: name, exportName: "Room" }),
    },
    exports: {
      Room: exports.durableObject({ storage: "sqlite" }),
    },
  },
});
