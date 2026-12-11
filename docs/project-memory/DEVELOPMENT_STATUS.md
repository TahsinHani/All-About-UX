# Development Status: UX Playground

Last updated: **2026-12-03**. The status comes from the code plus the owner's confirmation. No
application files were changed while writing these docs.

## Resume checkpoint (2026-12-03)

- **Active territory:** Air (02). The UX Psychology Playground sub-area (`#air/playground`) is
  implemented and verified; see [its spec](../territories/territory-02/TERRITORY_SPEC.md). Life's WCAG
  Playground (`#life/wcag`) and Water's UX Laws (`#water/laws`) were finished before it; see the
  [Life spec](../territories/territory-04/TERRITORY_SPEC.md) and the [Water spec](../territories/territory-03/TERRITORY_SPEC.md).
- **Completed:** Fire, including the Heuristics Lab (`docs/territories/territory-01/`). Preserve it exactly.
- **Waiting:** no territory awaits artifacts now. Air, Water and Life await the owner's review.
- **App code changed by Claude so far:** the UX Laws sub-area (new files under `src/pages/water/ux-laws/`,
  `src/data/water/ux-laws/` and `src/styles/sub-areas/water-laws.css`), plus small additions to `routes.js`, `app/App.jsx`,
  `WaterPage.jsx` (entry button) and `styles/index.css`; the WCAG Playground sub-area (new files under
  `src/pages/life/wcag/`, `src/data/life/wcag/` and `src/styles/sub-areas/life-wcag.css`), plus small additions to
  `routes.js`, `app/App.jsx`, `LifePage.jsx` (entry button) and `styles/index.css`; the UX Psychology
  Playground sub-area (new files under `src/pages/air/playground/`, `src/data/air/playground/` and
  `src/styles/sub-areas/air-playground.css`), plus small additions to `routes.js`, `app/App.jsx`, `AirPage.jsx`
  (entry button) and `styles/index.css`.
- **Where things are:** concept and architecture in [PROJECT_OVERVIEW](PROJECT_OVERVIEW.md);
  decisions in [DECISION_LOG](DECISION_LOG.md); tokens and UI in [GLOBAL_DESIGN_SYSTEM](GLOBAL_DESIGN_SYSTEM.md);
  rules in `CLAUDE.md`.

## Exact next action

1. The owner commits the pending Air Playground work.
2. The owner asks for the first specialist run: `ux-theory-reviewer`, producing
   `reviews/concept-task-coverage.md`. Then design system, then visual and accessibility, one per
   session.
3. The owner picks which findings to act on.

The owner's review of the three sub-areas and their open questions (in each brief or spec) is still
pending.

## Territory status

| Folder | Territory | Status | Notes |
| ------ | --------- | ------ | ----- |
| `territory-01` | **Fire**: UX Heuristics, plus the Heuristics Lab | **Complete** (owner confirmed) | The reference territory. Preserve it exactly. See [brief](../territories/territory-01/TERRITORY_BRIEF.md) and [status](../territories/territory-01/IMPLEMENTATION_STATUS.md) |
| `territory-02` | Air: UX Psychology, plus the UX Psychology Playground sub-area | **UX Psychology Playground implemented** (2026-12-03) | The existing page is unchanged except for an "Enter UX Psychology Playground" button. See [brief](../territories/territory-02/TERRITORY_BRIEF.md) and [spec](../territories/territory-02/TERRITORY_SPEC.md) |
| `territory-03` | Water: UX Laws, plus the UX Laws sub-area | **UX Laws sub-area implemented** (2026-12-03) | The existing page is unchanged except for an "Enter UX Laws" button. See [brief](../territories/territory-03/TERRITORY_BRIEF.md) and [spec](../territories/territory-03/TERRITORY_SPEC.md) |
| `territory-04` | Life: WCAG Accessibility, plus the WCAG Playground sub-area | **WCAG Playground implemented** (2026-12-03) | The existing page is unchanged except for an "Enter WCAG Playground" button. See [brief](../territories/territory-04/TERRITORY_BRIEF.md) and [spec](../territories/territory-04/TERRITORY_SPEC.md) |
| — | Earth: Balance Challenge (`#balance`) | Working (8 scenarios) | Not one of the four territories. Its status in the plan is **not recorded** |

"Awaiting artifacts" does **not** mean the pages are empty. Air, Water and Life already have
complete, working territory pages from the earlier build. What waits is the *additional*
functionality, which is not defined yet.

## Health checks (2026-12-03)

| Check | Result |
| ----- | ------ |
| `npm run lint` | Passes, 0 problems |
| Production build | Passes (233 modules). Main JS 474 kB (156 kB gzip), CSS 167 kB (33 kB gzip). Sub-area chunks: Lab 169 kB, UX Laws 243 kB, WCAG 89 kB, Air Playground 81 kB |
| Tests | None (no test framework) |
| Version control | Git, `main`, GitHub remote `origin` |
| Deployment | GitHub Pages workflow exists. Whether it has run successfully is not verified |

## Complete

- [x] Site shell: header and responsive menu, footer (sources, progress reset), skip link, announcer and toast
- [x] Hash router with titles, scroll reset and focus management. The Lab is lazy-loaded
- [x] Progress: 27 fragments, 5 badges, `localStorage`
- [x] Home: hero, Knowledge Map (links and tensions), Earth Balance globe, territory list
- [x] **Fire territory (complete):** 7 of 7 exercises and the full Heuristics Lab
- [x] Air, Water and Life base pages (6, 6 and 7 exercises): working, kept as they are
- [x] Earth Balance Challenge
- [x] Tooling (ESLint, Prettier), README, deploy workflow
- [x] Context documentation (this set)

## Unfinished / pending

- [ ] **Air / UX Psychology Playground:** owner review; open questions in the [Air spec §6](../territories/territory-02/TERRITORY_SPEC.md#6-open-questions-for-the-owner)
- [ ] **Life / WCAG Playground:** owner review; open questions in the [Life brief](../territories/territory-04/TERRITORY_BRIEF.md)
- [ ] **Water / UX Laws:** owner review; open questions in the [Water brief](../territories/territory-03/TERRITORY_BRIEF.md)
- [ ] Heuristics Lab "Coming soon" items, visible in the UI: case studies Basket&Co, Ledgerly and
      Snackr; games Fix This UI and Heuristic Detective. **Whether these are planned work is not recorded**
- [ ] Confirm Pages Source is "GitHub Actions" and that a deploy succeeded
- [ ] Record the target audience (needed for the Purpose section in `CLAUDE.md`)
- [ ] Decide whether `_original-build/` stays on disk (it is git-ignored)

## Missing until the owner provides information or artifacts

- Whether Earth (Balance) gets new work too.
- Whether the Lab's "Coming soon" items are in scope.
- How `src/` was produced from `_original-build/` (reconstructed from the minified build? unconfirmed).
- Whether the scope of "Clear my progress" (issue 3 below) is intended.
- The target audience.

## Known issues and observations (verified in code, not fixed; leave as they are unless asked)

| #  | Issue | Where | Notes |
| -- | ----- | ----- | ----- |
| 1  | The site header has only `-webkit-backdrop-filter`, so Firefox shows no header blur | `styles/layout/header.css:5` | Inherited from the original build. `.t-toc` and `.hl-bar` have both properties |
| 2  | Sticky offsets are hard-coded (`69px`, `140px`, `scroll-padding-top: 88px`) | `territory.css`, `fire-lab.css`, exercise CSS, `base.css` | Fragile if the header height changes |
| 3  | "Clear my progress" resets only `aaux.progress.v1`. Tension answers and the Fire and Life audit checklists stay | `SiteFooter.jsx`, `ProgressProvider.jsx` | The Lab has its own reset. Needs confirmation whether this is intended |
| 4  | Accent colours are duplicated outside the tokens | `data/elements.js` `ELEMENT_COLORS`, `Hero.jsx`, `BalancePage.jsx` | Changing a token will not update these |
| 5  | Status colours (`#6fd39a`, `#ff8b8b`) are hard-coded | `components.css` | — |
| 6  | Media query syntax is mixed (`width<=` and `max-width:`) | air, balance, life and water exercise CSS | Cosmetic |
| 7  | `seededShuffle` only works for distinct small integers (0–10) | `utils/seededShuffle.js` | Every current caller meets this |
| 8  | Google Fonts is the only third-party request | `index.html` | The privacy message refers to progress data |
| 9  | No automated tests | — | — |
| 10 | Some exercises keep their content inside the component instead of in `src/data/` | Water: Fitts, Hick, Jakob, Gestalt. Life: Keyboard | Differs from the README convention (D4) |

## Change log

| Date       | Change |
| ---------- | ------ |
| 2026-12-03 | Audit. Added CLAUDE.md, PROJECT_CONTEXT.md, TASK_TRACKER.md and DESIGN_SYSTEM.md. No app code changed |
| 2026-12-03 | Docs reorganised into `docs/project-memory/` and `docs/territories/territory-01…04/`. The root docs were moved, not duplicated |
| 2026-12-03 | The owner confirmed Fire is the completed territory and that Air, Water and Life await design artifacts. Territory folders renumbered by content (01 Fire, 02 Air, 03 Water, 04 Life). Fire brief and implementation status written in detail. Placeholder briefs for the other three. No app code changed |
| 2026-12-03 | Added the token-efficiency, artifact, session-completion and compaction rules to CLAUDE.md (D26). No app code changed |
| 2026-12-03 | Resume checkpoint, exact next action and decisions D27–D29 added before compaction. No app code changed |
| 2026-12-03 | **Water: UX Laws sub-area** built from the owner's artifact at `#water/laws` (54 exhibits, 12 experiments, 4 games, map, search, achievements; storage `aaux.water.museum.v1`). The only Water page change is the entry button. Added `TERRITORY_SPEC.md`, updated the Water brief, D30–D34. Lint and build pass; browser smoke test passed 38 of 38 checks |
| 2026-12-03 | **Life: WCAG Playground sub-area** built from the owner's artifact at `#life/wcag` (all 86 WCAG 2.2 criteria; Learn, Practise, Reference, Glossary; 6 games with spaced repetition; Display settings; storage `aaux.life.wcag.v1` and `aaux.life.wcag.display.v1`). The only Life page change is the entry button. Added the Life `TERRITORY_SPEC.md`, rewrote the Life brief, D35–D38. Lint and build pass; browser smoke test passed 72 of 72 checks |
| 2026-12-03 | **Air: UX Psychology Playground sub-area** built from the owner's artifact at `#air/playground` (24 concepts in 6 categories with exhibit pages; 6 playable experiments; Mind Reader and the Decision Trap; Notebook with spaced reviews, badges and bookmarks; Ethics; storage `aaux.air.playground.v1`; links to UX Laws). The only Air page change is the entry button. Added the Air `TERRITORY_SPEC.md` and `artifacts/README.md`, rewrote the Air brief, D39–D42. Lint and build pass; browser smoke test passed 78 of 78 checks |
| 2026-12-03 | Added Purpose and Reviews sections to CLAUDE.md, three report-only subagents in `.claude/agents/`, and refreshed stale project-memory facts (D43–D45). No app code changed |
