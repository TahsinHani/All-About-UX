# UX Laws: territory specification (Water)

The UX Laws area is a sub-area of Water at `#water/laws…`. It was built from the owner's Claude
artifact (see [claude.ai](https://claude.ai/artifact/5NS3vaBDAXx4wBachJKSqe)) and follows the same pattern as Fire's
Heuristics Lab. The Water page itself is unchanged, apart from one entry button.

Status, decisions and open questions are kept in [TERRITORY_BRIEF.md](TERRITORY_BRIEF.md). This
file describes what UX Laws is and how it behaves.

## 1. Functional requirements

### 1.1 Entry and placement

- **FR-1:** The Water page (`#water`) gets one addition: an **"Enter UX Laws →"** button beside
  "Return to the atlas" (`extraLinks`). Nothing else on the Water page changes.
- **FR-2:** UX Laws lives under `#water/laws`. The site header highlights Water, and `<main>`
  carries `data-element="water"`.
- **FR-3:** The product is called **"UX Laws"** wherever users can see it. The word "Museum" never
  appears in visible text (owner's instruction, 2026-12-03). Internal code names (the `ux-laws`
  folders, `UxLawsPage`, the `lm-` class prefix and the saved-progress key `aaux.water.museum.v1`)
  are not visible to users.
- **FR-4:** UX Laws is loaded only when visited (a lazy chunk), like the Heuristics Lab.

### 1.2 Routes

| Route | Page |
| ----- | ---- |
| `#water/laws` | Home: hero, Exhibit 00 (toolbar timing game), featured experiments, games teaser, "Laws that disagree" pair, list of categories |
| `#water/laws/collection` and `#water/laws/collection/<wing>` | The collection: all 54 exhibits, with filters |
| `#water/laws/<slug>` | One exhibit (54 slugs). An unknown slug shows "Huh. That room is empty." |
| `#water/laws/play` | The four games |
| `#water/laws/play/<game>` | One game. An unknown id shows "Huh. No such game." |
| `#water/laws/map` and `#water/laws/map/<slug>` | Relationship map, optionally focused on one exhibit |
| `#water/laws/about` | Sources, how evidence is graded, stats, achievements, data and forgetting progress |

Every page sets its own `document.title`: "<Name> · UX Laws — UX Playground". The home page title
is "UX Laws · Water — UX Playground".

### 1.3 Content

- **54 exhibits** in **7 categories ("wings")**: Perception, Memory & cognition, Decision making,
  Interaction, Emotion & experience, Navigation & IA, Heuristics.
- Each exhibit has: number, name, kind (law, principle, effect, Gestalt principle, heuristic,
  theory or technique), year, glyph, hook, summary, "Why it happens", "Use it", "Don't overdo it",
  an optional "Commonly misunderstood" note, the fine print (origin, kind of claim and evidence,
  sources), its connections, and the next exhibit.
- **Evidence grades:** well-replicated, with caveats, contested, or rule of thumb. Badges show the
  grade, and weaker evidence looks less solid.
- **12 flagship exhibits** each have a hands-on experiment and a "Good vs. bad" comparison:
  Hick's Law, Fitts's Law, Jakob's Law, Miller's Law, Tesler's Law, Doherty Threshold,
  Von Restorff Effect, Peak-End Rule, Zeigarnik Effect, Gestalt Principles, Aesthetic-Usability
  Effect, Recognition over Recall. A non-flagship exhibit points to a related flagship.
- **60 connections** between exhibits, of three kinds: complementary, overlapping and competing.
  The competing pairs feed "Laws that disagree" on the home page.
- **4 games:** Spot the UX Mistake (3 rounds, 9 mistakes), Choose the Better Design (8 pairs),
  Match the UX Law (6 situations drawn from 12), UX Detective (2 cases, scored out of 10).

### 1.4 Experiments (all 12, kept exactly as in the artifact)

| Exhibit | Experiment | Comparison ("Good vs. bad") |
| ------- | ---------- | --------------------------- |
| Hick's Law | Tap the named colour, 5 times with 2 choices and 5 times with 8; average reaction time for each | Food menu: 24 equal chips vs. popular first |
| Fitts's Law | Hit 12 targets, alternating large/near and small/far; misses are drawn as dots | Notification card: tiny × vs. full-width buttons |
| Jakob's Law | Find the cart in a familiar layout vs. a novel one, timed | Search: conventional vs. novel control |
| Miller's Law | Remember a code shown plain vs. chunked in groups of three | Card number: plain vs. grouped |
| Tesler's Law | Slider for where the complexity lives (user, shared, system), then book a trip date | Phone field: strict format vs. liberal input |
| Doherty Threshold | Three Like buttons with hidden delays; guess which was slowest; feedback toggle | Save button: silent vs. immediate feedback |
| Von Restorff Effect | Recall words from all-plain, one-odd and all-loud lists | Pricing: everything loud vs. one featured plan |
| Peak-End Rule | Two waits, one ending well, each rated for annoyance | Upload: plain end vs. a good ending |
| Zeigarnik Effect | A 5-task checklist interrupted at 3; urge slider; finish it or leave it | Profile setup: no progress vs. visible progress |
| Gestalt Principles | Proximity, similarity and closure with sliders, and "What do you see?" | Form: ambiguous vs. grouped spacing |
| Aesthetic-Usability | Fill in the same form in dated and polished styles, in random order; rate ease 1–7; compare ratings with times | ZIP code: pretty with an unreadable error vs. plain and clear |
| Recognition over Recall | Memorise 8 icons for 6 s; name them from memory; then pick them from a grid of 16 | Export: typed command vs. menu |

Finishing an experiment marks the exhibit as done, blinks the dot in the bar and can award
achievements.

### 1.5 Progress and achievements

- **Storage:** `localStorage` key **`aaux.water.museum.v1`**:
  `{ v, visited, experiments, games: {id: {best, max, plays, last}}, achievements, bookmarks, secrets }`.
  It **never** reads or writes Water's fragments (`aaux.progress.v1`).
- **10 achievements:** First huh, Wanderer, Every wing, Met the rivals, Hands-on (all 12
  experiments), Sharp eye (`spot-perfect`), Good judge, Matchmaker (`match-perfect`), Case closed
  (`case-solved`), Tiny target (the tiny footer link). Each one shows a toast when earned. Locked
  ones show a hint.
- **Bookmarks:** "Save" on an exhibit. The collection can filter to saved exhibits.
- **Forget my UX Laws progress** (About page) clears only this key, after a confirmation step.

### 1.6 Navigation tools

- **Sub-navigation bar** (sticky, like the Lab's): crumb "Water / ● UX Laws", then UX Laws
  (the collection), Play, Map, Your visit; a Search button; and Surprise me.
- **Search:** Ctrl/⌘ K or "/" opens it. It searches exhibits, games and pages. ↑ ↓ move, Enter
  opens, Esc closes, and changing route closes it. Uses the combobox/listbox pattern.
- **Surprise me:** opens an unseen flagship first, then any unseen exhibit, then any exhibit
  except the current one.
- **Collection filters:** category chips, kind, sort (number, A–Z, not seen yet first),
  "Has an experiment" switch, "Saved" switch, and text search.
- **Map:** on desktop, a board with 7 category columns, nodes and curved links (dashed or solid
  by kind); kind filter chips; and a focus panel listing the selected exhibit's links. On mobile,
  a select element plus the focus panel.

## 2. Visual specification

- **Theme:** Water. The artifact's colour roles map onto Water tokens through `--lm-*` variables
  in `src/styles/sub-areas/water-laws.css`:

  | Role | Token |
  | ---- | ----- |
  | paper | `--t-bg` |
  | surface | `--earth-800` |
  | plinth | `--earth-700` |
  | ink | `--text-heading` |
  | soft and muted ink | `--text-soft`, `--text-faint` |
  | rule | `--earth-line` |
  | signal | `--accent` (water `#6cc0f5`) |
  | on-signal | `--on-accent` |
  | signal text | `--code-text` |
  | competing and Interaction wing | `--fire` |

  Category colours have no site tokens, so they use the artifact's dark-theme values.
- **Type:** site fonts only. Fraunces for display, Manrope for body, and a system monospace
  stack for placards and captions. The artifact's own fonts (Bricolage, Inter, JetBrains Mono)
  are not loaded. Headline sizes follow the artifact: hero `clamp(48px, 7vw, 96px)`, page and
  exhibit `clamp(44px, 6vw, 80px)`, section `clamp(34px, 4.2vw, 50px)`, h2
  `clamp(28px, 3.4vw, 34px)`.
- **Shapes:** the site look. Pill buttons and chips (999px radius), `--r-md` cards and panels,
  1–1.5px borders in the rule colours. Hover lifts by 2–3px with an accent-tinted shadow.
- **Placards:** monospace, 12px, uppercase, 0.06em tracking, muted colour.
- **Mock-ups stay light.** The fictional product screens in exhibits and games (checkout, bank,
  onboarding, newsletter forms, the teaser delete dialog) keep their own hard-coded light
  colours, like the Lab's specimens.
- The artifact's light/dark ("gallery / after-hours") theme toggle is **not** carried over: the
  site has one theme.

## 3. Interaction behaviour

- **Timed taps act on pointer-down** (`fastTap` / `TapButton`), and the click that follows is
  swallowed. Keyboard activation still works. This is used for Exhibit 00, Hick's Law and Fitts's
  Law.
- **Animations** (all `lm-` keyframes): drop-in for revealed content, pop for targets and found
  marks, shake for wrong answers, blink for the bar dot, grow for meters and countdowns, spin for
  loaders, and a nudge on the card glyph when hovered.
- **Feedback** panels say "correct", "miss" (dashed border) or "neutral", each with a kicker and
  a title.
- **Games:**
  - **Spot the UX Mistake:** wrong taps shake the screen and are counted. Hint and "Show me" are
    always free. A perfect round (no misses, no reveal) sets `spot-perfect`.
  - **Choose the Better Design:** answer by tapping or with the A/B keys. Focus moves to
    "Next pair".
  - **Match the UX Law:** pick a situation, then a law. Each wrong pair costs a point. On mobile,
    a sticky bar shows the situation being matched.
  - **UX Detective:** open up to 5 clues, accuse, then pick a fix. Score = cause 5 + fix 3 + up
    to 2 for using ≤3 clues.
- **Accessibility:**
  - Targets are at least 44–48px.
  - Focus uses the site's `--focus` ring.
  - Live regions announce results, counts and toasts.
  - Segmented controls and chips use `aria-pressed`; switches use `role="switch"`.
  - Breadcrumbs are `nav`s.
  - The search dialog is modal and keyboard-driven.
  - With `prefers-reduced-motion`, animations and transitions inside `.lm` are cut to about 0.

## 4. Responsive rules

- **Breakpoints** (from the artifact's utilities): `sm` 640px, `md` 768px, `lg` 1024px.
- **The sub-navigation bar** sticks below the site header (top 69px). At ≤720px it is static, and
  the Search label and shortcut hide, leaving the icon.
- **Experiment frames:** the stage and the results panel sit side by side when there is room,
  and the panel wraps below otherwise. The panel's border moves from the top to the left at
  1024px.
- **Map:** the full board appears only at ≥1024px. Below that, a select element and the focus
  panel replace it.
- **Games:** a two-column layout at ≥1024px (Spot) or ≥768px (Match), stacked below.
- **Overflow:** no horizontal overflow at 360px wide. This was checked on home, collection, Hick,
  Gestalt, map, Spot, Detective and About.

## 5. Implementation notes

- **Code:**
  - `src/pages/water/ux-laws/`:
    - `UxLawsPage.jsx` is the shell: bar, footer, search, toasts and routing.
    - `uxLawsPaths.js` holds paths and titles.
    - `uxLawsData.js` holds helpers.
    - `views/` has the pages.
    - `exhibits/` has the 12 flagships, registered in `exhibits/index.js`.
    - `games/` has the 4 games, registered in `games/index.js`.
    - `components/` holds `ui.jsx`, `icons.jsx` (inline Lucide shapes, ISC), `fastTap.js`,
      `TapButton.jsx` and `clock.js`.
    - `state/` holds `uxLawsStore.js` (an external store with useSyncExternalStore) and
      `achievements.js`.
  - Routing is in `src/app/router/routes.js` (`UX_LAWS_ROOT`, `isUxLawsRoute`). The lazy load is in
    `src/app/App.jsx`. The entry button is in `src/pages/water/WaterPage.jsx`.
- **Content:**
  - `src/data/water/ux-laws/`: `exhibits.js`, `wings.js`, `connections.js` and `games.js`, all
    extracted from the artifact.
  - The text of each experiment and game (rounds, cases, situations, mock-ups) lives inside its
    component, as in the Water page's existing Fitts, Hick, Jakob and Gestalt exercises.
- **Styles:**
  - `src/styles/sub-areas/water-laws.css` is imported last in `styles/index.css`. Everything is scoped under
    `.lm`, and component classes are prefixed `lm-`.
  - Layout uses the artifact's own Tailwind-style utility class names (for example `flex`, `gap-4`,
    `text-[15px]`). Only the roughly 300 utilities in use are generated from the artifact's
    compiled CSS, and all are scoped to `.lm`. There is no Tailwind dependency.
  - `.lm` resets the site base styles that would leak in: `p` max-width and margin, heading sizes,
    list styles, and Tailwind's border preflight.
- **Lint:** the React compiler's purity rule can't tell that a callback passed to a custom
  component (`TapButton`) runs on a tap. Experiments therefore read the clock and random numbers
  through `components/clock.js` (`now`, `randomBetween`), and only inside handlers, timers and
  effects.
- **Verification (2026-12-03):** `npm run lint` passes and the build passes; UX Laws is a separate
  chunk of 243 kB (73 kB gzip). A browser smoke test passed 38 of 38 checks:
  - the entry route;
  - all 54 exhibits, the 12 experiments, the 4 games and the not-found pages;
  - search, the keyboard picks and the toolbar teaser;
  - the store key, and Water progress untouched;
  - no "Museum" text;
  - 360px overflow;
  - no console errors.
- **Changed from the artifact** (each recorded in the decision log):
  - Its theme toggle and the "night owl" achievement (tied to that toggle) were dropped.
  - Its own site header and mobile bottom nav were replaced by the `lm-bar` sub-navigation.
  - Fonts and shapes follow the site.
  - The name is "UX Laws".
