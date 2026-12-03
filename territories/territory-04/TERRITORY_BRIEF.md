# Territory 04: Life · WCAG Accessibility

**Status (2026-12-03): WCAG Playground sub-area implemented** (`#life/wcag…`), built from the
owner's artifact and following the pattern of Fire's Heuristics Lab and Water's UX Laws. The
existing Life page is unchanged except for one entry button. The full specification is in
[TERRITORY_SPEC.md](TERRITORY_SPEC.md), and the original artifact is at
[claude.ai](https://claude.ai/artifact/TwX98G3HtKvBxNwyviM8S7).

## The existing Life page (verified 2026-12-03; keep it as it is)

- Route `#life` (legacy alias `#spirit`) · element id `life` · accent `--life` `#a3d977` · badge
  "Accessibility Champion".
- The page uses the shared `TerritoryPage` shell. It has 7 working exercises (7 fragments):
  - The principles of access (codex)
  - Contrast Lab
  - Keyboard Navigation Challenge
  - Accessibility Detective
  - Screen Reader Perspective
  - Inclusive Design Challenge
  - Accessibility Audit (saved in `aaux.life.audit.v1`)
- Files: `src/pages/life/`, `src/data/life/`, `src/utils/contrast.js`,
  `src/styles/exercises/life.css`. The palette is in `territory.css` under `[data-element="life"]`.
- Note: the Keyboard Challenge keeps its content inside the component.
- A summary of each exercise is in [PROJECT_OVERVIEW.md §6](../../project-memory/PROJECT_OVERVIEW.md).
- **The only change made to it:** an "Enter WCAG Playground →" button (`extraLinks` in
  `LifePage.jsx`).

## WCAG Playground (new)

- **How the request was read:** "maintaining the fire theme" was taken to mean following Fire's
  pattern (a sub-area with separate progress), themed in Life colours, as the owner confirmed for
  Water.
- **Name:** "WCAG Playground", the artifact's own name.
- **Scope:**
  - Pages: Home, Start here, Learn, Practise, Play, Reference, Glossary, About.
  - Six games: Flashcards with spaced repetition, Name that criterion, Sort by level, Build the WCAG map, Accessibility Detective, WCAG Match-Up.
  - Content: all 86 WCAG 2.2 criteria.
  - Display settings for text size and spacing.
  - Storage: `aaux.life.wcag.v1` and `aaux.life.wcag.display.v1`.
- **Implementation status:** complete. Lint passes, the build passes, and the browser smoke test
  passed 72 of 72 checks. See the spec, §5.4.

## Open questions for the owner

- **Fonts:** the artifact used Atkinson Hyperlegible for legibility. The Playground uses the site's
  fonts (Fraunces and Manrope) for consistency. Should it switch to Atkinson?
- **Colours option:** the artifact's light/dark choice was dropped, because the site is dark-only.
  This follows D34.
- **Life fragments:** the Playground does not award any. Should it count towards Life's badge? It
  currently doesn't, matching the Lab and UX Laws.
- **Coming soon:** 7 Practise experiments ("In development") and 2 games ("Release 2") are shown
  locked, as in the artifact. Should they be built?
