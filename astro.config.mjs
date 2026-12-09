// @ts-check
import { defineConfig } from "astro/config";

// SITE and BASE are set by the GitHub Pages workflow.
// With a custom domain (or Cloudflare Pages) BASE stays "/".
export default defineConfig({
  site: process.env.SITE || "https://example.com",
  base: process.env.BASE || "/",
  trailingSlash: "ignore",
});
