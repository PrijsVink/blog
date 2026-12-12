# PrijsVink Blog

Astro blog served at <https://prijsvink.xyz/blog/> (GitHub Pages project
site of the PrijsVink organization, under the main site's custom domain).

```bash
npm install
npm run dev      # http://localhost:4321/blog/
npm run build    # -> dist/
npm test         # astro check + build + scripts/check-dist.mjs
```

CI (`.github/workflows/deploy.yml`) runs `npm test` on every pull request
and push; pushes to `main` that pass are deployed to GitHub Pages.

## Writing a post

Add a Markdown file to `src/content/blog/`, e.g. `mijn-post.md`:

```markdown
---
title: 'Titel'
description: 'Een zin voor zoekmachines en de overzichtspagina.'
pubDate: '2026-12-12'
heroImage: '../../assets/mijn-afbeelding.jpg'   # optional
---

Tekst...
```

The file name becomes the URL: `https://prijsvink.xyz/blog/mijn-post/`.
Push to `main`: CI tests it and publishes it.

## Rules

- Same privacy promise as the main site: no analytics, no cookies, no
  third-party scripts or fonts (fonts are bundled from `src/assets/fonts`).
- Internal links go through `url()` from `src/consts.ts`, so they keep the
  `/blog` base.
