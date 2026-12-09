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
4. Commit and push. The site redeploys automatically.

`order` sets the position in lists. `draft: true` hides a project.

## First-time setup

1. **Images:** Actions → *Import images from Framer* → *Run workflow*. It downloads the photos into `public/images`, commits them and redeploys. Run it once.
2. **GitHub Pages:** Settings → Pages → Source: **GitHub Actions**. Every push to `main` deploys the site.

### Custom domain

GitHub Pages: Settings → Pages → Custom domain → enter e.g. `khiempham.cz`, then add the DNS records GitHub shows you at your domain registrar (an `A`/`AAAA` set for the root domain or a `CNAME` for `www`). Tick *Enforce HTTPS* once it’s available.

Alternative: [Cloudflare Pages](https://pages.cloudflare.com) also hosts it for free. Connect the repo, build command `npm run build`, output folder `dist`.

## Placeholders to replace

- `ownhour-cover.jpg`, `ownhour-2.jpg`: stock photos. Replace with screens from the Figma prototype.
- `lotus-cover.jpg`, `lotus-2.jpg`: stock photos. Replace with screenshots of the restaurant website.
