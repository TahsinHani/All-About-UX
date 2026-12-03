# Development Status: All About UX

Last updated: **2026-12-03**. The status comes from the code plus the owner's confirmation. No
application files were changed while writing these docs.

## Resume checkpoint (2026-12-03)

- **Active territory:** Life (04). The WCAG Playground sub-area (`#life/wcag`) is implemented and
  verified; see [its spec](../territories/territory-04/TERRITORY_SPEC.md). Water's UX Laws
  (`#water/laws`) was finished before it; see [its spec](../territories/territory-03/TERRITORY_SPEC.md).
- **Completed:** Fire, including the Heuristics Lab (`territories/territory-01/`). Preserve it exactly.
- **Waiting:** Air (02) awaits the owner's **Claude App artifacts**. Its current page stays as it
  is. Its new functionality is undefined until the artifacts arrive.
- **App code changed by Claude so far:** the UX Laws sub-area (new files under `src/pages/water/museum/`,
  `src/data/water/museum/` and `src/styles/water-laws.css`), plus small additions to `routes.js`, `App.jsx`,
  `WaterPage.jsx` (entry button) and `styles/index.css`; the WCAG Playground sub-area (new files under
  `src/pages/life/wcag/`, `src/data/life/wcag/` and `src/styles/life-wcag.css`), plus small additions to
  `routes.js`, `App.jsx`, `LifePage.jsx` (entry button) and `styles/index.css`.
- **Where things are:** concept and architecture in [PROJECT_OVERVIEW](PROJECT_OVERVIEW.md);
  decisions in [DECISION_LOG](DECISION_LOG.md); tokens and UI in [GLOBAL_DESIGN_SYSTEM](GLOBAL_DESIGN_SYSTEM.md);
  rules in `CLAUDE.md`.

## Exact next action

0. The owner reviews UX Laws at `#water/laws` and the WCAG Playground at `#life/wcag`, and answers
   the open questions in the Water and Life briefs.
1. The owner puts the Claude App artifacts for **one** territory into its `territories/territory-0N/artifacts/` folder.
2. In a fresh session focused on that territory only, Claude analyses the artifacts **once** and
   writes the extracted requirements into that territory's `TERRITORY_BRIEF.md`.
3. The owner confirms the requirements, and implementation starts. It reuses existing components,
   keeps the current page, and leaves Fire untouched.

## Territory status

| Folder | Territory | Status | Notes |
| ------ | --------- | ------ | ----- |
| `territory-01` | **Fire**: UX Heuristics, plus the Heuristics Lab | **Complete** (owner confirmed) | The reference territory. Preserve it exactly. See [brief](../territories/territory-01/TERRITORY_BRIEF.md) and [status](../territories/territory-01/IMPLEMENTATION_STATUS.md) |
| `territory-02` | Air: UX Psychology | **Awaiting Claude App artifacts** | The existing page (6 working exercises) stays as it is. New functionality will be added from the artifacts |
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
| Production build | Passes (148 modules). Main JS 473 kB (155 kB gzip), Lab chunk 169 kB (51 kB gzip), CSS 86 kB (18 kB gzip) |
| `dist/` vs source | Current: a fresh build gives identical asset hashes |
| TODO / FIXME in `src/` | None |
| Tests | None (no test framework) |
| Version control | **Not a git repository** |
| Deployment | The GitHub Pages workflow exists but has never run (no repo or remote) |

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

- [ ] **Air:** new functionality. Awaiting Claude App artifacts
- [ ] **Life / WCAG Playground:** owner review; open questions in the [Life brief](../territories/territory-04/TERRITORY_BRIEF.md)
- [ ] **Water / UX Laws:** owner review; open questions in the [Water brief](../territories/territory-03/TERRITORY_BRIEF.md)
- [ ] Heuristics Lab "Coming soon" items, visible in the UI: case studies Basket&Co, Ledgerly and
      Snackr; games Fix This UI and Heuristic Detective. **Whether these are planned work is not recorded**
- [ ] Initialise git and push to GitHub (`main`), set Pages Source to "GitHub Actions", verify the first deploy
- [ ] Decide whether `_original-build/` stays on disk (it is git-ignored)

## Missing until the owner provides information or artifacts

- Claude App artifacts for Air: their content, format and scope.
- Whether the new functionality follows Fire's Heuristics Lab pattern.
- Whether Earth (Balance) gets new work too.
- Whether the Lab's "Coming soon" items are in scope.
- How `src/` was produced from `_original-build/` (reconstructed from the minified build? unconfirmed).
- Whether the scope of "Clear my progress" (issue 3 below) is intended.
- The repository name and the target audience.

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
| 2026-12-03 | Docs reorganised into `project-memory/` and `territories/territory-01…04/`. The root docs were moved, not duplicated |
| 2026-12-03 | The owner confirmed Fire is the completed territory and that Air, Water and Life await design artifacts. Territory folders renumbered by content (01 Fire, 02 Air, 03 Water, 04 Life). Fire brief and implementation status written in detail. Placeholder briefs for the other three. No app code changed |
| 2026-12-03 | Added the token-efficiency, artifact, session-completion and compaction rules to CLAUDE.md (D26). No app code changed |
| 2026-12-03 | Resume checkpoint, exact next action and decisions D27–D29 added before compaction. No app code changed |
| 2026-12-03 | **Water: UX Laws sub-area** built from the owner's artifact at `#water/laws` (54 exhibits, 12 experiments, 4 games, map, search, achievements; storage `aaux.water.museum.v1`). The only Water page change is the entry button. Added `TERRITORY_SPEC.md`, updated the Water brief, D30–D34. Lint and build pass; browser smoke test passed 38 of 38 checks |
| 2026-12-03 | **Life: WCAG Playground sub-area** built from the owner's artifact at `#life/wcag` (all 86 WCAG 2.2 criteria; Learn, Practise, Reference, Glossary; 6 games with spaced repetition; Display settings; storage `aaux.life.wcag.v1` and `aaux.life.wcag.display.v1`). The only Life page change is the entry button. Added the Life `TERRITORY_SPEC.md`, rewrote the Life brief, D35–D38. Lint and build pass; browser smoke test passed 72 of 72 checks |
