# PrijsVink Blog

Astro blog served at <https://www.prijsvink.xyz/blog/> (GitHub Pages project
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
title: 'Title'
description: 'One sentence for search engines and the post list.'
pubDate: '2026-12-12'
heroImage: '../../assets/mijn-afbeelding.jpg'   # optional
---

Text...
```

The file name becomes the URL: `https://www.prijsvink.xyz/blog/mijn-post/`.
Push to `main`: CI tests it and publishes it.

## Rules

- Posts are in English for now (`lang="en"`; `scripts/check-dist.mjs`
  checks it). The main site stays Dutch.
- Same privacy promise as the main site: no analytics, no cookies, no
  third-party scripts or fonts (fonts are bundled from `src/assets/fonts`).
- Internal links go through `url()` from `src/consts.ts`, so they keep the
  `/blog` base.
