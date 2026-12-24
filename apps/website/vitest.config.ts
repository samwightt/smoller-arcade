import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

// Runs tests inside Cloudflare's runtime, using cloudflare.config.ts.
export default defineConfig({
  plugins: [cloudflareTest({ config: true })],
});
