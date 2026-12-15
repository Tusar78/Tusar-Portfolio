# Tusar Ali — Portfolio (Next.js)

Professional portfolio for Tusar Ali, Webflow & Frontend Developer.
Royal Blue theme with Dark/White mode toggle. No blog (by design).

> **বাংলা গাইড:** পুরো প্রজেক্টটা নিজে বুঝে আপডেট করার জন্য
> [README-BANGLA.md](./README-BANGLA.md) পড়ুন — ফোল্ডার ম্যাপ, প্রজেক্ট
> যোগ/এডিট, থিম বদল, Netlify ডিপ্লয় সব ধাপে ধাপে আছে।

## Stack
Next.js (App Router) · React · TypeScript · Tailwind CSS v4 ·
Framer Motion (`motion`) · Lucide icons · self-hosted JetBrains Mono + Inter.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
npm start       # run the production build
```

## Where to edit content (all in `data/`)
| What | File |
|---|---|
| Name, email, socials, hero text, stats | `data/site.ts` |
| Projects (add/edit/featured) | `data/projects.json` |
| Work history + education | `data/experience.ts` |
| Skills marquee + expertise cards | `data/skills.ts` |
| Testimonial (approved quote only) | `data/testimonial.ts` |
| Theme colors | `app/globals.css` (CSS variables at top) |
| Photo / logos / project images | `public/` |

Project images live in `public/projects/<slug>.jpg`. To add a project,
copy an entry in `data/projects.json`, change the fields, drop the image
in `public/projects/`, done — detail page, sitemap and listing update
automatically. Full copy-paste example is in README-BANGLA.md.

## Pages
`/` home · `/about` · `/projects` (search/filter/sort/load-more) ·
`/projects/[slug]` case study for every project · `/contact`
(mailto form, no backend) · custom 404 · `/sitemap.xml` · `/robots.txt`

## Deploy to Netlify

Requires Node.js >= 20.9 (22 LTS recommended; see `.nvmrc`).
Push to GitHub, then connect the repo to the existing Netlify site
(tusar.netlify.app) under Site configuration -> Build & deploy.
`netlify.toml` already sets build command `npm run build` and
publish directory `.next`. Site URL in metadata/sitemap/robots is
https://tusar.netlify.app — update those three files if the domain changes.

## Helper scripts
- `scripts/fetch-images.py` — re-fetch og:images for projects
- `scripts/fetch-hero-images.py` — largest real image from live pages
- `scripts/screenshot-missing.mjs` — Playwright screenshots of live sites
