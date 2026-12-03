# Territory 01 (Fire): Implementation Status

**COMPLETE.** Confirmed by the project owner on 2026-12-03 and verified in the code the same day.
Nothing was changed during the audit.

## Verified checks (2026-12-03)

| Check | Result |
| ----- | ------ |
| `npm run lint` (whole project) | Passes, 0 problems |
| Production build | Passes. The Lab is a separate chunk `HeuristicsLabPage-*.js`, 169 kB (51 kB gzip) |
| TODO / FIXME in Fire or Lab files | None |
| Manual browser test | **Not done in this audit** |

## Fire page: 7 of 7 exercises done

| Section | Fragment | Status | Trigger in code |
| ------- | -------- | ------ | --------------- |
| codex | `fire.codex` | Done | `Codex.jsx:37`: all items read |
| detective | `fire.detective` | Done | `Detective.jsx:57`: all solved and not revealed |
| violations | `fire.violations` | Done | `ScenarioQuiz.jsx:55`: past the last scenario |
| fix | `fire.fix` | Done | `FixTheInterface.jsx:15` |
| severity | `fire.severity` | Done | `SeverityRanking.jsx:148` |
| before-after | `fire.beforeafter` | Done | `BeforeAfter.jsx:13` |
| audit | `fire.audit` | Done | `UsabilityAudit.jsx:46` |

## Heuristics Lab

| Part | Status |
| ---- | ------ |
| Lab home, Library, Experiments hub, Play hub | Done |
| Lessons 01–10 (all `pub: true`), each with 10 parts | Done |
| Experiments 1–10 | Done (all 10 wired in `experiments/index.js`) |
| Quick checks (3 questions per lesson) | Done |
| Spot the Violation (2 rounds), Usability Showdown (6), Recall Drill (spaced review) | Done |
| Daily Mystery (3, rotated by day) | Done |
| Heuristic Map (13 relations) | Done |
| Notebook (levels, 9 achievements, hide toasts, reset) | Done |
| References, About | Done |
| Separate progress (`aaux.fire.lab.v1`), its own toast and live region | Done |

## Visible "Coming soon" placeholders (inside the complete territory)

`SOON` in `data/fire/lab/content.js` is rendered on Lab Home and the Play hub:

- Case studies: Basket&Co (05·09), Ledgerly (01·06), Snackr (06·08)
- Games: Fix This UI, Heuristic Detective

These are intentional placeholders in the shipped UI. Whether they are planned work or will stay
as teasers is **not recorded**, so the owner needs to confirm. Do not build them without instructions.

## Observations (not defects in Fire's behaviour; leave as is unless asked)

- `.hl-bar` and `.t-toc` stick at a hard-coded `top: 69px` (the header height).
- Exercise UI state on the Fire page is not saved, except for the Audit. Fragments are saved.
- Site-wide issues are listed in [DEVELOPMENT_STATUS.md](../../project-memory/DEVELOPMENT_STATUS.md).
