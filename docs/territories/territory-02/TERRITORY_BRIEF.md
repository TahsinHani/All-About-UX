# Territory 02: Air · UX Psychology

**Status (2026-12-03): UX Psychology Playground sub-area implemented** (`#air/playground…`), built
from the owner's artifact and following the pattern of Fire's Heuristics Lab, Water's UX Laws and
Life's WCAG Playground. The existing Air page is unchanged except for one entry button. The full
specification is in [TERRITORY_SPEC.md](TERRITORY_SPEC.md), and the original artifact is at
[claude.ai](https://claude.ai/artifact/KqYTq64nXwyhssAW7dJUmg).

## The existing Air page (verified 2026-12-03; keep it as it is)

- Route `#air` · element id `air` · accent `--air` `#9fdcc8` · badge "Mind Explorer".
- The page uses the shared `TerritoryPage` shell. It has 6 working exercises (6 fragments): Concepts
  of the mind (codex) · Cognitive Load Challenge · Perception Experiment · Mental Model Challenge
  · Psychology in Action · UX Psychology Quiz.
- Files: `src/pages/air/AirPage.jsx` and its exercises, `src/data/air/`,
  `src/styles/exercises/air.css`. The palette is in `territory.css` under `[data-element="air"]`.
- A summary of each exercise is in [PROJECT_OVERVIEW.md §6](../../project-memory/PROJECT_OVERVIEW.md).
- **The only change made to it:** an "Enter UX Psychology Playground →" button (`extraLinks` in
  `AirPage.jsx`).

## The UX Psychology Playground (new)

24 psychology concepts in 6 categories, each with an exhibit page; six playable experiments; two
games (Mind Reader, the Decision Trap); a Notebook with spaced reviews, badges and bookmarks; and an
Ethics page. Its progress is kept separately in `aaux.air.playground.v1`. Exhibits with a matching
law link to UX Laws (Water). Details: [TERRITORY_SPEC.md](TERRITORY_SPEC.md).

## Open questions for the owner

Listed in [TERRITORY_SPEC.md §6](TERRITORY_SPEC.md#6-open-questions-for-the-owner): the Decision
Trap's "of 7 forces", the prototype wording and day counter, the planned experiments, fonts, and the
Air badge.
