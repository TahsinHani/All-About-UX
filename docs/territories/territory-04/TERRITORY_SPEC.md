# WCAG Playground: territory specification (Life)

The specification for the **WCAG Playground**, a sub-area of the Life territory at `#life/wcag…`.
It was built from the owner's Claude artifact "WCAG Playground prototype" (see
[claude.ai](https://claude.ai/artifact/TwX98G3HtKvBxNwyviM8S7)), which was analysed once on 2026-12-03. Everything below
records what the artifact does and how this site implements it. Changes from the artifact are listed
in §5.3. The existing Life page is described in [TERRITORY_BRIEF.md](TERRITORY_BRIEF.md) and stays as
it is.

## 1. Functional requirements

### 1.1 Entry and placement

- The Life page gets one addition: an **"Enter WCAG Playground →"** button (`extraLinks` in
  `LifePage.jsx`). Nothing else on the Life page changes.
- The Playground follows the pattern of Fire's Heuristics Lab and Water's UX Laws:
  - it loads lazily;
  - it has its own sub-navigation bar under the site header;
  - it has its own progress, which never touches Life's fragments or badge (`aaux.progress.v1`).
- The site header keeps **Life** marked as current, and `<main data-element="life">` themes it.

### 1.2 Routes

| Route                                                                      | Page                                        | Browser title                                        |
| -------------------------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------- |
| `#life/wcag`                                                               | Home                                        | `WCAG Playground · Life — UX Playground`              |
| `#life/wcag/start`                                                         | Start here                                  | `Start here · WCAG Playground · Life — UX Playground` |
| `#life/wcag/learn`                                                         | Learn                                       | same pattern                                         |
| `#life/wcag/practise`                                                      | Practise                                    |                                                      |
| `#life/wcag/play`                                                          | Play                                        |                                                      |
| `#life/wcag/reference`                                                     | Reference                                   |                                                      |
| `#life/wcag/data`                                                          | Reference, scrolled to "Your learning data" | as Reference                                         |
| `#life/wcag/glossary`                                                      | Glossary                                    |                                                      |
| `#life/wcag/about`                                                         | How this site is designed                   |                                                      |
| `#life/wcag/flashcards`, `name-it`, `sort`, `map`, `detective`, `match-up` | The six games                               |                                                      |
| `#life/wcag/<anything else>`                                               | Home, as in the artifact                    |                                                      |

`routes.js` accepts `life/wcag` and `life/wcag/<lowercase-slug>`. Unknown slugs show the
Playground's home page.

### 1.3 Content (data in `src/data/life/wcag/`)

- `criteria.js`: all **86** WCAG 2.2 success criteria, each with:
  - id, title and level (31 A, 24 AA, 31 AAA);
  - the version that introduced it;
  - a plain-language summary;
  - the slug of its W3C "Understanding" page.

  It also holds the **13** guidelines. The file was extracted from the artifact by script, so the text is exact.

- `content.js`:
  - the 4 principles: name, question and colour;
  - the **12 essentials** deck (1.1.1, 1.2.2, 1.3.1, 1.4.1, 1.4.3, 2.1.1, 2.4.4, 2.4.7, 2.5.8, 3.1.1, 3.3.2, 4.1.2);
  - the page titles and the navigation;
  - 14 glossary terms;
  - the 4-step beginner path;
  - the Play cards;
  - the 8 Practise experiments;
  - the 4 "Break this card" barriers;
  - the three design-rationale tables.
- `games.js`:
  - the Detective case: 11 parts of the fictional Brightside page, 6 of them barriers, each with a criterion, why, fix and hint;
  - the 8 Match-Up problems.

### 1.4 Pages

- **Home:**
  - The hero "Can everyone use this website?" with "Start here — about 15 minutes" and "I know the basics: play".
  - A **live flashcard**:
    - It starts on 2.4.7.
    - "Show answer" flips it in 3D.
    - "Try another" picks a random essential.
    - "Study the essentials" goes to Flashcards.
  - "Your next step", the "Three ways to learn" cards, and the POUR cards with criteria counts.
- **Start here:**
  - The 4-step path. Each step shows its state (Go, or Revisit · done). A step is done when:
    - the visitor has seen the Start, Learn or Practise page for that step;
    - for the last step, any essential card has been graded.
  - Three explainers: what accessibility is, what WCAG is, and what A, AA and AAA mean.
- **Learn:**
  - Three cards for the A, AA and AAA levels.
  - Each principle has:
    - a mastery meter;
    - a "Study ⟨principle⟩ flashcards" button: all 86 cards, filtered to that principle, as a fresh session;
    - one collapsible `<details>` per guideline, listing its criteria with level and mastery tags.
- **Practise:**
  - 8 experiment cards. Only "Colour contrast" is "Built in the app"; the other 7 are "In development" (dashed).
  - The **Break this card** experiment: four switches (low contrast, no focus indicator, no visible labels, small targets) restyle a sign-up card.
  - The frame turns to a dashed "⚠ Barrier demo", and a polite live line lists the active barriers.
- **Play:** "Your next step", overall mastery, 4 memory games, and 2 apply games plus 2 locked "Coming in Release 2" cards (Fix the Interface, Keyboard Only).
- **Reference:**
  - Search, plus filters for principle, level (including "A and AA"), version and my mastery.
  - A live count "n of 86 criteria" and a table with Understanding links.
  - **Your learning data:**
    - a "Save my learning in this browser" switch;
    - "Clear my learning…" with an inline confirmation (Yes, clear it / Cancel).
- **Glossary:** the 14 terms in alphabetical order.
- **About:** three tables (UX laws, Nielsen heuristics, WCAG in practice) explaining how the Playground was designed.

### 1.5 Games

Every game has a breadcrumb (Home › Play › game), a lead, and a "How to play" box. Feedback
appears instantly, with the right answer and a short explanation.

| Game                    | Rules                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Flashcards              | **Show me:** number → name, or name → number. **Deck:** essentials (12) or all 86. **Principle:** All, P, O, U or R. A session takes up to 12 cards: due cards first (oldest first), then new ones. If none are due or new, it is 12 random cards marked "extra practice". Flip, then "Knew it" or "Didn't know it". A missed card comes back later in the same session. The end screen shows the score, a mastery block and "Next set of cards" |
| Name that criterion     | 10 rounds, weighted toward the criteria you know least, alternating direction. 4 options from the same principle. Round dots, and a feedback panel that takes focus. Results table with "Mastery now"                                                                                                                                                                                                                                            |
| Sort by level           | 12 criteria (weighted). Choose A, AA or AAA. Three columns fill as you go                                                                                                                                                                                                                                                                                                                                                                        |
| Build the WCAG map      | Place the 13 guidelines under the 4 principles, counting misplacements. The board shows empty slots until each guideline is placed. Not graded                                                                                                                                                                                                                                                                                                   |
| Accessibility Detective | Inspect the 11 parts of the fictional page. Each part's accessible name says what a screen reader hears. Barriers are pinned #1…#6 into the case file; other parts count as false alarms. "Get a hint" pulses the next barrier and shows a toast. "Reveal all" and "Restart" are available. Each barrier found is graded as known                                                                                                                |
| WCAG Match-Up           | 8 problems. Pick the failed criterion, then the principle. Graded on the criterion. Results table at the end                                                                                                                                                                                                                                                                                                                                     |

The **deck choice** (essentials or all) is shared by Flashcards, Name it and Sort, as in the
artifact. **Game sessions are kept** while the site is open: leave a game and come back, and it
carries on where you were.

### 1.6 Learning and spaced repetition

- Each criterion has a box `b` from 0 to 5 and a due time `d`.
  - "Known" moves it up one box, to at most 5. "Missed" sends it back to box 1.
  - Review intervals by box: 0, 0, 1 day, 3 days, 7 days, 16 days.
- Mastery: **New** (box 0), **Learning** (boxes 1–2), **Remembered** (box 3 or more). It is shown
  as tags (○ ◐ ●) and as striped and solid meters.
- **Your next step** suggests, in order:
  1. the first unfinished path step;
  2. "Ready to review: n flashcards are due";
  3. "Keep going" → WCAG Match-Up.

### 1.7 Display settings

- The **Aa Display** popover in the sub-navigation bar has two settings:
  - **Text size:** 100%, 125% or 150%.
  - **Spacing:** Normal or Relaxed (line height 1.95, letter spacing 0.03em, word spacing 0.08em).
- The settings apply to the whole Playground, and are saved in this browser.
- The popover closes on Escape (returning focus to the button), on a pointer press outside it, or
  when focus leaves it.

### 1.8 Storage

| Key                         | Holds                                                                                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `aaux.life.wcag.v1`         | `{ tracking, m: { id: { b, d } }, seen: { page: 1 } }`. When saving is off, the state stays in memory only. Clearing removes the progress and the pages seen |
| `aaux.life.wcag.display.v1` | `{ fs, lh }`                                                                                                                                                 |

Game sessions and the Reference filters live in memory only, as in the artifact.

## 2. Visual specification

- **Theme:** Life. The wrapper is `.territory.wp[data-element="life"]`. The artifact's colour roles map to Life tokens in `.wp`:

  | Role                                  | Token                                     |
  | ------------------------------------- | ----------------------------------------- |
  | page                                  | `--t-bg`                                  |
  | surfaces                              | `--earth-800` and `--earth-700`           |
  | ink (headings, borders, hard shadows) | `--text-heading`                          |
  | text                                  | `--text-strong`                           |
  | muted text                            | `--text-faint`                            |
  | lines                                 | `--earth-line`                            |
  | strong lines                          | a mix of `--text-faint` and `--earth-800` |
  | accent                                | `--accent` (Life green)                   |
  | text on the accent                    | `--on-accent`                             |

- **Without site tokens:** the pass, fail, warn and info colours and the four principle colours
  (P #aba4ff, O #74d69c, U #f3bd65, R #ff9a90) are the artifact's dark-theme values, kept as `--wp-*`
  variables.
- **Type:** the site fonts. Headings use `--font-display` (Fraunces) and body text uses
  `--font-body` (Manrope). Monospace text uses a system mono stack. The artifact's Atkinson
  Hyperlegible fonts are not loaded; see §5.3.
- **The artifact's look, kept:**
  - 2px ink borders and 16–18px radii;
  - hard 6–8px offset shadows on question cards and flashcards;
  - PASS/FAIL tags with icons and border styles (dashed for fail, dotted for locked or new);
  - level badges (AA filled, AAA with a double border);
  - striped "learning" meters and round markers;
  - dashed barrier frames.
- **Fictional products keep their light colours on purpose:** the Break-this-card sign-up card
  and the Brightside travel page, including its 1.7:1 promo text.

## 3. Interaction behaviour

- **Focus:**
  - On arrival at any page, its `h1` takes focus. `#life/wcag/data` scrolls to "Your learning data" instead.
  - After an answer, focus moves to the feedback panel. After "Next", it moves to the first option or to the end heading.
  - After flipping a card, focus moves to "Knew it". After clearing, it moves back to "Clear my learning…". Cancel moves focus to the Cancel button first.
  - Detective keeps focus on the inspected part.
- **Announcements:**
  - A polite live region announces every answer, every Display change and the saving switch.
  - The Detective's "case solved" message and its hints also show a 6-second toast.
- **Glossary words** are toggletip buttons (`aria-expanded`, `aria-controls`). Escape on the word or inside the definition closes it and returns focus to the word.
- **Flashcards:** the hidden face of a card is `inert`.
- **Answered options** use `aria-disabled`. Right and wrong are shown with words, icons and border styles, never colour alone.
- **Reduced motion:** the card flip, hint pulse and all transitions switch off under `prefers-reduced-motion`.
- **Targets:** every control is at least 44px tall. Segmented options are 36px tall, inside a 44px group, as in the artifact.

## 4. Responsive rules

- **900px and below:** the home hero and the Detective layout become one column.
- **720px and below:** the sub-navigation bar is no longer sticky, and wraps.
- **600px and below:**
  - tables stack, with a label before each cell;
  - the beginner path's button moves under its text;
  - the Brightside hero stacks;
  - navigation links get tighter padding.
- **No horizontal overflow at 360px** on any page (verified).
- Text at 150% reflows without loss.

## 5. Implementation notes

### 5.1 Files

| Path                                     | What                                                                                                                          |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `src/pages/life/wcag/WcagPage.jsx`       | The shell: sub-navigation bar, Display menu, footer, live region and toast, title, focus on arrival                           |
| `src/pages/life/wcag/wcagData.js`        | The criteria as objects, decks, mastery helpers, weighted picks, paths, next step                                             |
| `src/pages/life/wcag/state/wcagStore.js` | The learning and display stores (`useSyncExternalStore`), `useKept` (game sessions kept in memory), `say()`, `useFocusNext()` |
| `src/pages/life/wcag/components/ui.jsx`  | Tag, Lvl, PChip, MTag, MasteryBlock, Steps, Term, NextStep, Seg, DeckSeg, Crumbs, PageHead, HowTo, WLink                      |
| `src/pages/life/wcag/views/`             | Home, Start, Learn, Practise (Break this card), Play, Reference (with learning data), Glossary, About                         |
| `src/pages/life/wcag/games/`             | Flashcards, NameIt, SortByLevel, WcagMap, Detective, MatchUp, plus `sessions.js` (new-session builders)                       |
| `src/data/life/wcag/`                    | `criteria.js`, `content.js`, `games.js`                                                                                       |
| `src/styles/sub-areas/life-wcag.css`               | All styles, scoped under `.wp` with `wp-` classes; imported last in `styles/index.css`                                        |
| Also changed                             | `app/router/routes.js` (`WCAG_ROOT`, `isWcagRoute`), `app/App.jsx` (the lazy page), `pages/life/LifePage.jsx` (the entry button)      |

### 5.2 Technique

- The artifact was a single vanilla-JS file. It is ported to React, keeping its markup, wording,
  states and focus order.
- Scaling: the Display text size scales only the Playground, not the site header. All Playground
  sizes are multiples of `--u` (`1rem × --wp-fs`).
- Randomness and time (`shuffle`, `Date.now`) run only in handlers and state initialisers.

### 5.3 Changes from the artifact

- Dropped:
  - the "Review prototype" banner;
  - the artifact's own header, skip link and brand. The site already provides these; a `wp-bar` sub-navigation replaces the header.
  - "Part of ALL About UX" in the footer.
- Dropped: the **Colours** (light/dark) option in Display, because the site has one dark theme. Two
  About-table lines that mentioned light/dark colours were shortened to match. This follows D34
  (Water).
- **Fonts:** the site's fonts replace Atkinson Hyperlegible, to keep the site consistent. **Open
  question for the owner:** the artifact chose Atkinson for legibility.
- Fixed: the Sort board's `aria-label` now has `role="group"`, so the label is valid.

### 5.4 Verification (2026-12-03)

- `npm run lint`: passes.
- `npm run build`: passes. The WCAG Playground chunk is 89 kB (26 kB gzip).
- A browser smoke test passed 72 of 72 checks:
  - entry from Life, titles, every page, and h1 focus;
  - toggletips, and Study → Flashcards;
  - a full session of every game, and sessions kept across navigation;
  - Break this card, Reference filters, Display at 150%, and clearing data;
  - storage keys, with Life progress untouched;
  - no overflow at 360px on all 14 pages, and no console errors.
