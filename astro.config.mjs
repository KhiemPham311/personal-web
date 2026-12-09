// @ts-check
import { defineConfig } from "astro/config";

// SITE is the public address of the site (used for links in share previews).
// When you connect your own domain, set SITE in Cloudflare Pages → Settings →
// Variables and secrets, e.g. SITE=https://khiempham.cz, and redeploy.
export default defineConfig({
  site: process.env.SITE || "https://personal-web.pages.dev",
  base: process.env.BASE || "/",
  trailingSlash: "ignore",
});
