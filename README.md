# NoForceLab — 30-Second Pattern Read

A static, dependency-free landing funnel for the NoForceLab US edition. Three screens:
intro (with question 01) → questions 02 to 10 (about 30 seconds in total) → result with one plain reason,
one thing to try tonight, a one-line copyable share card, and a $29 Gumroad CTA with a sticky buy bar.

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
  (`.getbox` lists the three things the reader gets and sits BELOW question 01, which is the
  `.first-q` block on the same screen; styles in `assets/styles.css`).
- **First question on the intro screen** — `#q1-text` / `#q1-answers` in `index.html`. Its prompt is
  filled from `QUESTIONS[0]` by `renderIntroQuestion()`; change the question text in `assets/app.js`
  only. Tapping an answer there is what starts the read (see Analytics).
- **Gumroad link** — `assets/app.js` (`GUMROAD_URL` and `GUMROAD_FREE_URL`) and the `href`s on `#cta-link` / `#free-cta-link` in `index.html`.
- **Price / page count / product copy** — the `.cta` block in `index.html` (the free starter button lives in `.cta-alt`). The sticky buy bar is `#buybar` at the end of `index.html`.
- **Questions** — `PATTERN_QUESTIONS` (7 items) and `SAFETY_QUESTIONS` (3 items) in `assets/app.js`. Keep every `safetyFlag` item to preserve the crisis-screen trigger.
- **Result copy** — `TYPES` in `assets/app.js` (`reason`, `name`, `lead`, `detail`, `tonight`, `tonightWhy`, `share` per pattern).
  `share` is the plain one-line text copied by the share card (`.share` in `index.html`, under the
  Tonight card). It carries no link and is hidden on the safety result.
- **Free sample / email capture** — the secondary offer is in the `.cta-alt` block at the bottom of `<section class="cta">` (`$0` starter guide, `https://noforcelab.gumroad.com/l/free-starter`). Nothing in the script depends on that position.

## Questions and scoring (compressed 2026-12-18)

10 questions total (`TOTAL = 10`, counter `01 / 10` → `10 / 10`):

- **Part 1: How you eat — 7 items:** f16 (food on my mind), f6 (limit eating window), f2 (swap for a “safer” food), f5 (eat only a little), f13 (snack on impulse, feel low), f3 (eat what I didn’t want, regret), f12 (sleep and bedtime irregular).
- **Part 2: A quick check-in — 3 safety items:** f7 (purge urge), f10 (chew/spit), f25 (self-harm). Yes on any of these sets the same flags as before and shows the “Before the rest” panel directly under the result title, with 988, the National Alliance for Eating Disorders helpline (1-866-662-1235), 741741, and 911. The sticky buy bar stays hidden on that result, and the “Tonight” card and the share card are not shown.

Question 01 (f16) is answered on the intro screen (`.first-q`); questions 02 to 10 are on the quiz screen.
Going back from question 02 returns to the intro with question 01 still selected.

Result logic (`evaluate()` in `assets/app.js`):

- `restrict = f6 + f2 + f5`, `mood = f13 + f3`, `rhythm = f12 + f16`, `night = f12 + f13`; the largest wins, ties in that order (restrict → mood → rhythm → night). Zero yes answers → `clear`.
- Result types: `restrict_rebound`, `stress_eat`, `irregular`, `night_reward`, `clear`.
- `quiz_complete` sends `result_type`, `signal_count` (0–7), `safety_flag` (`yes`/`no`).

## Analytics

- GA4 web stream `G-FV0WCYQ48Y`; events `quiz_start` (`entry: 'intro'` fired once when the first answer on the intro screen is tapped, `entry: 'retake'` when Retake is pressed), `quiz_complete`, `gumroad_click` (`product`, `price_usd`, `cta_position`: `sticky` for the bottom bar, `inline` for the in-page links).
- Copying the share line does not send an event; the share line ships no link.
- UTM tags / referrer are stored in `sessionStorage['nfl_traffic']` and sent as `source_*` params. No other storage, no cookies.

## Sticky buy bar

- 68 px bar fixed to the bottom of the result screen (48 px button), hidden when the safety result is shown, and hidden while the in-page `.cta` card is at least 35% in view (IntersectionObserver) so the same offer never appears twice.
- `body.buybar-open` adds 88 px bottom padding while the bar is on.

## Tested

Chromium headless, 2026-12-26 (Muse funnel pass): 375×667, 360×740, 390×844, 430×932, 1024×900. On every size title, question 01 and its three answers sit inside the first viewport without scrolling, the “What you walk away with” box sits below question 01, 0 console errors, 0 horizontal overflow, 0 middle dots (U+00B7). Every one of the 5 result types + safety path walks end-to-end: first tap fires `quiz_start` `{entry:'intro'}` once (none before any tap), back returns to question 01 picked, Retake resets to the intro and fires `quiz_start` `{entry:'retake'}`. Share line matches the pattern, has no link, Copy writes it to the clipboard and shows “Copied” for 1.8 s; share card hidden on the safety result. Sticky bar shown on result, hidden with the CTA card in view, hidden on the safety result. Report: `noforcelab-funnel-qa/2026-12-26/verify_report.json`.

Earlier run (2026-12-21): 390×844 and 360×740, all-“Not sure” path, dataLayer `gumroad_click` with `cta_position` `sticky`/`inline`.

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
