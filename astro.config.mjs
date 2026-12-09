// @ts-check
import { defineConfig } from "astro/config";

// SITE and BASE are set automatically by the GitHub Pages workflow
// (.github/workflows/deploy.yml). With a custom domain BASE becomes "/".
export default defineConfig({
  site: process.env.SITE || "https://khiempham311.github.io",
  base: process.env.BASE || "/",
  trailingSlash: "ignore",
});
