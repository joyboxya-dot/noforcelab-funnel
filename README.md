# NoForceLab — 60-Second Pattern Read

A static, dependency-free landing funnel for the NoForceLab US edition. Three screens:
intro → 30-question pattern read → result with focus estimate and a $29 Gumroad CTA.

```
index.html            all three screens (intro, quiz, result)
assets/styles.css     design system + layout
assets/app.js         questions, scoring, navigation, result rendering
assets/fonts.css      self-hosted webfonts (no third-party requests)
assets/cover.jpg      book cover thumbnail for the CTA
assets/emblem.svg     brand emblem (also the favicon)
```

There is no build step, no framework, no analytics, and no cookies.

## Run locally

```bash
cd noforcelab-funnel
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deploy

- **GitHub Pages** — push the folder contents (or `/docs`) to the repo, then Settings → Pages → Deploy from branch.
- **Cloudflare Pages / Vercel / Netlify** — upload the folder; no build command, output directory `/`.
- **Vultr or any web server** — copy the folder to the web root; `index.html` and `assets/` are all that is served.

## Where to change things

- **Gumroad link** — `assets/app.js` (`GUMROAD_URL` and `GUMROAD_FREE_URL`) and the `href`s on `#cta-link` / `#free-cta-link` in `index.html`.
- **Price / page count / product copy** — the `.cta` block in `index.html` (the free starter button lives in `.cta-alt`).
- **Questions** — `PATTERN_QUESTIONS` and `TENDENCY_QUESTIONS` in `assets/app.js`. Keep 15 + 15 and the `scoreOn` values to preserve the scoring formula.
- **Result copy** — `TYPES` in `assets/app.js` (headline, lead, detail per pattern).
- **Free sample / email capture** — the secondary offer is in the `.cta-alt` block at the bottom of `<section class="cta">` (`$0` starter guide, `https://noforcelab.gumroad.com/l/free-starter`). Nothing in the script depends on that position.

## Scoring (mirrors the original coaching-estimate sheet)

- Pattern score: +1 per `yes` on the 15 pattern items (0–15).
- Tendency score: +1 per `yes` on f19/f25/f31, +1 per `no` on the other 12 tendency items (0–15).
- Weeks: pattern 0/2/6 at 0–5/6–10/11+; tendency 0/8/16 at 0–5/6–10/11+.
- Focus estimate = 1 + pattern weeks + tendency weeks (1–23).
- Safety flags on `yes` to f7 (purge urge), f10 (chew/spit), f25 (self-harm). When any is set, the “Before the rest” panel appears directly under the result title, above every score and the CTA, with 988, the National Alliance for Eating Disorders helpline (1-866-662-1235), 741741, and 911.

## Tested

Chromium at 390×844 (primary), 360×740, 430×932, 1024×900: no horizontal overflow, no console errors, intro and quiz fit the viewport without scrolling, CTA opens the Gumroad product in a new tab. All 8 answer-set fidelity runs matched the source scoring exactly.
