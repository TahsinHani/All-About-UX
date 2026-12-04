# Design refinement: audit and direction (awaiting approval)

Scope agreed with the owner: full refinement, including Fire. Colours stay. Typefaces chosen by the
owner from rendered options. No code changes until this is approved.

Basis: dark theme, 1440px and 390px captures of the home, territory, Balance and sub-area landing
pages, Lab lesson 01, and the earlier technical audit. Not yet reviewed: light theme, tablet widths,
most sub-area inner pages, console errors, interactive keyboard use.

## Phase 1: problems

### Usability
1. Home: on phones the knowledge map shrinks to unreadable labels, then repeats as a chip list.
2. Home: "Choose where to begin" comes after the map and the Earth section.
3. Phones: sub-area navigation wraps to two or three rows (UX Laws, WCAG); the Heuristics Lab bar
   hides "Notebook" off-screen.
4. Lab lesson 01 on phones: the four-option switch wraps into a misshapen block.
5. Sub-areas end in two stacked footers.

### Layout
6. Every territory repeats one band rhythm, so sections are hard to tell apart.
7. Quiz and experiment panels fill about two thirds of the width, leaving the rest empty; the
   fragment status pill floats away from its heading.
8. Card grids leave stranded rows (Lab heuristics and games, UX Laws, Psychology Playground).
9. WCAG home has an empty band above its footer.
10. Playground hero: the highlight on "click?" crowds the line above.

### Typography
11. 53 style declarations set text at about 12.8px or smaller.
12. Sizes are mostly hard-coded pixels rather than a shared scale.
13. Dense two-column reference text in the codex panels.

### Consistency
14. Four sub-areas use different buttons, cards and shadows (pills, square, offset shadow).

### Accessibility (from the technical audit)
15. UX Laws search focus handling; Gestalt shapes exposed as images; mobile menu Escape; heading
    levels skip from 2 to 4.

## Phase 2: direction

- **Colour:** existing palette only.
- **Type:** one pairing through `--font-display` and `--font-body`. One fixed scale: 14px minimum
  for meta text, 17-18px body, 60-68ch measure.
- **Spacing:** the existing 4px scale, with three section rhythms (hero, teaching, practice).
- **Layout:** exercises use the full grid, with status beside the heading; grids sized to their
  item counts; reference text in one readable column with side labels.
- **Navigation:** one sub-area bar pattern that scrolls on phones with a visible edge cue; one
  footer per page; territory choice higher on Home.
- **Components:** one button, choice, card and input style across territories and sub-areas.
  Fictional app specimens stay as they are.
- **Motion:** unchanged except where it replaces the blanket reduced-motion override.

## Implementation order
1. Tokens, type, shared components. 2. Header, sub-area bars, footers. 3. Home. 4. Territory shell
and exercises. 5. Sub-areas. 6. Accessibility fixes. 7. QA, then update DESIGN.md.

## Type options (`.impeccable/review/type/`)
- `current.png`: Fraunces + Manrope
- `a.png`: Bricolage Grotesque + Instrument Sans
- `b.png`: Newsreader + Onest
- `c.png`: Sora + Figtree
