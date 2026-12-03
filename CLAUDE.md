# CLAUDE.md

All About UX: a static React 19 + Vite 8 site, an "explorable atlas" of UX psychology (Air),
UX laws (Water), usability heuristics (Fire), accessibility (Life) and the Earth Balance
Challenge. No backend; progress lives in `localStorage`. Deployed to GitHub Pages.

## Status (2026-12-03)

- **Fire** (including the Heuristics Lab, `#fire/lab`) is **complete**. Preserve it exactly.
- **Water:** the UX Laws sub-area (`#water/laws`) is implemented from the owner's artifact; the Water
  page itself is unchanged except for its entry button. Spec: `territories/territory-03/TERRITORY_SPEC.md`.
- **Life:** the WCAG Playground sub-area (`#life/wcag`) is implemented from the owner's artifact; the
  Life page is unchanged except for its entry button. Spec: `territories/territory-04/TERRITORY_SPEC.md`.
- **Air:** the existing page stays as it is. New functionality is **awaiting design artifacts**
  from the owner. Do not implement or invent requirements before they arrive.

## Project memory (open only when needed)

Do not read these by default. Open one only when the task needs it.

- [project-memory/PROJECT_OVERVIEW.md](project-memory/PROJECT_OVERVIEW.md): stack, routes, pages, state, history
- [project-memory/DEVELOPMENT_STATUS.md](project-memory/DEVELOPMENT_STATUS.md): status, unfinished work, known issues
- [project-memory/GLOBAL_DESIGN_SYSTEM.md](project-memory/GLOBAL_DESIGN_SYSTEM.md): tokens, type, components, breakpoints, motion
- [project-memory/DECISION_LOG.md](project-memory/DECISION_LOG.md): decisions and reasons. Add new ones at the bottom
- [territories/territory-01/](territories/territory-01/TERRITORY_BRIEF.md): **Fire, COMPLETE** (brief plus implementation status)
- `territories/territory-02…04/`: Air (placeholder brief), Water and Life (brief, spec, `artifacts/`)
- [README.md](README.md): setup, deployment, folder map, "Adding an exercise"

## Commands

```sh
npm run dev      # Vite dev server
npm run build    # into dist/ (do not commit dist/)
npm run lint     # ESLint. Must pass: CI runs it before build
npm run format   # Prettier, printWidth 100
```

There are no tests and no test framework.

## Context and token efficiency

- One territory or task per session. Read only that territory's folder, never all four
  territory specs. Avoid project-wide audits.
- Don't reread files you already understand unless they have changed. Inspect only files the task
  needs. Don't print whole source files. Keep explanations and tool output short.
- In large content files (e.g. `src/data/**`), search first, then read only the matching range.
- Never read `dist/`, `node_modules/`, `_original-build/` or `package-lock.json`.

## Artifacts → requirements

- The owner's original Claude Artifacts are the reference source. Put them in
  `territories/territory-0N/artifacts/`.
- Analyse each artifact **once**. Record the extracted requirements in that territory's
  `TERRITORY_BRIEF.md` (the territory specification). Don't re-analyse an artifact that hasn't changed.
- Never simplify the original interactions or animations. Never invent missing requirements: ask instead.

## Development

- Preserve existing work and completed territories (Fire). No redesign, restructuring, renaming,
  feature removal or unrelated refactoring unless asked.
- Reuse existing components (`components/`, the `TerritoryPage` shell, the exercise engines). Make
  minimal, targeted changes.
- Verify with `npm run lint` and a build. Don't repeat checks that have already passed.
- Content (text, questions, scenarios) lives in `src/data/`. Edit wording there, not in components.
- Routing is hash-based (`#air`, `#fire/lab/03`). Add routes in `src/router/routes.js`. No router library.
- Theme with `data-element="air|water|fire|life|earth"`, which sets `--accent`. Use tokens
  from `src/styles/tokens.css`; do not add new hex values when a token exists.
- New CSS files must be imported in `src/styles/index.css`, keeping the cascade order.
- Heuristics Lab classes are prefixed `hl-`, and its progress (`aaux.fire.lab.v1`) must never
  touch the Fire fragments (`aaux.progress.v1`).
- Accessibility is a core feature. Keep 48px targets, visible focus (`--focus`), live-region
  announcements, focus management after actions, and `prefers-reduced-motion` support.
- `_original-build/` is a read-only backup of the old minified build. Never edit or deploy it.
- Not a git repository yet. Commit or push only when asked.

## Documentation

- Update docs only after meaningful changes. Never duplicate information: each fact has one home.
  Detailed requirements go in the territory docs. Keep this file concise.

## End of each meaningful task

Reply in a few lines: what changed, which files, unresolved issues, next step. Update docs
(territory brief and status, `DEVELOPMENT_STATUS.md`) only when the owner asks.

## Compaction

Keep: the active territory, the current task and its implementation status, important design
decisions, modified file paths, unresolved bugs, and the next development action. Drop: long
terminal logs, repeated explanations and unrelated discussion.
