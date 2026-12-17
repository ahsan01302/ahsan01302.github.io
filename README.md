# ahsan01302.github.io

Portfolio of **Ahsan Nadeem**, AI & Test Automation Engineer, in English and Arabic.
Live at **https://ahsan01302.github.io/** (Arabic: `/ar/`).

Design based on the [Astro Wellness](https://github.com/Domenico-Tenace-Open-Labs/astro-wellness) template by Domenico Tenace, MIT licensed (see `LICENSES/astro-wellness-MIT.txt`). Built with Astro and Bulma; no trackers.

## Pages

| Path | English | Arabic |
|---|---|---|
| Home: hero, highlights, what I do, measured results, milestones, featured projects | `/` | `/ar/` |
| Experience: story, how I work, career timeline, certifications, skills | `/experience/` | `/ar/experience/` |
| Projects, with an All / At work / Open source filter | `/projects/` | `/ar/projects/` |
| Contact: details and a form that opens the visitor's email app | `/contact/` | `/ar/contact/` |

## Where things live

- `src/i18n/en.ts`, `src/i18n/ar.ts`: every piece of text, one file per language. Both must match `src/i18n/types.ts`, so `astro check` fails if the Arabic is missing something.
- `src/data/site.ts`: things that don't change by language (links, email, tech tags, project links, skills).
- `src/pages/[...lang]/`: one file per page; each builds the English page and the `/ar/` page.
- `src/layouts/BaseLayout.astro`: `<head>` with canonical, hreflang, Open Graph, Twitter card, and the theme and direction set before first paint.
- `src/scripts/site.ts`: the few interactive bits (certificate dialog, project filter, contact form, copy button).
- `public/`: résumé PDF, certificate (PDF + JPG preview), `og-image.png` (1200×630), favicon, `robots.txt`.

The Arabic text was drafted by Claude and should be proofread by a native speaker.

## Run and build

The template needs Node 22.22+ and pnpm. On this Windows machine Smart App Control blocks Astro's native binaries, so everything runs in Docker:

```bash
scripts/in-docker.sh pnpm install
scripts/in-docker.sh pnpm build          # astro check + build into dist/
PORTS="-p 127.0.0.1:4321:4321" scripts/in-docker.sh pnpm dev --host 0.0.0.0
```

Elsewhere: `pnpm install && pnpm build`.

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. The repository's Pages source must be set to **GitHub Actions** (Settings → Pages).
