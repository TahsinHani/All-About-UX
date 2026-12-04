# Territory 01: Fire · UX Heuristics (COMPLETE)

**Status: complete** (confirmed by the project owner on 2026-12-03). This is the finished
reference territory. **Preserve it exactly**: no redesign, refactor or content changes unless
explicitly asked.

Routes `#fire` (territory page) and `#fire/lab…` (Heuristics Lab) · Element id `fire` · Badge
**Usability Guardian** · 7 fragments. Documented from the code. Quotes come from `src/data/`.

## 1. Identity (`src/data/elements.js`)

| Field      | Value |
| ---------- | ----- |
| Discipline | UX Heuristics |
| Theme      | The Art of Usability |
| Headline   | "Turn Usability Problems Into Better Experiences." |
| Philosophy | "Fire tests and refines. Heuristics are the heat we hold an interface to, to see what cracks." |
| Intro      | "Nielsen's ten usability heuristics, how to spot violations, rate their severity and turn them into better design." |
| Learn list | The ten heuristics · Finding violations · Severity rating · Auditing an interface · Designing the fix |
| Landscape  | "A forge-mountain where interfaces are tested in controlled flame." |
| Job on map | "How to audit a design" |
| Links      | Water → Fire "Patterns become principles" · Fire → Life "Usable for everyone" · Air → Fire "Minds shape principles" |

Fire has two layers:

- **A. The Fire territory page** (`#fire`) uses the shared `TerritoryPage` shell, like the other
  three territories, and has 7 exercises that award the 7 Fire fragments.
- **B. The Heuristics Lab** (`#fire/lab…`) is a deeper, separate sub-area. It is lazy-loaded,
  has its own navigation and its own progress, and never changes Fire's fragments.

## 2. A. Fire territory page (`pages/fire/FirePage.jsx`, `data/fire/page.js`)

- **Hero:** `ForgeArt` (a dedicated SVG with animated sparks and a glowing screen). It is the only
  territory that does not use `TerritoryArt`.
- **Lede:** "Heuristics are the heat we hold an interface to. Learn Jakob Nielsen's ten usability
  heuristics, then use them the way practitioners do: find problems, rate them, and design the fix."
- **Method:** "What a heuristic evaluation is — and isn't". Cards: Independent, then together ·
  Probable, not proven · Context decides. Evidence: NN/g "How to Conduct a Heuristic Evaluation".
- **Closing:** "The forge stays lit." It has the extra **"Enter the Heuristics Lab →"** button,
  which the code calls "the only addition to the Fire page".

| # | Section id | Title | Fragment | Component | Content | How the fragment is earned |
| - | ---------- | ----- | -------- | --------- | ------- | -------------------------- |
| 1 | `codex` | The ten heuristics | `fire.codex` | `HeuristicCodex` → shared `Codex` | `data/heuristics.js` | Open all 10 |
| 2 | `detective` | UX Detective | `fire.detective` | `UxDetective` → shared `Detective` | `data/fire/detective.js` | Identify all 10 violations in a fictional rail checkout (2 parts are done well). Revealing the answers forfeits the fragment (`Detective.jsx:57`) |
| 3 | `violations` | Heuristic Violation Challenge | `fire.violations` | `ViolationChallenge` → `ScenarioQuiz` | `data/fire/violations.js` | Finish all 8 scenarios |
| 4 | `fix` | Fix the Interface | `fire.fix` | `FixTheInterface` | `data/fire/fixInterface.js` | Choose the strongest fix for all 4 sign-up form problems. Some fixes only half-work |
| 5 | `severity` | Severity Ranking | `fire.severity` | `SeverityRanking` | `data/fire/severity.js`, `SEVERITY_SCALE` (0–4) | Rate all 5 findings, then compare |
| 6 | `before-after` | Before and After | `fire.beforeafter` | `BeforeAfter` (drag slider) | `data/fire/beforeAfter.jsx` | Explore all 3 examples |
| 7 | `audit` | Usability Audit | `fire.audit` | `UsabilityAudit` → shared `Audit` | `data/fire/audit.js` | Review all 10 heuristics on your own product. The state persists in `aaux.fire.audit.v1` and the report can be copied to the clipboard |

## 3. B. Heuristics Lab (`pages/fire/lab/`, about 6,200 lines; content in `data/fire/lab/content.js`, about 1,400 lines)

### Information architecture

| Route | View | Purpose |
| ----- | ---- | ------- |
| `#fire/lab` | `LabHome` | Hero "Something feels wrong. Can you spot it?" with a continue CTA, the 10 heuristics grid, a payment before/after slider (01), Play cards, "Common design mistakes", today's Mystery, a heuristic-map teaser, and "Coming soon" cards |
| `#fire/lab/heuristics` | `LibraryPage` | All 10 heuristic cards |
| `#fire/lab/01` … `10` | `LessonPage` | One lesson per heuristic |
| `#fire/lab/experiments` | `ExperimentsPage` | The 10 experiments |
| `#fire/lab/play` | `PlayPage` | Game hub, including "Coming soon" games |
| `#fire/lab/spot` | `SpotTheViolation` | "Find the problems, name the heuristic, explain why, and ignore the decoys." 2 rounds (`basket`, `ledgerly`) |
| `#fire/lab/showdown` | `Showdown` | "Choose between two designs for a specific context, then say why." 6 rounds |
| `#fire/lab/drill` | `RecallDrill` | 10 memory cards with spaced review (1, 3, then 7 days) |
| `#fire/lab/map` | `HeuristicMap` | 13 relations: complementary, overlapping or potentially competing |
| `#fire/lab/notebook` | `Notebook` | Knowledge level per heuristic, achievements, a toggle to hide achievement toasts, and reset |
| `#fire/lab/references`, `about` | `AboutPages` | Sources, and about the Lab |

The Lab nav bar (sticky below the header) has: Heuristics · Experiments · Play · Map · Notebook,
plus a breadcrumb "Fire / Heuristics Lab". The Lab footer links to References, About, "Reset my
Lab progress" (which goes to the Notebook) and "Back to Fire". Each page sets `document.title`
(`labPages.js`).

### Lessons: the 10 heuristics and their experiments

| ID | Heuristic | Handle | Experiment (`exp`) |
| -- | --------- | ------ | ------------------ |
| 01 | Visibility of System Status | "Tell me what's happening" | `upload`: Simulated upload (4 feedback modes) |
| 02 | Match Between the System and the Real World | "Speak my language" | `oven`: Smart oven |
| 03 | User Control and Freedom | "Let me out" | `editor`: Poster editor |
| 04 | Consistency and Standards | "Same thing, same way" | `dialogs`: Save dialogs |
| 05 | Error Prevention | "Stop the slip" | `booking`: Booking form |
| 06 | Recognition Rather than Recall | "Show me, don't quiz me" | `reorder`: Grocery reorder |
| 07 | Flexibility and Efficiency of Use | "Shortcuts for regulars" | `inbox`: Inbox clean-up |
| 08 | Aesthetic and Minimalist Design | "Only what matters" | `trains`: Departure board |
| 09 | Help Users Recognize, Diagnose, and Recover from Errors | "Say what broke and how to fix it" | `signup`: Account sign-up |
| 10 | Help and Documentation | "Help where I'm stuck" | `parcel`: Parcel abroad |

Every lesson page has the same 10 parts, with an "On this page" table of contents:

1. Try it (the experiment)
2. Definition
3. Why it matters
4. Before & after (`LessonSpecimen`, bad and good versions with notes)
5. Common violations
6. Recommendations (typed as UX principle, Pattern or Recommendation)
7. Scenarios
8. Related (relation cards from the map)
9. Quick check (3 questions)
10. References

The hero shows "Lesson N of 10", the handle, a real-world analogy and the knowledge-level meter.
There are previous and next links. Each lesson entry in `L` has the fields `def`, `why`, `exp`,
`expIntro`, `bad`, `good`, `violations`, `recs`, `scenarios`, `quiz`, `refs`. Every heuristic in
`H` has `pub: true`.

### Lab progress model (`state/LabProvider.jsx`, key `aaux.fire.lab.v1`)

- State: `seen`, `practised`, `quiz` (best score of 3), `recall` (`{ lvl, due, days }`), `exp`,
  `spot`, `show`, `drill`, `ach`, `hideAch`, `myst`. The version field is `v: 1`.
- Knowledge levels: **Unseen**; **Seen** (lesson opened); **Practised** (quick check passed);
  **Strong** (drill answered correctly on two different days).
- Days are counted in the visitor's local calendar (`dayNum`). The daily mystery is chosen by
  `dayNum % 3` from 3 mysteries (`signup`/05, `upload`/01, `onboard`/03).
- Achievements (9): First find · Didn't take the bait · Full set · Weighed it up · Undo hero · Five
  from memory · Nothing slipped · Mystery solved · Lab regular (5 experiments).
- All changes go through `update()`, which uses a ref so that several changes in one event build
  on each other. The Lab has its own toast (3.2 s) and its own polite live region (`say()`).

### Lab component kit (`pages/fire/lab/components/`, `specimens/`)

- `ui.jsx`: `Stage`, `Note`, `ResetButton`, `ModeSwitch`, `ResultsTable`, `Meter`,
  `HeuristicChip`, `HeuristicCard`, `SoonCard`, `LabHero`.
- `ExperimentFrame`: a shared layout with "Experiment N · Name", Reset, an optional version
  switch, and the fictional screen on the left with instructions and results on the right.
- Specimens: `LessonSpecimen`, `SpotSpecimen`, `ShowdownSpecimen`, `MysterySpecimen` and
  `parts.jsx` (`MockHeading`, `Pin`, `Spinner`, `Line`, `Zone`).
- `useTimers()`: timeouts cancelled on unmount, for simulated waits. `focusIn()` moves focus
  after the next paint.

### Lab visual rules (`styles/sub-areas/fire-lab.css`, 1,866 lines)

- Every class is prefixed `hl-`. The Lab sits inside `.territory[data-element="fire"]`, so it uses
  Fire's ember palette.
- Lab tokens: `--hl-grid` (accent at 9%), `--hl-surface` (`--earth-800`), `--hl-raised`
  (`--earth-700`).
- **Stage:** a graph-paper "light table" (16px grid lines) that frames each fictional screen.
  Specimens are **light-themed, like real apps**, and use their own literal colours.
- Type: Lab h1 `clamp(2.25rem, 1.4rem + 3.4vw, 4rem)`, h2 `clamp(1.625rem, 1.2rem + 1.6vw, 2.5rem)`,
  h3 1.25rem. `.hl-placard` is an uppercase label at 0.08em tracking. `.hl-caption`, `.hl-soft`
  and `.hl-strong` are text tones. `.hl-cue` is an accent pill. A large lesson number
  (`.hl-bignum`) sits in the hero.
- Responsive: ≤960px games use one column. ≤860px hero, two-column and lesson hero stack.
  ≤720px the Lab bar and lesson table of contents stop being sticky. ≤600px recommendations
  stack. ≤480px the heuristic grid uses one column. Reduced motion stops `.hl-spin`.

## 4. Fire palette (`styles/territory.css`)

Accent `--fire` `#ff7a45`, deep `#c2401c`. Background `--t-bg` `#140b08`, alternate background
`#180d09`. Surfaces `#1f120d` / `#2a1912` / `#3b241a`, line `#4a2e22`. Text: soft `#d9c9b8`,
faint `#bfae9c`, strong `#e5d6c4`, heading `#e8d8c6`. On-accent `#140b08`. Code text `#ffc59e`.
Zone tint `#fff2ea`.

## 5. Patterns from Fire worth reusing (observed, not mandated)

These are documented so later territories can match Fire if the owner wants that. They are
**not** requirements for Air, Water or Life, whose requirements will come from design artifacts.

- Content kept in `data/` with short keys, separate from the components.
- A sub-area under its own route (`#<element>/…`), lazy-loaded, with its own nav, footer and
  storage key, and a class prefix to isolate its CSS.
- A shared frame for experiments, a light specimen on a dark stage, before and after versions,
  and a quick check with spaced review.

## 6. Files

`pages/fire/FirePage.jsx`, `ForgeArt.jsx`, `exercises/` (7) · `pages/fire/lab/**` (35 files) ·
`data/heuristics.js`, `data/fire/**` · `styles/sub-areas/fire-lab.css` plus the exercise CSS (`codex`,
`detective`, `quiz`, `fix-interface`, `severity`, `before-after`, `audit`) · `app/router/routes.js`
(`LAB_ROOT`, `LAB_PAGES`) · `app/App.jsx` (lazy import).
