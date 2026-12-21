# Plateau Check — 1-minute plateau self-check (`/plateau/`)

A standalone 8-step plateau diagnostic (7 questions + 1 safety check-in), built from 154 real
1:1 diet coaching chats. **Korean and English are fully separate pages** — each one has its own
copy, its own currency, its own CSS and JS. There is no on-page language switch.

```
plateau/index.html        language router: /plateau/ → ko/ or en/ (browser language, ?lang= overrides)
plateau/ko/index.html     Korean only · KRW only (₩4,900 single / ₩14,900 5-pack)
plateau/ko/app.js         Korean questions, scoring, result copy, paywall
plateau/ko/styles.css     design system (deep teal + cream + warm grey; 48–58px buttons)
plateau/en/index.html     English only · USD only ($4.99 single / $14.99 5-check pack)
plateau/en/app.js         English questions, scoring, result copy, paywall
plateau/en/styles.css     design system (English typography stack)
```

Shared assets (fonts, emblem, cover, OG image) load from `../assets/` (root-relative `../../assets/`).
No build step, no cookies, no third-party requests except GA4.

## URLs

| URL | What it is |
|---|---|
| `/plateau/` | Router. `navigator.language` → `ko/` when it starts with `ko`, else `en/`. `?lang=ko\|en` forces a side. Other query params (`utm_*`, `mode`) are passed through. |
| `/plateau/ko/` | Korean page, KRW only. No `$`, no English copy (brand name NoForceLab, e-mail and the Inter numeral face are the only Latin). |
| `/plateau/en/` | English page, USD only. No `₩`, no Hangul. |
| `/plateau/ko/?mode=paywall` | Paywall preview: only the #1 cause title is shown; detail is blurred behind an unlock CTA. |
| `/plateau/en/?mode=paywall` | Same, English. |

Internal consultation IDs (`C001`…) are **not shown** on either page. Trust is carried by
"154 real 1:1 diet coaching chats" / "154건의 실제 1:1 다이어트 상담 데이터 분석 기반" plus the
counts per cause.

## Result screen (v2)

1. **Verdict hero** (deep teal): `{stuck for} · #1 cause`, the cause title, and the one thing to
   stop doing today.
2. **What you already know** (`.known`, warm red panel): blunt, a little withering — the part the
   reader already knows and keeps skipping.
3. **The twist nobody tells you** (`.twist`, teal panel): the counter-intuitive principle from the
   coaching chats, told like a secret — the "oh, so *that's* why" moment.
4. Evidence line (consultation counts), secondary causes, timing exceptions (`divergence`),
   next-48-hours action list.
5. Offer: KO — launch card with ₩4,900 single / ₩14,900 5-pack (₩2,980 a check) and an
   "open, tell me by e-mail" mailto button; EN — $4.99 / $14.99 launch pricing, then the
   Effortless Diet $29 upsell (struck $49) and the free 10-page starter.
6. Legal note, footer.
7. Sticky bottom CTA: paywall unlock (locked) · KO e-mail notify · EN "Get Effortless Diet — $29".
   Below the fold / hidden while the offer card is at least 35% in view, hidden for safety results.

### Two-track delivery (2026-12-21 15:56 ET direction)

Every cause ships two copy fields in `CAUSES`:

- `known` — what the reader likely already knows. Tone: slight shock + wit; "you know this and
  you're still doing it, and that's what's making it bigger."
- `twist` — the counter-intuitive principle they likely don't know. Tone: like letting them in on
  a secret; curiosity, an "aha", and an urge to try it today.

## Paywall preview (`?mode=paywall`)

- After the last question: hero shows the #1 cause title only. `.verdict-stop` and the whole
  `#locked-zone` (known, twist, evidence, secondary, divergence, 48-hour list) get `filter: blur(7px)`
  (`#screen-result.is-paywalled .lockable`). The paywall card shows the price and an unlock button;
  the offer card is hidden; the sticky bar appears once the paywall card scrolls out of view.
- `CHECKOUT_URL` (top of `app.js`) is empty for now. While it is empty, clicking unlock is a
  **preview unlock**: the blur comes off, a notice says checkout isn't connected, GA receives
  `plateau_unlock_click` with `via: 'preview'`. Put a payment link there to turn the button into
  the real checkout; `via` becomes `'checkout'`.
- **Safety results are never gated** — if any safety answer is "yes", the paywall is skipped, the
  full report and crisis panel are shown, and the sticky bar is hidden.

## Scoring (`evaluate()`)

Points per answer feed 8 causes; the highest wins; ties follow coach priority
(`shame_loop › sleep_caffeine › restrict_rebound › gut_reflex › stress_night › cycle_water ›
carb_salt_gap › fake_hunger`). Any other cause with ≥ 2 points shows as "also showing up"
(max 2). All-zero answers → `clear`. A "yes" on any of the 3 safety items shows the safety panel
at the top of the result (KO: 109 / 1577-0199 / 119; EN: 988 / 1-866-662-1235 /
Text ALLIANCE to 741741 / 911).

## Analytics

GA4 web stream `G-FV0WCYQ48Y`. Every event carries `lang` (`ko`/`en`) and `mode` (`full`/`paywall`),
plus `source_*` from `sessionStorage['nfl_traffic']` (UTM / referrer).

- `plateau_start` (`entry`)
- `plateau_complete` (`result_type`, `safety_flag`, `secondary_count`, `stuck_for`)
- `plateau_paywall_view` (`result_type`) — paywall mode, non-safety result
- `plateau_unlock_click` (`result_type`, `via`: `preview` | `checkout`)
- `plateau_cta_click` (`target`: `notify` | `book` | `free`, `cta_position`: `sticky` | `inline`)

## Tested

Headless Chromium at 390×844 and 360×740: 477/477 checks (`tmp/plateau-test/test_plateau_v2.py`) —
language/currency isolation (KO: no `$`, no stray English; EN: no Hangul, no `₩`), no `C###`
IDs, 7 answer combinations → 7 different causes, safety path, clear path, paywall blur/unlock,
safety never gated, router redirects, GA events, 0 console errors, no horizontal overflow.
Screenshots: `browser/plateau-v2-ko-intro.png`, `plateau-v2-ko-paywall.png`,
`plateau-v2-en-intro.png`, `plateau-v2-en-result.png` (+ full-page variants).

Logic doc: `athq/pickle/plateau-logic-2026-12-21.md` · analysis `athq/pickle/plateau_analysis.py`
→ `athq/pickle/plateau-analysis-2026-12-21.json`.
