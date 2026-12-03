# Territory 03: Water · UX Laws

**Status (2026-12-03): UX Laws sub-area implemented** (`#water/laws…`), built from the owner's
artifact and following Fire's Heuristics Lab pattern. The existing Water page is unchanged except
for one entry button. The full specification is in [TERRITORY_SPEC.md](TERRITORY_SPEC.md), and the
original artifact is at
[claude.ai](https://claude.ai/artifact/5NS3vaBDAXx4wBachJKSqe).

## The existing Water page (verified 2026-12-03; keep it as it is)

- Route `#water` · element id `water` · accent `--water` `#6cc0f5` · badge "Flow Master".
- The page uses the shared `TerritoryPage` shell. It has 6 working exercises (6 fragments): The laws of
  flow (codex) · Fitts's Law Playground · Hick's Law Experiment · Jakob's Law Challenge ·
  Gestalt Explorer · Design Decision Simulator.
- Files: `src/pages/water/`, `src/data/water/`, `src/styles/exercises/water.css`. The palette is in
  `territory.css` under `[data-element="water"]`.
- Note: the Fitts, Hick, Jakob and Gestalt exercises keep their content inside the components,
  not in `src/data/`.
- **The only change made to it:** an "Enter UX Laws →" button (`extraLinks` in `WaterPage.jsx`).

## UX Laws (new)

- **The owner's decisions (2026-12-03):**
  - Use the Water theme ("fire theme" in the request was a slip).
  - Build it as a sub-area with separate progress, like the Lab.
  - Write a specification document for it.
  - Call it **"UX Laws"**, never "Museum", in visible text.
- **Scope:**
  - 54 exhibits in 7 categories.
  - 12 hands-on experiments with good/bad comparisons.
  - 4 games, a relationship map, search, "Surprise me", bookmarks and 10 achievements.
  - Storage `aaux.water.museum.v1`.
- **Implementation status:** complete. Lint passes, the build passes, and the browser smoke test
  passed 38 of 38 checks. See the spec, §5.

## Open questions for the owner

- **Design system:** the owner plans to update it later. UX Laws uses `--lm-*` roles mapped onto
  Water tokens, and its category colours are artifact hex values with no tokens.
- **Utility classes:** UX Laws keeps the artifact's Tailwind-style utility class names, through
  scoped CSS generated from the artifact. Converting them to semantic `lm-` classes is possible
  later if the owner prefers.
- **Water fragments:** UX Laws does not award any. Should it count towards Water's badge? It
  currently doesn't, matching the Lab.
