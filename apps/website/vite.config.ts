import { cloudflare } from "@cloudflare/vite-plugin";
import { DevToolsVite } from "@effect/ui-devtools/node";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    // Runs the Worker and its Durable Objects locally, configured by cloudflare.config.ts.
    cloudflare(),
    // Shows the Effect UI devtools overlay, during `vp dev` only.
    DevToolsVite.plugin(),
  ],
  run: {
    tasks: {
      // A task rather than a script, so a cached run can never skip a deploy.
      deploy: {
        command: "cf deploy",
        cache: false,
      },
    },
  },
});
