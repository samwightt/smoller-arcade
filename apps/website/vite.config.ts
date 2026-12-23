import { DevToolsVite } from "@effect/ui-devtools/node";
import { defineConfig } from "vite-plus";

export default defineConfig({
  // Shows the Effect UI devtools overlay, during `vp dev` only.
  plugins: [DevToolsVite.plugin()],
});
