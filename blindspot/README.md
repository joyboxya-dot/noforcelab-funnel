# NoForceLab — Blindspot micro-quiz engine (`/blindspot/`)

A lightweight, JSON-driven front door for `@noforcelab` threads. One static page serves
many short self-checks. Each thread post points to the check that matches its hook:

```
https://joyboxya-dot.github.io/noforcelab-funnel/blindspot/                  → default quiz ("blindspot")
https://joyboxya-dot.github.io/noforcelab-funnel/blindspot/?q=muscle-drain   → "Eating less — and nothing's moving?"
https://joyboxya-dot.github.io/noforcelab-funnel/blindspot/?q=macro-trap     → "Hitting your macros — and still wiped out?"
https://joyboxya-dot.github.io/noforcelab-funnel/blindspot/?q=3pm-crash      → "That 3 p.m. crash isn't a willpower problem"
https://joyboxya-dot.github.io/noforcelab-funnel/blindspot/?q=myth-or-fact   → "3 food myths almost everyone still believes" (Myth or Fact, score mode)
```

An unknown or missing `?q=` falls back to `defaultQuiz` — no dead links.

The existing 10-question funnel at the repository root is not touched by this folder.

## Files

```
blindspot/index.html          shell: loading / error / intro / quiz / result
blindspot/quizzes.json        ALL quiz data — the only file to edit to add a quiz
blindspot/assets/app.js       engine: URL slug, scoring, rendering, GA4 events
blindspot/assets/styles.css   warm paper + warm grey + deep teal single accent
blindspot/assets/*.woff2      self-hosted fonts (copied from ../assets)
blindspot/assets/cover.jpg    book cover thumbnail for the result CTA
```

No build step, no framework, no cookies.

## Add a quiz (the whole point of this engine)

1. Open `quizzes.json`.
2. Copy any block inside `"quizzes"` and give it a new slug key (lowercase letters, digits,
   `-` only, e.g. `"4am-hunger"`). The slug is the URL: `/blindspot/?q=4am-hunger`.
3. Edit `title`, `description`, `eyebrow`, `headline`, `lead`, `micro`, and `questions`.
   - Each question has `prompt`, optional `weight` (default `1`), and `options`.
   - Each option is `{ "label": "...", "type": "<archetype key>" }`.
   - Options are rendered in order; 3–4 options × 3–5 questions is the sweet spot
     (about 20–30 seconds).
   - `tieBreak` lists the archetype keys in priority order when scores are equal.
   - Optional `peek`: up to 3 rows of `{ "b": "headline", "i": "one line" }` shown on the intro
     as "What you walk away with". The heading and tag come from `ui.peekHead` / `ui.peekTag`
     (quiz-level `peekHead` / `peekTag` override them). Without `peek` the block stays hidden.
4. Commit and push. GitHub Pages serves the new `?q=` link in about a minute. No new page,
   no HTML edit.

Result copy ("why this happens" + "try this tomorrow") lives once in `"archetypes"` and is
shared by every quiz:

| key | name |
|---|---|
| `muscle_drain` | The Muscle-Drain Cutter |
| `macro_trap` | The Micronutrient-Empty Macro Tracker |
| `crash_loop` | The 3 PM Crash & Cortisol Loop |
| `all_or_nothing` | The All-or-Nothing Resetter |

To add a new archetype, add its key to `"archetypes"` and include it in every quiz's
`tieBreak` (or leave it out — `app.js` appends any missing key in object order).

## Scoring

- **Archetype mode (default)** — each answer adds `question.weight × option.weight`
  (default 1) to its archetype. Highest total wins; ties go to the first key in the quiz's
  `tieBreak`. The first question option in each quiz is the quiz's own archetype, so an
  all-first-option run returns it.
- **Score mode (`"resultMode": "score"`)** — for Myth or Fact / True–False quizzes. Each
  option has `"correct": true | false` (no `type`), the score is the number of correct
  answers, and the result is read from the quiz's own `"results": { "0": {...}, "1": {...}, ... }`
  (same fields as an archetype: `name`, `reason`, `why[]`, `tomorrow`, `tomorrowWhy`).
  GA4 `result_type` is `score_<n>`. A score-mode quiz may also override the shared `ui`
  labels per quiz: `whyLabel`, `tomorrowLabel`, `ctaEyebrow`, `ctaTitle`, `ctaBody`, `ctaBridge`.
  Example: `?q=myth-or-fact` (3 questions, results 0–3).

## Result CTA

Shared links in `quizzes.json` → `cta`:

- `precision` → `https://joyboxya-dot.github.io/noforcelab-funnel/?utm_source=blindspot_quiz`
  (the 10-question Pattern Read)
- `free` → `https://noforcelab.gumroad.com/l/free-starter` (10-page starter PDF, $0)
- `book` → `https://noforcelab.gumroad.com/l/effortless-diet` ($29 full guide)

The result leads with free, genuinely useful explanation (`why`), then one small action
(`tomorrow`), then the CTA card.

## GA4

Measurement ID `G-FV0WCYQ48Y` (same web stream as the root funnel).

| event | parameters |
|---|---|
| `blindspot_start` | `quiz` (slug), `entry` (`intro` / `retake`) |
| `blindspot_complete` | `quiz`, `result_type` (archetype key), `answers` |
| `blindspot_cta_click` | `quiz`, `result_type`, `cta_target` (`precision` / `free` / `book`) |

UTM tags (or the referrer host) are stored in `sessionStorage['nfl_blindspot_traffic']`
and attached to every event as `source_utm_*` / `source_referrer`.

> Live verification clicks are real hits on the GA4 property. Filter or note them in metrics
> logs (same practice as the root funnel's 2026-12-18 test events).

## Run locally / test

```bash
cd noforcelab-funnel
python3 -m http.server 8000
# http://localhost:8000/blindspot/
# http://localhost:8000/blindspot/?q=muscle-drain
```

`/workspace/tmp/blindspot-test/test_blindspot.py` serves the repo root, walks every quiz and
every archetype at 390×844 and 360×740, checks button heights (≥48 px), viewport fit, CTA
hrefs, the URL slug fallback, and the GA4 `dataLayer` events. `live_verify.py` repeats the
check against the GitHub Pages URL. `test_blindspot_1221.py` adds the score-mode quiz
(`myth-or-fact`): all 8 answer combinations → expected `results[n]`, label overrides, CTA
events, and viewport fit (skips score-mode quizzes in the archetype walk).

## Copy guardrails

- Educational reflection, not a medical diagnosis; no weight numbers, no “you will lose X”,
  no calorie prescriptions, no 1:1 coaching language.
- The result never tells anyone to fast, skip meals, or cut food. The “tomorrow” action is
  always an addition (a real breakfast, a new color on the plate, a normal next choice).
- Root funnel's crisis resources are kept in the result footer (988, NEDA 1-866-662-1235).
