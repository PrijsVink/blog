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

## Languages

English is the default; Simplified and Traditional Chinese are
translations with the same file name in a language folder:

| File | URL |
|---|---|
| `src/content/blog/mijn-post.md` | `/blog/mijn-post/` |
| `src/content/blog/zh-hans/mijn-post.md` | `/blog/zh-hans/mijn-post/` |
| `src/content/blog/zh-hant/mijn-post.md` | `/blog/zh-hant/mijn-post/` |

The index and RSS feed exist per language (`/blog/`, `/blog/zh-hans/`,
`/blog/zh-hant/`; `rss.xml` in each). Pages link their translations with
hreflang, and the header has a switch (EN / 简 / 繁). UI texts are in
`src/i18n.ts`. A post without a translation is simply missing from that
language.

The blog shares the language choice with the main site: localStorage key
`prijsvink.lang.v1` (`nl` | `en` | `zh-Hans` | `zh-Hant`). A saved
`zh-Hans`, `zh-Hant` or `en` opens the page in that language when it exists;
`nl` reads the English blog. Without a saved choice, an English page opens
in Chinese when the browser's first language is Chinese (and none is
Dutch). The switch saves the choice (a Dutch choice is kept when the
visitor picks English). Traditional Chinese uses Taiwan wording.

## Rules

- Posts are in English, with Chinese translations (`scripts/check-dist.mjs`
  checks `lang` per folder and the hreflang links). No Dutch posts yet.
- Same privacy promise as the main site: no analytics, no cookies, no
  third-party scripts or fonts (fonts are bundled from `src/assets/fonts`).
- Internal links go through `url()` from `src/consts.ts`, so they keep the
  `/blog` base.
