# UX Psychology Playground: territory specification (Air)

The specification for the **UX Psychology Playground**, a sub-area of the Air territory at
`#air/playground…`. It was built from the owner's Claude artifact "UX Psychology Playground" (see
[claude.ai](https://claude.ai/artifact/KqYTq64nXwyhssAW7dJUmg)), which was analysed once on 2026-12-03. Everything below
records what the artifact does and how this site implements it. Changes from the artifact are listed
in §5.3. The existing Air page is described in [TERRITORY_BRIEF.md](TERRITORY_BRIEF.md) and stays as
it is.

## 1. Functional requirements

### 1.1 Entry and placement

- The Air page gets one addition: an **"Enter UX Psychology Playground →"** button (`extraLinks` in
  `AirPage.jsx`). Nothing else on the Air page changes.
- The Playground follows the pattern of Fire's Heuristics Lab, Water's UX Laws and Life's WCAG
  Playground:
  - it loads lazily;
  - it has its own sub-navigation bar under the site header;
  - it has its own progress, which never touches Air's fragments or badge (`aaux.progress.v1`).
- The site header keeps **Air** marked as current, and `<main data-element="air">` themes it.

### 1.2 Routes

| Route                                                         | Page                                   | Browser title                                                |
| ------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------ |
| `#air/playground`                                             | Home                                   | `UX Psychology Playground · Air — UX Playground`              |
| `#air/playground/library`                                     | Library (all 24 concepts)              | same as Home                                                 |
| `#air/playground/lab`                                         | The Lab (the six playable experiments) | same as Home                                                 |
| `#air/playground/games`                                       | Games                                  | same as Home                                                 |
| `#air/playground/mind-reader`, `decision-trap`                | The two games                          | same as Home                                                 |
| `#air/playground/notebook`                                    | Your Notebook                          | same as Home                                                 |
| `#air/playground/ethics`                                      | Ethical psychology in UX               | same as Home                                                 |
| `#air/playground/<concept id>` (e.g. `hick`, `cb`, `gestalt`) | That concept's exhibit page            | `Hick's Law · UX Psychology Playground · Air — UX Playground` |
| `#air/playground/<anything else>`                             | Home, as in the artifact               | same as Home                                                 |

`routes.js` accepts `air/playground` and `air/playground/<lowercase-slug>`. The navigation item a
page belongs to is marked with `aria-current="page"`: exhibits mark **Library**, and the two games
mark **Games**.

### 1.3 Content (data in `src/data/air/playground/`)

- **`content.js`**, extracted from the artifact by script, not retyped:
  - `CATEGORIES`: 6 categories, each with a name, a colour and a one-line summary. Perception &
    Attention #3b5bdb, Memory & Cognition #7b4fd0, Decision-Making & Cognitive Biases #a86a00,
    Motivation & Behavior #12866e, Emotion & Experience #c93d74, Human Interaction & Mental Models
    #d9400f.
  - `CONCEPTS`: 24 concepts, 4 per category. Each has a name, category, type (Effect, Process,
    Capacity, Law, Bias, Principle, Framework or Theory), evidence label, origin line, a hook, a
    definition, a takeaway, "In interfaces", "Limits & misconceptions", one "Lock it in" question
    with three answers (the first is right) and its explanation. Six have a playable demo; the
    other 18 show a planned-experiment card. Eleven carry a `lawSlug` that links to UX Laws.
  - `LAB_DEMOS` (the six Lab experiments), `MIND_READER` (9 cards), `FORCES` (6 forces),
    `DECISION_TRAP` (4 scenarios), `HICK_WORDS`, `VON_RESTORFF_WORDS`, `CHUNK_ROUND_1` and
    `CHUNK_ROUND_2`, `BADGES` (8).
- **`pages.js`**: home tiles, the change-blindness rounds, "What the research found" text for each
  experiment, the five-step ethics spectrum, the three-question nudge test and the six dark
  patterns.

### 1.4 Pages

- **Home:**
  - hero "Why do you click what you click?" with "Today's experiment" (a concept picked by the
    day of the month) and "Surprise me" (an unseen concept first);
  - the **10-second pop-out challenge**: 40 dots, one in a different colour; the time to find it is
    shown in ms, with a link to the Preattentive Processing exhibit;
  - six category tiles (each opens the Library filtered to it);
  - three feature tiles (Hick experiment, flicker experiment, Mind Reader);
  - "How this site works" (feel it, name it, keep it).
- **Library:** a search box and category filter chips (`aria-pressed`). Tiles show the category
  colour, the concept's state (New, Seen, Learned, Remembered) and a "Playable" badge for demos.
  The filter is kept while moving around the Playground.
- **Lab:** the six playable experiments as tiles, marked done when finished.
- **Exhibit** (one per concept):
  - back to Library, a Bookmark toggle, the origin line, the name, type and evidence badges, the
    current state and "Sources pending verification";
  - **Try it**: the demo, or a "planned experiment" card linking to the Lab;
  - Definition and Takeaway cards, then "In interfaces", "Limits & misconceptions" and, where it
    exists, **"The design rule · in UX Laws"** with "Open <law> in UX Laws →";
  - **Lock it in**: one question; a right answer adds the concept to the Review Deck (+10 IP);
  - a pager: previous concept, Surprise me, next concept.
- **Games:** Mind Reader (best round shown), the Decision Trap (✓ when complete), "What Did You
  Miss?" (points to Lab 2 for now) and "Build a Better Experience" (locked, "Release 2").
- **Notebook:** stats (IP, seen of 24, learned, remembered), the Review Deck, the exploration map
  (every concept coloured by state, with a key), badges, bookmarks and "Wipe all progress".
- **Ethics:** the spectrum from Understanding to Deception, the three-question nudge test and six
  dark-pattern cards, each linking to the concept it exploits.

### 1.5 Experiments (the six demos)

| Demo                           | Exhibit   | Behaviour                                                                                                                                                                         |
| ------------------------------ | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The choice experiment (Lab 4)  | `hick`    | 12 rounds in mixed order with 2, 4 or 8 buttons; a random 0.6–1.2 s "Get ready"; median correct time per option count as bars; the verdict text adapts to the result              |
| The flicker experiment (Lab 2) | `cb`      | A fictional dashboard alternates with a blank; 3 rounds (Revenue arrow, third menu item, Export CSV/PDF); Pause, Next frame, Show me; results, then "Run again without the blank" |
| Gestalt sandbox (Lab 11)       | `gestalt` | A gap slider, a common-region box and a tint make six fields read as two groups; "I can see two groups" names the cues used, or hints if none                                     |
| Von Restorff (Lab 5)           | `vonr`    | Nine words for 6 s, one isolated; then free recall; findings say whether the isolated word came back                                                                              |
| Anchoring                      | `anchor`  | "More or fewer than N?", then an estimate; the findings explain why one person's answer cannot show the effect                                                                    |
| Chunking                       | `chunk`   | Two rounds of letters for 5 s each, ungrouped then grouped into familiar units; recall typed and scored                                                                           |

Every experiment ends with "Your demonstration · this attempt only" and "What the research found"
(with an evidence label). Finishing one gives +20 IP. A demo left halfway resets when you leave the
page; a finished result is kept.

### 1.6 Games

- **Mind Reader:** 6 cards per round from 9, in random order with shuffled answers. Pick what most
  people would notice, remember or choose; +5 IP for each right pick; each answer explains why and
  links to its concept. The best round is kept.
- **The Decision Trap:** 4 fictional app screens. Make a choice, tick the forces you think acted on
  it (6 forces), then Reveal: forces you spotted give +5 IP each. A summary ends the game.

### 1.7 Learning, points and badges

- **Insight points (IP):** +10 for a right Lock-it-in answer or review, +20 per finished
  experiment, +5 per Mind Reader hit or spotted force.
- **States:** New → Seen (opened its exhibit) → Learned (answered Lock it in correctly) →
  Remembered (three correct reviews in a row).
- **Review Deck:** a learned concept comes back after 1, 3 and 7 days. A miss sends it back to day
  1. The answer order is rotated so the right answer isn't always first.
- **Days:** the day counter advances only with **"Prototype: skip to tomorrow"**, as in the
  artifact (see open questions).
- **Badges (8):** First experiment, Bench regular, Perception explorer, Grand tour, Myth buster,
  Mind reader, Trap spotter, Long memory. Earning one shows a toast that replaces the action's own
  message.
- **Notebook chip** in the bar shows IP and the number of reviews due.

### 1.8 Storage

- Key `aaux.air.playground.v1`: `{prog, ip, done, bm, day, badges, mrBest, dtDone, ans}`.
- Air's own progress (`aaux.progress.v1`) is never read or written.
- "Wipe all progress" asks for confirmation first and removes only the Playground's key.

## 2. Visual specification

- **Theme:** Air. The wrapper is `.territory.ap[data-element="air"]`. The artifact's colour roles
  map to Air tokens in `.ap`:

  | Role                                  | Token                                     |
  | ------------------------------------- | ----------------------------------------- |
  | paper (page)                          | `--t-bg`                                  |
  | surface                               | `--earth-800`                             |
  | bench (experiment area)               | `--earth-700`, with `--earth-600` grid    |
  | ink (headings, borders, hard shadows) | `--text-heading`                          |
  | soft text                             | `--text-soft`                             |
  | muted text                            | `--text-faint`                            |
  | rules                                 | `--earth-line`                            |
  | lines                                 | a mix of `--text-faint` and `--earth-800` |
  | highlighter (the artifact's yellow)   | `--accent` (Air mint)                     |
  | text on the highlighter               | `--on-accent`                             |
  | pen (links, the odd dot)              | `--accent`                                |

- **Without site tokens:** the six category colours are the artifact's hex values (in the data).
  The UX Laws card has a `--water` left border, marking where it leads.
- **Type:** the site fonts. Headings use `--font-display` (Fraunces) where the artifact used
  Bricolage Grotesque; body text uses `--font-body` where it used Inter. Labels use a system mono
  stack in small caps-style uppercase.
- **The artifact's look, kept:**
  - the **bench**: a grid-paper panel (24px grid) with a 1.5px ink border, around every experiment;
  - square corners and 1.5px ink borders on cards, tiles, buttons and inputs;
  - hard `3px 3px 0` ink shadows on primary buttons and on tile hover, with a 1px lift;
  - the highlighter: the hero's "click?", the takeaway card, primary buttons, right answers, the
    due count and the toast;
  - dashed borders for "limits", locked badges and unseen map cells.

## 3. Interaction behaviour

- **Navigation:** on every route change the site scrolls to the top and focuses `<main>`. Exhibits
  are re-mounted per concept, so a demo never carries over to another exhibit.
- **Focus:**
  - Pop-out Start moves focus to the first dot.
  - Hick rounds keep focus on the option buttons: they use `aria-disabled` during "Get ready", so
    focus is not lost between rounds.
  - Von Restorff and chunking move focus to the recall input when the words or letters hide.
  - Wipe: asking moves focus to "Keep my progress"; either answer returns it to "Wipe all
    progress".
- **Announcements:** the toast is a polite live region (3.4 s). Answers, verdicts, findings and the
  Hick stage are `role="status"` or `aria-live`.
- **Buttons, not colour alone:** right and wrong answers say so in words; chips and options use
  `aria-pressed`; answered options are disabled.
- **Sessions kept across navigation** (`useKept`): the Library filter, the pop-out result, the Review
  Deck card, finished demos, and Mind Reader and Decision Trap games in progress.
- **Reduced motion:** all transitions and hover lifts switch off under `prefers-reduced-motion`.
- **Targets:** every control is at least 44px tall, primary buttons 50px, answer options 48px.

## 4. Responsive rules

- Grids use `auto-fit` columns with a minimum width per grid, so they fall to one column on small
  screens.
- **720px and below:** the sub-navigation bar is no longer sticky.
- **600px and below:** the navigation moves to its own row and scrolls sideways if needed.
- The change-blindness dashboard wraps its side navigation above the main panel when narrow.
- **No horizontal overflow at 360px** on the pages checked (Home, Library, Lab exhibits, Notebook,
  Ethics, Games, the Decision Trap).

## 5. Implementation notes

### 5.1 Files

| Path                                                | What                                                                                                                               |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `src/pages/air/playground/PlaygroundPage.jsx`       | The shell: sub-navigation bar with the Notebook chip, the view switch, footer, toast, title, `markSeen`                            |
| `src/pages/air/playground/playgroundData.js`        | Lookups, paths (`pg`, `readPlaygroundPath`), title, state helpers, the rotation, and the random and time helpers                   |
| `src/pages/air/playground/state/playgroundStore.js` | The progress store (`useSyncExternalStore`), badges, toast, and `useKept` (sessions kept in memory)                                |
| `src/pages/air/playground/components/ui.jsx`        | PLink, Dot, Eyebrow, Btn, Findings, Research, BackLink                                                                             |
| `src/pages/air/playground/views/`                   | Home, Library, Lab, Games, Ethics, Exhibit, Notebook                                                                               |
| `src/pages/air/playground/demos/`                   | HickChoice, ChangeBlindness, GestaltSandbox, VonRestorff, Anchoring, Chunking, plus `useDemo.js` and `index.js`                    |
| `src/pages/air/playground/games/`                   | MindReader, DecisionTrap                                                                                                           |
| `src/data/air/playground/`                          | `content.js`, `pages.js`                                                                                                           |
| `src/styles/sub-areas/air-playground.css`                     | All styles, scoped under `.ap` with `ap-` classes; imported last in `styles/index.css`                                             |
| Also changed                                        | `app/router/routes.js` (`PLAYGROUND_ROOT`, `isPlaygroundRoute`), `app/App.jsx` (the lazy page), `pages/air/AirPage.jsx` (the entry button) |

### 5.2 Technique

- The artifact was a single vanilla-JS file. It is ported to React, keeping its markup, wording,
  states and timings.
- Randomness and time (`shuffle`, `randomInt`, `now`, `dayOfMonth`) go through helpers in
  `playgroundData.js` and run only in handlers, effects and initialisers.
- The Playground's "highlighted" modifier class is `lit`, not `hl`: `.hl` is the root class of
  Fire's Heuristics Lab and would pick up its styles.

### 5.3 Changes from the artifact

- **Name:** "UX Psychology Playground", the artifact's own. Dropped "part of ALL About UX" and
  "prototype" from the footer and the home eyebrow, and the artifact's own header and brand: the
  site provides these, and an `ap-bar` sub-navigation replaces the header.
- **"Museum of Huh" references** now link to the matching UX Laws page (`#water/laws/<slug>`). Each
  exhibit with a related law gets "The design rule · in UX Laws" with "Open <law> in UX Laws →".
- **Fonts:** the site's fonts replace Bricolage Grotesque and Inter.
- **Highlighter colour:** the artifact's yellow is Air's mint accent, so the Playground sits in the
  Air theme.
- **Hick's Law buttons** use `aria-disabled` instead of `disabled` during "Get ready", so keyboard
  focus is not lost between rounds.
- Kept as in the artifact, though they read as prototype wording: "Prototype: skip to tomorrow",
  "Six experiments are playable in this prototype", "Scene packs come in the full build", and
  "Release 2" on the locked game. See open questions.

### 5.4 Verification (2026-12-03)

- `npm run lint`: passes.
- `npm run build`: passes. The Playground chunk is 81 kB (26 kB gzip).
- A browser smoke test passed 78 of 78 checks:
  - entry from Air, the route, the header marking Air, `data-element`, titles;
  - every page and all 24 exhibits, the unknown-route fallback, every exhibit marked Seen;
  - the pop-out challenge and its focus, Library search, the UX Laws link;
  - every demo end to end (Hick 12 rounds, flicker 3 rounds with Show me, gestalt with and without
    a cue, von Restorff after 6 s, anchoring, chunking 2 rounds);
  - Lock it in, bookmark, the Review Deck on the next day, a Mind Reader round, the Decision Trap,
    badges and the toast;
  - wipe with its focus moves, the storage key, Air progress untouched;
  - no overflow at 360px, and no console errors.

## 6. Open questions for the owner

- **Decision Trap total:** the summary says "of 7 forces", but the four scenarios hold 6. Kept as in
  the artifact.
- **Prototype wording** (§5.3): keep, reword, or remove "Prototype: skip to tomorrow" and the other
  prototype lines? Should the day counter follow the real calendar instead?
- **Planned and locked items:** 18 concepts show "planned experiment" cards, and two games are
  placeholders. Are more experiments coming?
- **Fonts:** keep the site's fonts, or load Bricolage Grotesque and Inter for the Playground?
- **Air badge:** should finishing anything in the Playground count toward Air's "Mind Explorer"
  badge? It doesn't now (separate progress, as for the other sub-areas).
