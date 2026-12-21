# Plateau Check — 1-minute plateau self-check (`/plateau/`)

A standalone KO/EN micro-diagnostic: 8 steps (7 questions + 1 safety check-in) → a result
report with the #1 cause of a weight plateau, timing exceptions, one action for the next
48 hours, one thing to skip, planned pricing (not live), and the Effortless Diet upsell.

Logic doc (sources, counts, scoring): `athq/pickle/plateau-logic-2026-12-21.md`
Analysis script: `athq/pickle/plateau_analysis.py` → `athq/pickle/plateau-analysis-2026-12-21.json`

```
plateau/index.html          all three screens (intro, quiz, result)
plateau/assets/styles.css   design system (deep teal + cream + warm grey; 48–58px buttons)
plateau/assets/app.js       questions, scoring, result copy (KO/EN), GA4
```

Shared assets (fonts, emblem, cover) are loaded from `../assets/`. No build step, no cookies.

## Language

- Default: `?lang=ko|en` → saved choice (`localStorage['nfl_plateau_lang']`) → browser
  language (`ko*` → Korean, else English).
- The KO/EN switch sits at the top-right of every screen and re-renders the current screen.

## Scoring (implemented in `evaluate()`)

Points per answer feed 8 causes; the highest score wins; ties follow the coach priority
order (`shame_loop › sleep_caffeine › restrict_rebound › gut_reflex › stress_night ›
cycle_water › carb_salt_gap › fake_hunger`). Any other cause with ≥ 2 points is shown as
"also showing up" (max 2). All zero answers → `clear`. A "yes" on any of the 3 safety
items shows the safety panel at the top of the result (988 / 1-866-662-1235 / 741741 / 911
for EN; 109 / 1577-0199 / 119 for KO).

## Analytics

GA4 web stream `G-FV0WCYQ48Y` (same as the root funnel). Events:
`plateau_start` (`entry`, `lang`), `plateau_complete` (`result_type`, `safety_flag`,
`secondary_count`, `lang`, `stuck_for`), `plateau_cta_click` (`target`: `book`/`free`),
`plateau_lang` (`lang`). UTM/referrer are stored in `sessionStorage['nfl_traffic']`.

## Tested

Headless Chromium at 390×844 and 360×740 (mobile, touch): 7 answer combinations map to 7
different causes, the safety path, the all-clear path, KO/EN switch, 0 console errors, no
horizontal overflow, GA4 dataLayer events. See `athq/pickle/log.md` (2026-12-21).
