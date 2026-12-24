import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  // Run on staged files by the pre-commit hook in .vite-hooks.
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: [...cloudflare.ignorePatterns, "**/worker-configuration.d.ts"],
    options: { typeCheck: true },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "no-console": ["error", { allow: ["error"] }],
      "typescript/no-non-null-assertion": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    overrides: [
      {
        // `import * as entrypoint` lets the config infer the Worker's types.
        files: ["**/cloudflare.config.ts"],
        rules: { "import/no-namespace": "off" },
      },
      { files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"], env: { svelte: true } },
      { files: ["**/*.vue"], env: { vue: true } },
    ],
  },
  run: {
    cache: true,
  },
});
