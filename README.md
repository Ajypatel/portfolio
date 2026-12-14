# Ajay Piparva

Portfolio for Ajay Piparva, a Flutter and cross-platform developer in Rajkot. Next.js App Router, TypeScript, and Tailwind, exported as a static site.

This branch is a redesign for review. It does not change production at [ajypatel.com](https://ajypatel.com/) until it is merged and deployed on purpose.

## Build

```bash
npm install
npm run dev
```

Dev server: [http://localhost:3000](http://localhost:3000)

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `out/`. `npm run preview` serves that folder.

## Deploy on Vercel

Preview this branch. Do not promote it to production, and do not change the `ajypatel.com` domain, until the redesign is accepted.

1. Import the repository if it is not already a Vercel project.
2. Framework preset: Next.js. Build command: `npm run build`. Leave the output directory on the framework default. `output: "export"` makes Vercel publish `out/` on its own. Do not set that directory to `dist` (the old Vite build) or to `out` (the Next builder then looks for its route manifest in the wrong folder). `vercel.json` sets the framework, the build command, the www to apex redirect, and a few response headers.
3. Open a preview deployment from this branch. A manual preview, without touching production, is `npx vercel` (not `npx vercel --prod`).

`next.config.ts` sets `output: "export"`, so the build does not need a Node server at runtime.

Production, only after review: deploy the accepted branch with `npx vercel --prod`. The existing apex domain stays on the records already in the Vercel project. Leave nameservers where they are.

## Pages

- `/` — name, title, pitch, stats, selected work, experience, skills, contact
- `/work/[slug]` — one case study per project
- `/ajay-piparva-resume.pdf` — resume download
- `/llms.txt` and `/profile.json` — short machine-readable copies of the same facts
- `/sitemap.xml` and `/robots.txt` — generated at build time

Facts come from the resume. Store links and screenshots are the ones already in `public/projects/`. Kamero Admin has no published desktop screenshot; its cover is the official logo. SevenStarFx, Colleague, and Shyama have no public store listing.

## Screenshots

Official store screenshots live in `public/projects/<slug>/source/`. Listing shots live in `screens/app` and, for BookForSport, `screens/partner`. `scripts/build-showcases.py` rebuilds the WebP gallery, the hero composites, and can rewrite `public/og.png`. The site serves the gallery WebP files, with the larger JPEG screens in `srcset`.

```bash
pip install pillow
python3 scripts/build-showcases.py
```

Needs Google Chrome or Chromium. The checked-in `public/og.png` for this redesign is separate from that script's cover; regenerate it only if you want the old composite card back.
