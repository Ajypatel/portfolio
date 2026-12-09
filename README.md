# Ajay Piparva

Portfolio for Ajay Piparva, a Flutter developer in Rajkot. One page: availability, experience, selected projects, skills, certificates, and contact.

Live site: [https://ajay.apps.grok.bot/](https://ajay.apps.grok.bot/)

## Use it

- **Hero** — open to remote roles first, relocation anywhere in India, available from January 2027. Résumé download, email, projects.
- **Experience** — Kamero AI Solutions (September 2024 – January 2027), then Clevero Technology, then 1lint. Before Kamero the order is 1lint, then Clevero.
- **Work** — Kamero, Kamero Admin, Lifesten Health, BookForSport, Moti, LookOff, SevenStarFx, Colleague, Shyama.
- **Machine brief** — [`/llms.txt`](public/llms.txt) and [`/profile.json`](public/profile.json).

SevenStarFx, Colleague, and Shyama are text only. They are not publicly released. Kamero Admin and LookOff have no store screenshots.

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

Official store screenshots live in `public/projects/<slug>/source/`. `scripts/build-showcases.py` composites them into `hero.webp` and writes `public/og.png`.

Lifesten sources are raw App Store UI inside a phone frame. Kamero, BookForSport, and Moti sources are the stores’ own marketing screenshots, which already include a device, so the script does not put a second frame around them.

```bash
pip install pillow
python3 scripts/build-showcases.py
```

Needs Google Chrome or Chromium.
