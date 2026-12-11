# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

All of these audiences are intended; none has been ranked as primary.

- **UX/UI beginners:** students and career switchers learning the fundamentals, self-paced.
- **Working designers:** refreshing concepts or looking them up during real work.
- **Developers and product managers:** building products without formal UX training.
- **Portfolio reviewers:** recruiters, hiring managers or clients judging the owner's craft.

## Product Purpose

An explorable atlas of UX that explains each discipline through a material element and attaches a
practical task to every concept: Air (UX psychology), Water (UX laws), Fire (usability
heuristics), Life (accessibility, WCAG) and Earth (the balance of all four).

Success means a visitor:

- can apply what they learned, spotting and fixing problems in real interfaces;
- can understand and recall the concepts, laws, heuristics and WCAG basics;
- and, for someone reviewing the portfolio, is convinced by the owner's design and build craft.

## Positioning

Every concept comes with something to do and feedback on it, not only something to read, and the
four disciplines are taught as one connected whole rather than four separate lists.

## Operating Context

- A single site visited in the browser, self-paced, with no sign-up.
- Visitors do exercises to recover knowledge fragments; completing a territory earns its badge.
- Progress stays in the visitor's own browser (`localStorage`).
- It is also a piece in the owner's portfolio.

## Capabilities and Constraints

- Static React and Vite site, hash-routed, deployed to GitHub Pages. No backend, accounts,
  database or analytics.
- Territories and sub-areas, routes and state are described in
  `docs/project-memory/PROJECT_OVERVIEW.md`.
- A complete concept has theory, a practical task with feedback, an evidence note and keyboard
  access with an announced result.
- Fire, including the Heuristics Lab, is complete and must be preserved exactly.
- The owner's original Claude Artifacts are the reference for sub-areas built from them; their
  interactions and animations are not simplified.
- Terminology: territory, element, fragment, badge.

## Brand Commitments

- Name: UX Playground.
- The element framing (Air, Water, Fire, Life, Earth) and its mapping to disciplines.

## Evidence on Hand

- Original explanations, analogies and examples; all products shown in exercises are fictional.
- Cited sources: NN/g, Laws of UX, WCAG 2.2, W3C WAI, Interaction Design Foundation.
- Element glyphs in `src/assets/elements/`.
- No testimonials, usage figures, learning-outcome data or case studies exist. Do not invent them.
  The Heuristics Lab case studies are "coming soon" placeholders.

## Product Principles

1. Doing over reading: a concept is not finished until the visitor can act on it and get feedback.
2. Honest evidence: say how strong a claim is and where it stops; never invent sources.
3. One connected atlas: show how the disciplines relate and pull against each other.
4. The site is its own proof: it must demonstrate the UX it teaches.
5. Serve newcomers and practitioners alike: clear for a beginner, quick to look up for a working
   designer.

## Accessibility & Inclusion

- WCAG 2.2 AA is required; meet AAA where practical.
- Keep 48px targets, visible focus, live-region announcements, focus management after actions,
  keyboard operation of every task and `prefers-reduced-motion` support.
