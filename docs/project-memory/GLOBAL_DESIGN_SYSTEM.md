# Global Design System: UX Playground

Global, site-wide rules, documented from `src/styles/`. The Heuristics Lab's own visual rules (stage, specimens, `hl-` classes) are in `docs/territories/territory-01/TERRITORY_BRIEF.md` §3. Documented as implemented on 2026-12-03. The source of truth is
`src/styles/tokens.css`. This file describes the tokens; it does not change them.

## 1. Concept

A dark, earthy "atlas". Each of the four elements has an accent colour and a tinted dark
palette. Earth (Balance) uses a gold accent. The display type is a serif (Fraunces) and the body
type is a sans-serif (Manrope). The Heuristics Lab keeps Fire's ember palette, but its fictional
app screens ("specimens") are light, like real apps, and sit on a graph-paper "stage".

## 2. Colour

### Base palette (`:root`)

| Token              | Value     | Use                                  |
| ------------------ | --------- | ------------------------------------ |
| `--earth-900`      | `#0c110f` | Page background                      |
| `--earth-800`      | `#121a16` | Panels                               |
| `--earth-700`      | `#1a2620` | Raised surfaces, choices             |
| `--earth-600`      | `#26362e` | Meter track                          |
| `--earth-line`     | `#34483d` | Borders and dividers                 |
| `--parchment`      | `#ece5d3` | Primary text                         |
| `--parchment-dim`  | `#b9b4a3` | Secondary text (`.lede`, `.muted`)   |
| `--parchment-mute` | `#8f8c7e` | Tertiary text (`.evidence`)          |

### Element accents

| Element       | `--accent` token        | `--accent-deep` |
| ------------- | ----------------------- | --------------- |
| Air           | `--air` `#9fdcc8`       | `#2f7f6b`       |
| Water         | `--water` `#6cc0f5`     | `#1f6fae`       |
| Fire          | `--fire` `#ff7a45`      | `#c2401c`       |
| Life          | `--life` `#a3d977`      | `#4f8a2b`       |
| Earth/Balance | `--balance` `#d9c27a`   | `#8a7637`       |

`--accent` defaults to `--balance`. Setting `data-element="air|water|fire|life"` on any element
switches `--accent` and `--accent-deep` for that subtree. The header, `<main>`, nav links,
territory pages and home cards all use this.

### Territory palettes (`styles/territory.css`)

`.territory[data-element=…]` overrides the surface tokens (`--earth-800/700/600/line`) and
defines: `--t-bg`, `--t-bg-alt` (shading on alternate sections), `--text-soft`, `--text-faint`,
`--text-strong`, `--text-heading`, `--on-accent`, `--code-text`, `--code-bg` and `--zone-tint`.

| Territory | `--t-bg`  | `--earth-800` | `--earth-line` | `--text-soft` |
| --------- | --------- | ------------- | -------------- | ------------- |
| Default   | `#0c110f` | `#121a16`     | `#34483d`      | `#b9b4a3`     |
| Fire      | `#140b08` | `#1f120d`     | `#4a2e22`      | `#d9c9b8`     |
| Air       | `#0b1714` | `#12221d`     | `#2f4a40`      | `#c4d9d1`     |
| Water     | `#08131f` | `#0f1f31`     | `#2a4462`      | `#c6d6e6`     |
| Life      | `#0b130a` | `#142012`     | `#33492d`      | `#d0dcc4`     |
| Earth     | `#0f0e0a` | `#1b1a14`     | `#444030`      | `#d8d1bd`     |

Heuristics Lab adds `--hl-grid`, `--hl-surface` and `--hl-raised` (in `fire-lab.css`).

### Status colours (hard-coded, not tokens)

- Correct: `#6fd39a` (`.choice.right`, `.feedback.good`)
- Wrong: `#ff8b8b` (`.choice.wrong`, `.feedback.bad`)
- Specimen and exercise mock-UIs use their own literal colours (for example `#fff`, `#2b4cc4`,
  `#b42318`), because they imitate light-themed real products.

Duplicated values: `ELEMENT_COLORS` in `src/data/elements.js` and several inline SVGs (Hero,
BalanceArt) repeat the accent hexes instead of reading the tokens.

## 3. Typography

| Token / element  | Value                                                  |
| ---------------- | ------------------------------------------------------ |
| `--font-display` | `"Fraunces", "Iowan Old Style", Georgia, serif` (400/600/700, opsz 9–144) |
| `--font-body`    | `"Manrope", system-ui, -apple-system, "Segoe UI", sans-serif` (400/500/600/700) |
| Monospace        | `ui-monospace, SF Mono, Menlo, monospace` (literal, in exercise CSS) |
| `--t-xs`         | `0.8125rem` (13px)                                     |
| `--t-sm`         | `0.9375rem` (15px)                                     |
| `--t-md`         | `1.0625rem` (17px). Body: `400 var(--t-md)/1.6`        |
| `--t-lg`         | `clamp(1.375rem, 1.1rem + 1vw, 1.75rem)`. Used by h3   |
| `--t-xl`         | `clamp(2rem, 1.4rem + 2.4vw, 3.25rem)`. Used by h2     |
| `--t-hero`       | `clamp(2.75rem, 1.6rem + 5vw, 5.5rem)`. Used by h1     |

Rules from `base.css`:

- h1–h3 use the display font at weight 600, line-height 1.08, letter-spacing −0.01em, and
  `text-wrap: balance`.
- h4 uses the body font at 1.125rem, weight 700.
- `p` has `max-width: 68ch`. `.lede` has `max-width: 60ch` and size `clamp(1.0625rem, 1rem + 0.4vw, 1.25rem)`.

Some contexts override these sizes: the territory hero h1 is `clamp(2.5rem, 1.5rem + 4.2vw, 4.75rem)`,
and the Lab uses h1 `clamp(2.25rem…4rem)`, h2 `clamp(1.625rem…2.5rem)` and h3 `1.25rem`.

## 4. Spacing, layout, radii

- Spacing scale: `--s-1` 4px, `--s-2` 8px, `--s-3` 12px, `--s-4` 16px, `--s-5` 24px,
  `--s-6` 32px, `--s-7` 48px, `--s-8` 64px, `--s-9` 96px.
- `--gutter: max(5vw, 16px)`. `--max: 1440px` (content). `--page-max: 1920px` (`#root`).
- `.wrap` is centred, `max-width: calc(var(--max) + 2 * var(--gutter))`, with inline padding of `--gutter`.
- `.band` has block padding of `clamp(56px, 8vw, 120px)`.
- Radii: `--r-sm` 6px, `--r-md` 12px, `--r-lg` 20px. Pills use `999px`.
- Box sizing: `border-box` with `min-width: 0` on everything. `body` has `overflow-x: clip`.

### Sticky offsets (hard-coded)

| Selector                                                       | `top`       |
| -------------------------------------------------------------- | ----------- |
| `.nav` (site header)                                           | `0`         |
| `.t-toc` (territory section nav), `.hl-bar` (Lab nav)          | `69px`      |
| Exercise side panels (codex, detective, fix-interface, air, balance) | `140px` |
| `html { scroll-padding-top }`                                  | `88px`      |

## 5. Components (CSS classes in `components.css`, JSX helpers in `components/ui.jsx`)

| Class / component      | Description                                                                 |
| ---------------------- | --------------------------------------------------------------------------- |
| `.btn`                 | Pill, `min-height: 48px`, filled with `--b` (defaults to `--accent`), text `--earth-900`, lifts 1px with a glow on hover |
| `.btn.ghost`           | Transparent with a parchment outline                                         |
| `.btn.quiet`           | Text-only in the accent colour                                               |
| `.btn.sm` (Lab only)   | `min-height: 40px`                                                           |
| `.btn[disabled]`       | Opacity 0.45, no hover                                                        |
| `.arrow` / `<Arrow>`   | Decorative arrow that slides 4px on button hover                             |
| `.panel`               | Surface panel, `--r-lg`, padding `clamp(20px, 3vw, 36px)`                     |
| `.choices` / `.choice` | Auto-fit grid (min 220px) of answer buttons, `min-height: 56px`. States: `[aria-pressed]`, `.right`, `.wrong` |
| `.feedback` / `<Feedback>` | Left-bordered result box, `.good` / `.bad`                               |
| `.meter` / `<Meter>`   | 6px progress bar, width animated with `--dur-3`                              |
| `.tag`                 | Small outlined pill                                                          |
| `.kicker` / `<Kicker>` | Accent label above headings, optional element glyph                          |
| `.lede`, `.muted`, `.small`, `.evidence` | Text styles                                                |
| `.field` / `<Field>`   | Label stacked above a control (styled in `exercises/audit.css`)              |
| `.toast`               | Fixed bottom-centre parchment pill that slides up when `.show`               |
| `.skip`, `.vh`         | Skip link and visually-hidden utility                                        |
| `.frag` / `.frag.got`  | Fragment status pill on territory sections (dashed, then solid in the accent) |
| `<ElementGlyph id>`    | PNG for the four elements and a stroked SVG for `earth`. Decorative unless `title` is given |
| `<EarthGlobe balance>` | Four-quadrant globe whose quadrants light up with progress ratios            |
| `<Landscape id>`       | Animated SVG landscape per element                                           |

Heuristics Lab components all use the `hl-` prefix (`hl-bar`, `hl-card`, `hl-chip`, `hl-soon`,
`hl-placard`, `hl-caption`, `hl-node`, `hl-m-*` mock-UI parts, and others).

## 6. Responsive rules

The site is desktop-first, using `max-width` queries. Most queries use range syntax
(`width<=Npx`). Four files use `max-width:` (air, balance, life and water exercise CSS).

| Breakpoint | Where                     | Effect (main)                                                       |
| ---------- | ------------------------- | ------------------------------------------------------------------- |
| ≤1000 / ≥1001px | knowledge-map, atlas-panel | Map and panel layout switch                                    |
| ≤960px     | fire-lab                  | Lab layout                                                          |
| ≤940px     | header                    | Hides the discipline line and enlarges element names in the nav     |
| ≤900px     | codex, detective, fix-interface, audit, balance | Two-column exercises stack                    |
| ≤860px     | territory method, earth-balance, before-after, air, life, water, fire-lab | Grids collapse to one column |
| ≤800px     | home territories          | Territory cards stack                                               |
| ≤760px     | territory hero, severity, audit | Hero art opacity drops to 0.5                                |
| ≤720px     | header, territory, fire-lab | Hamburger "Territories" menu (dropdown, closes on Esc and on route change). Section nav stops being sticky |
| ≤700px     | knowledge-map, atlas-panel | Small-screen map                                                   |
| ≤640px     | codex, severity           | Compact layouts                                                     |
| ≤600 / ≤480px | fire-lab               | Small-phone Lab tweaks                                              |

Fluid sizing with `clamp()` is used for type, band padding, panel padding and hero heights.

## 7. Motion

- Tokens: `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`, `--dur-1` 0.16s (hover/colour), `--dur-2`
  0.32s (transform/toast), `--dur-3` 0.7s (meters).
- Keyframes:
  - Hero: `flow` (stroke-dash streams), `rise` (embers), `twinkle` (stars).
  - Landscapes: `drift`, `glow`, `rise2`.
  - Territory art: `spark`, `hot` (Fire forge), `t-float` (particles).
  - Others: `cl-in` (Air cognitive load), `spinr` (before/after), `hl-spin` (Lab).
- Reduced motion:
  - `components.css` sets all transitions and animations to 0.001ms, runs them once, and turns off smooth scroll.
  - `territory.css` and other files also set `animation: none` on decorative loops.
  - In JS, `usePrefersReducedMotion` (knowledge map) and `ScrollLink` choose `behavior: "auto"`.

## 8. Accessibility conventions

- Focus: `:focus-visible` uses `--focus`, a double ring (3px earth, then 6px parchment). SVG links use an outline instead.
- Targets: buttons and nav links are at least 48px tall. Section-nav links are 44px. Choices are 56px.
- Landmarks: skip link to `#main`, `<nav aria-label>`, `aria-current="page"` or `"true"` for active
  and ancestor routes, and `aria-labelledby` on sections.
- Announcements: `role=status` / `aria-live=polite` regions, with a visual toast that mirrors them.
- Selection colour is the accent on `--earth-900`.

## 9. Sub-area stylesheets

§1–8 were written before three of the sub-areas existed. Each of these scopes its styles and maps
its own colour roles onto the territory tokens:

| Sub-area | File | Root and class prefix | Notes |
| -------- | ---- | --------------------- | ----- |
| UX Psychology Playground | `air-playground.css` | `.ap`, `ap-` | [Air spec §2](../territories/territory-02/TERRITORY_SPEC.md); D41 |
| UX Laws | `water-laws.css` | `.lm`, `lm-` plus scoped utility classes | D31, D33 |
| WCAG Playground | `life-wcag.css` | `.wp`, `wp-` | D37 |

Some literal colours remain in them (for example artifact category colours and WCAG pass/fail
colours). They have not been audited yet.
