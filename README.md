# NoForceLab — 30-Second Pattern Read

A static, dependency-free landing funnel for the NoForceLab US edition. Three screens:
intro → 10-question pattern read (about 30 seconds) → result with one plain reason,
one thing to try tonight, and a $29 Gumroad CTA with a sticky buy bar.

```
index.html            all three screens (intro, quiz, result)
assets/styles.css     design system + layout
assets/app.js         questions, scoring, navigation, result rendering
assets/fonts.css      self-hosted webfonts (no third-party requests)
assets/cover.jpg      book cover thumbnail for the CTA
assets/emblem.svg     brand emblem (also the favicon)
```

There is no build step, no framework, and no cookies.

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

- **Intro copy and the "what you walk away with" preview** — the `.intro` block in `index.html`
  (`.getbox` lists the three things the reader gets; styles in `assets/styles.css`).
- **Gumroad link** — `assets/app.js` (`GUMROAD_URL` and `GUMROAD_FREE_URL`) and the `href`s on `#cta-link` / `#free-cta-link` in `index.html`.
- **Price / page count / product copy** — the `.cta` block in `index.html` (the free starter button lives in `.cta-alt`). The sticky buy bar is `#buybar` at the end of `index.html`.
- **Questions** — `PATTERN_QUESTIONS` (7 items) and `SAFETY_QUESTIONS` (3 items) in `assets/app.js`. Keep every `safetyFlag` item to preserve the crisis-screen trigger.
- **Result copy** — `TYPES` in `assets/app.js` (`reason`, `name`, `lead`, `detail`, `tonight`, `tonightWhy` per pattern).
- **Free sample / email capture** — the secondary offer is in the `.cta-alt` block at the bottom of `<section class="cta">` (`$0` starter guide, `https://noforcelab.gumroad.com/l/free-starter`). Nothing in the script depends on that position.

## Questions and scoring (compressed 2026-12-18)

10 questions total (`TOTAL = 10`, counter `01 / 10` → `10 / 10`):

- **Part 1 · How you eat — 7 items:** f16 (food on my mind), f6 (limit eating window), f2 (swap for a “safer” food), f5 (eat only a little), f13 (snack on impulse, feel low), f3 (eat what I didn’t want, regret), f12 (sleep and bedtime irregular).
- **Part 2 · A quick check-in — 3 safety items:** f7 (purge urge), f10 (chew/spit), f25 (self-harm). Yes on any of these sets the same flags as before and shows the “Before the rest” panel directly under the result title, with 988, the National Alliance for Eating Disorders helpline (1-866-662-1235), 741741, and 911. The sticky buy bar stays hidden on that result and the “Tonight” card is not shown.

Result logic (`evaluate()` in `assets/app.js`):

- `restrict = f6 + f2 + f5`, `mood = f13 + f3`, `rhythm = f12 + f16`, `night = f12 + f13`; the largest wins, ties in that order (restrict → mood → rhythm → night). Zero yes answers → `clear`.
- Result types: `restrict_rebound`, `stress_eat`, `irregular`, `night_reward`, `clear`.
- `quiz_complete` sends `result_type`, `signal_count` (0–7), `safety_flag` (`yes`/`no`).

## Analytics

- GA4 web stream `G-FV0WCYQ48Y`; events `quiz_start` (intro/retake), `quiz_complete`, `gumroad_click` (`product`, `price_usd`, `cta_position`: `sticky` for the bottom bar, `inline` for the in-page links).
- UTM tags / referrer are stored in `sessionStorage['nfl_traffic']` and sent as `source_*` params. No other storage, no cookies.

## Sticky buy bar

- 68 px bar fixed to the bottom of the result screen (48 px button), hidden when the safety result is shown, and hidden while the in-page `.cta` card is at least 35% in view (IntersectionObserver) so the same offer never appears twice.
- `body.buybar-open` adds 88 px bottom padding while the bar is on.

## Tested

Chromium headless at 390×844 and 360×740 (mobile, touch): intro fits the viewport without scroll; every one of the 5 result types + safety path + all-“Not sure” path walks end-to-end; 0 console errors; no horizontal overflow; sticky bar shown on result, hidden with the CTA card in view, hidden on the safety result; dataLayer receives `quiz_start`, `quiz_complete`, and `gumroad_click` with `cta_position` `sticky`/`inline`.

## Blindspot micro-quiz engine (`/blindspot/`)

A separate, JSON-driven micro-quiz front door lives in `blindspot/` (`/blindspot/?q=slug`).
The files above are unchanged by it. To add a thread-matched quiz, edit
`blindspot/quizzes.json` only — see `blindspot/README.md`.

## Plateau Check (`/plateau/ko/` · `/plateau/en/`)

A standalone 1-minute plateau self-check, split into two fully separate pages (v2, 2026-12-21):
`/plateau/ko/` is Korean only / KRW only (₩4,900 single, ₩14,900 5-pack) and `/plateau/en/` is
English only / USD only ($4.99 single, $14.99 5-check pack, then the $29 Effortless Diet upsell).
`/plateau/` redirects by browser language (`?lang=ko|en` forces a side). 7 questions + 1 safety
check-in → verdict hero (#1 cause + what to stop today) → "what you already know" + "the twist
nobody tells you" → timing exceptions → 48-hour actions → offer. `?mode=paywall` previews a locked
report (title visible, detail blurred, unlock CTA). Shares `assets/fonts.css`, `assets/emblem.svg`,
`assets/cover.jpg`; copy and scoring live in `plateau/ko/app.js` and `plateau/en/app.js`.
Details: `plateau/README.md`. Logic doc: `athq/pickle/plateau-logic-2026-12-21.md`.
The root funnel and blindspot files are unchanged.
