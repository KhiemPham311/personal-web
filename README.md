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

`order` sets the position in lists. `draft: true` hides a project. Add `youtube: https://youtu.be/…` to show a video player on the project page, and `featured: true` to show that video as the featured film on the home page.

## Hosting (GitHub Pages, free)

Every push to `main` builds the site and publishes it with GitHub Pages (`.github/workflows/deploy.yml`).

1. **Pages on:** Settings → Pages → Source: **GitHub Actions**. (GitHub Pages needs a public repo, or GitHub Pro for a private one, which is free for students via the GitHub Student Developer Pack.)
2. **Images:** Actions → *Import images from Framer* → *Run workflow*, once. It commits the photos and redeploys.
3. **Address:** `https://khiempham311.github.io/personal-web/`

### Custom domain (later)

Settings → Pages → Custom domain → enter your domain → Save. At your registrar add four `A` records on `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` record `www` → `khiempham311.github.io`. Tick *Enforce HTTPS*, then re-run the *Deploy to GitHub Pages* workflow so the site builds for the new address.

## Placeholders to replace

- `ownhour-cover.jpg`, `ownhour-2.jpg`: stock photos. Replace with screens from the Figma prototype.
- `lotus-cover.jpg`, `lotus-2.jpg`: stock photos. Replace with screenshots of the restaurant website.
