# Pham Gia Khiem — personal website

Portfolio of Pham Gia Khiem: designer, photographer and filmmaker in Prague.
Built with [Astro](https://astro.build) as a fully static site: no backend, no database, free to host.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build into dist/
```

## Edit content

| What | Where |
| --- | --- |
| Projects (Work + project pages) | `src/content/projects/*.md`, one file per project |
| Gallery photos | `src/data/gallery.ts` |
| Name, email, socials, menu | `src/lib/url.ts` |
| Home, About, Contact text | `src/pages/*.astro` |
| Colours, fonts, spacing | `src/styles/global.css` (top of the file) |
| Images | `public/images/` |

### Add a project

1. Put its images into `public/images/`.
2. Copy an existing file in `src/content/projects/`, rename it (the file name becomes the URL, e.g. `my-project.md` → `/work/my-project`) and change the fields at the top.
3. Write the story below the `---` in Markdown (`## Heading`, paragraphs, links).
4. Commit and push. Cloudflare redeploys the site automatically.

`order` sets the position in lists. `draft: true` hides a project.

## Hosting (Cloudflare Pages, free)

Cloudflare Pages builds the site from this repo and redeploys on every push to `main`.

- Build command: `npm run build`
- Output folder: `dist`
- Node version: set by `.node-version`
- If the project is a Cloudflare **Worker** (not Pages): deploy command `npx wrangler deploy`. `wrangler.jsonc` tells it to serve `dist`.

**Images:** run Actions → *Import images from Framer* → *Run workflow* once. It downloads the photos into `public/images` and commits them, which triggers a new Cloudflare build.

**Custom domain (later):** Cloudflare Pages project → Custom domains → Set up a custom domain. Then add `SITE=https://your-domain` under Settings → Variables and secrets and redeploy, so share previews use the new address.

## Placeholders to replace

- `ownhour-cover.jpg`, `ownhour-2.jpg`: stock photos. Replace with screens from the Figma prototype.
- `lotus-cover.jpg`, `lotus-2.jpg`: stock photos. Replace with screenshots of the restaurant website.
