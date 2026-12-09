# Ajay Piparva

Portfolio for Ajay Piparva, a Flutter developer in Rajkot. One page: availability, experience, selected projects, skills, certificates, and contact.

Public URL, once DNS is pointed: [https://ajypatel.com/](https://ajypatel.com/). The Grok Build copy stays at [https://ajay.apps.grok.bot/](https://ajay.apps.grok.bot/) until then. That host cannot attach a custom domain, and it sends `x-robots-tag: noindex`.

## Deploy on Vercel

The site is a static Vite build. `npm run build` writes `dist/`. `vercel.json` sends `www` to the apex and sets a few response headers. Vercel compresses responses and redirects HTTP to HTTPS.

1. Import this repo in Vercel. Framework preset Vite. Build command `npm run build`. Output `dist`.
2. In the project, open Settings → Domains and add `ajypatel.com` and `www.ajypatel.com`. Set `www` to redirect to the apex if the dashboard offers that. The repo redirect covers the same case.
3. At GoDaddy, replace the parking records with the records in the section below. If the Vercel domain card shows a different A address or a project-specific CNAME, use those values instead.
4. Leave the nameservers on `ns49.domaincontrol.com` and `ns50.domaincontrol.com`.

### GoDaddy DNS

Delete both apex A records (`3.33.130.190` and `15.197.148.33`). Change the `www` CNAME so it no longer points at `ajypatel.com`. There are no MX or TXT records to keep.

| Type | Host | Value | TTL |
|---|---|---|---|
| A | `@` | `76.76.21.21` | 600 |
| CNAME | `www` | `cname.vercel-dns.com` | 600 |

`76.76.21.21` and `cname.vercel-dns.com` are the records Vercel still accepts. Newer projects are sometimes given another A address, such as `216.198.79.1`, and a CNAME that belongs only to that project. Copy those from the domain card when they differ.

## Use it

- **Hero** — open to remote roles first, relocation anywhere in India, available from January 2027. Resume download, email, projects.
- **Experience** — Kamero AI Solutions (September 2024 – January 2027), then Clevero Technology, then 1lint. Before Kamero the order is 1lint, then Clevero.
- **Work** — Kamero, Kamero Admin, Lifesten Health, BookForSport, Moti, LookOff, SevenStarFx, Colleague, Shyama.
- **Machine brief** — [`/llms.txt`](public/llms.txt) and [`/profile.json`](public/profile.json).

SevenStarFx, Colleague, and Shyama are text only. They are not publicly released. Kamero Admin links to the official desktop page and the public Windows and macOS downloads. That page has no screenshot of the desktop app, so the card uses a cover made from the real Kamero logo and the card text. LookOff has no store screenshots.

## Run locally

```bash
npm install
npm run dev
```

Dev server: [http://127.0.0.1:4731](http://127.0.0.1:4731)

```bash
npm run build
npm run preview
```

## Screenshots

Official store screenshots for the hero live in `public/projects/<slug>/source/`. Extra listing shots live in `screens/app` and, for BookForSport, `screens/partner`. `scripts/build-showcases.py` composites the hero into `hero.webp`, writes a metadata-free WebP gallery in `gallery/`, and writes `public/og.png`.

Lifesten sources are raw App Store UI inside a phone frame. Kamero, BookForSport, and Moti sources are the stores’ own marketing screenshots, which already include a device, so the script does not put a second frame around them. Kamero Admin has no published desktop screenshot. The script writes `public/projects/kamero-admin/hero.webp` from the official logo in `source/kamero-logo.webp` and the card text.

```bash
pip install pillow
python3 scripts/build-showcases.py
```

Needs Google Chrome or Chromium.
