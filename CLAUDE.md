# CLAUDE.md

UX Playground: a static React 19 + Vite 8 site, an "explorable atlas" of UX psychology (Air),
UX laws (Water), usability heuristics (Fire), accessibility (Life) and the Earth Balance
Challenge. No backend; progress lives in `localStorage`. Deployed to GitHub Pages.

## Purpose

The site explains UI/UX through the material elements, and **attaches a practical task to every
concept**. Air (wind) is the human mind (UX psychology), Water the flow of interaction (UX laws),
Fire the craft of usability (heuristics), Life access for everyone (WCAG), and Earth the balance of
all four. The target audience is not recorded yet: ask before assuming one.

A complete concept has:

1. **Theory:** a plain definition and how it shows up in interfaces.
2. **Practical task:** something the visitor does, with feedback. Reading alone does not count.
3. **Evidence note:** how strong the claim is and where it stops. Never invent sources; mark
   unverified claims as unverified.
4. **Access:** the task works by keyboard and announces its result.

This is the goal, not a licence to build. Report concepts that lack a part; don't fill gaps unasked.

## Status (2026-12-03)

- **Fire** (including the Heuristics Lab, `#fire/lab`) is **complete**. Preserve it exactly.
- **Water:** the UX Laws sub-area (`#water/laws`) is implemented from the owner's artifact; the Water
  page itself is unchanged except for its entry button. Spec: `docs/territories/territory-03/TERRITORY_SPEC.md`.
- **Life:** the WCAG Playground sub-area (`#life/wcag`) is implemented from the owner's artifact; the
  Life page is unchanged except for its entry button. Spec: `docs/territories/territory-04/TERRITORY_SPEC.md`.
- **Air:** the UX Psychology Playground sub-area (`#air/playground`) is implemented from the owner's
  artifact; the Air page is unchanged except for its entry button. Spec: `docs/territories/territory-02/TERRITORY_SPEC.md`.

## Project memory (open only when needed)

Do not read these by default. Open one only when the task needs it.

- [docs/project-memory/PROJECT_OVERVIEW.md](docs/project-memory/PROJECT_OVERVIEW.md): stack, routes, pages, state, history
- [docs/project-memory/DEVELOPMENT_STATUS.md](docs/project-memory/DEVELOPMENT_STATUS.md): status, unfinished work, known issues
- [docs/project-memory/GLOBAL_DESIGN_SYSTEM.md](docs/project-memory/GLOBAL_DESIGN_SYSTEM.md): tokens, type, components, breakpoints, motion
- [docs/project-memory/DECISION_LOG.md](docs/project-memory/DECISION_LOG.md): decisions and reasons. Add new ones at the bottom
- [docs/territories/territory-01/](docs/territories/territory-01/TERRITORY_BRIEF.md): **Fire, COMPLETE** (brief plus implementation status)
- `docs/territories/territory-02…04/`: Air, Water and Life (brief, spec; each links its original artifact)
- [README.md](README.md): setup, deployment, folder map, "Adding an exercise"

## Commands

```sh
npm run dev      # Vite dev server
npm run build    # into dist/ (do not commit dist/)
npm run lint     # ESLint. Must pass: CI runs it before build
npm run format   # Prettier, printWidth 100 (format:check only reports)
```

There are no tests and no test framework.

## Context and token efficiency

- One territory or task per session. Read only that territory's folder, never all four
  territory specs. Avoid project-wide audits.
- Don't reread files you already understand unless they have changed. Inspect only files the task
  needs. Don't print whole source files. Keep explanations and tool output short.
- In large content files (e.g. `src/data/**`), search first, then read only the matching range.
- Never read `dist/`, `node_modules/`, `_original-build/` or `package-lock.json`.

## Reviews and specialists

Three report-only subagents live in `.claude/agents/`. Use them only when the owner asks:

- `ux-theory-reviewer`: correctness, evidence and concept-to-task coverage
- `design-system-keeper`: tokens, duplicated styles and drift between elements
- `visual-a11y-reviewer`: layout, responsiveness and accessibility

They may read across territories (the one exception to the one-territory rule) and never edit.
Save their reports in `reviews/`. Act only on findings the owner approves.

## Artifacts → requirements

- The owner's original Claude Artifacts are the reference source. Link each one from its
  territory's `TERRITORY_SPEC.md`; don't copy artifact files into the project.
- Analyse each artifact **once**. Record the extracted requirements in that territory's
  `TERRITORY_SPEC.md` (the sub-area built from the artifact); `TERRITORY_BRIEF.md` describes the
  existing page and status (for Fire, the brief is the specification). Don't re-analyse an artifact
  that hasn't changed.
- Never simplify the original interactions or animations. Never invent missing requirements: ask instead.

## Development

- Preserve existing work and completed territories (Fire). No redesign, restructuring, renaming,
  feature removal or unrelated refactoring unless asked.
- Reuse existing components (`components/`, the `TerritoryPage` shell, the exercise engines). Make
  minimal, targeted changes.
- Verify with `npm run lint` and a build. Don't repeat checks that have already passed.
- Content (text, questions, scenarios) lives in `src/data/`. Edit wording there, not in components.
- Routing is hash-based (`#air`, `#fire/lab/03`). Add routes in `src/app/router/routes.js`. No router library.
- Theme with `data-element="air|water|fire|life|earth"`, which sets `--accent`. Use tokens
  from `src/styles/tokens.css`; do not add new hex values when a token exists.
- New CSS files must be imported in `src/styles/index.css`, keeping the cascade order.
- Heuristics Lab classes are prefixed `hl-`, and its progress (`aaux.fire.lab.v1`) must never
  touch the Fire fragments (`aaux.progress.v1`).
- Accessibility is a core feature. Keep 48px targets, visible focus (`--focus`), live-region
  announcements, focus management after actions, and `prefers-reduced-motion` support.
- `_original-build/` is a read-only backup of the old minified build. Never edit or deploy it.
- Git: work directly on `main`, never on a branch (owner, 2026-12-04). After each meaningful change
  that passes lint and build, commit and push to `origin/main` without asking. Pushing deploys to
  GitHub Pages. Never commit `dist/` or files the owner hasn't added (such as untracked drafts).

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
