# Project Overview: UX Playground

Audit date: 2026-12-03. Everything below was read from the code. Items that could not be
confirmed from the code are marked **(unconfirmed)**.

## 1. What it is

An educational, interactive single-page site that teaches four UX disciplines as four
"elements". The four together form "Earth":

| Element | Discipline         | Theme                                          | Badge                  |
| ------- | ------------------ | ---------------------------------------------- | ---------------------- |
| Air     | UX Psychology      | The Human Mind                                 | Mind Explorer          |
| Water   | UX Laws            | The Flow of Human Interaction                  | Flow Master            |
| Fire    | UX Heuristics      | The Art of Usability                           | Usability Guardian     |
| Life    | WCAG Accessibility | The Connection Between Everyone and Everything | Accessibility Champion |
| Earth   | Balance Challenge  | All four combined                              | UX Architect           |

Visitors complete exercises to recover "knowledge fragments" (one per exercise). Recovering all
of a territory's fragments earns its badge. The site is static, with no accounts, no backend and
no analytics code. The only external requests are Google Fonts and the outbound source links.

## 2. Technology stack

| Area       | Choice                                                                                        |
| ---------- | --------------------------------------------------------------------------------------------- |
| UI         | React `^19.3.1`, `react-dom` `^19.3.1`. Function components and hooks, plain JSX (no TypeScript) |
| Build      | Vite `^8.4.1` with `@vitejs/plugin-react` `^6.3.1`, `base: "./"` (relative asset paths)        |
| Styling    | Plain CSS with custom properties. No preprocessor, CSS-in-JS or utility framework              |
| Routing    | Custom hash router (`src/app/router/`). No router dependency                                        |
| State      | React Context: `ProgressProvider` (site-wide) and `LabProvider` (Heuristics Lab), plus `localStorage` |
| Lint/format | ESLint 10 (flat config: js recommended, react-hooks, react-refresh), Prettier 3 (`printWidth: 100`) |
| Fonts      | Google Fonts: Fraunces (display), Manrope (body)                                               |
| Hosting    | GitHub Pages via `.github/workflows/deploy.yml` (Node 22, `npm ci`, lint, build, deploy `dist/`) |
| Tests      | None                                                                                          |

There are only two runtime dependencies: `react` and `react-dom`.

## 3. Entry points and boot sequence

1. `index.html` holds the meta tags, the theme colour `#0f1512`, the font links and `<div id="root">`. It loads `/src/main.jsx`.
2. `src/main.jsx` calls `createRoot(...).render(<StrictMode><App/></StrictMode>)` and imports `styles/index.css`.
3. `src/app/App.jsx` wraps the app in `RouterProvider` and then `ProgressProvider`. `AppShell` renders:
   the skip link, `SiteHeader`, `<main id="main" tabIndex=-1 data-element=…>` holding the page,
   `SiteFooter` and `Announcer`.
   - When the route changes, it sets `document.title`, scrolls to the top instantly and focuses `<main>`. This is skipped on the first render.
   - The four sub-areas (Heuristics Lab, UX Laws, WCAG Playground, UX Psychology Playground) are each loaded with `React.lazy` as separate chunks.

## 4. Routes (hash-based, `src/app/router/routes.js`)

| Hash                                | Page                                       |
| ----------------------------------- | ------------------------------------------ |
| `#home` (or empty/unknown)          | `HomePage`                                 |
| `#air`, `#water`, `#fire`, `#life`  | Territory pages                            |
| `#balance`                          | `BalancePage` (element `earth`)            |
| `#spirit`                           | Legacy alias, redirects to `life` (already present in the original build) |
| `#fire/lab`                         | Heuristics Lab home                        |
| `#fire/lab/<page>`                  | `heuristics, experiments, play, spot, showdown, drill, map, notebook, references, about` |
| `#fire/lab/01` … `#fire/lab/10`     | Lesson pages                               |
| `#air/playground…`                  | UX Psychology Playground ([spec](../territories/territory-02/TERRITORY_SPEC.md)) |
| `#water/laws…`                      | UX Laws ([spec](../territories/territory-03/TERRITORY_SPEC.md)) |
| `#life/wcag…`                       | WCAG Playground ([spec](../territories/territory-04/TERRITORY_SPEC.md)) |

`Link` (`components/Link.jsx`) calls `go()`, which sets `location.hash`. Modifier clicks keep
the default browser behaviour. `ScrollLink` scrolls to an in-page id and moves focus there,
honouring reduced motion. `routeElement("fire/lab/03")` returns `"fire"`, which drives header
highlighting and theming.

## 5. Source layout

See the folder map in [README.md](../../README.md). In summary:

- `components/`: shared UI, including the layout (header, footer, announcer), the territory page
  shell, shared exercises (`Codex`, `ScenarioQuiz`, `Detective`, `Audit`), `ElementGlyph`,
  `EarthGlobe`, `Landscape` and `ui.jsx` (`Arrow`, `Kicker`, `Meter`, `Feedback`, `Field`).
- `pages/<element>/`: the page file and `exercises/`. `pages/fire/lab/` is the Heuristics Lab.
- `pages/home/knowledge-map/`: the interactive concept map on the home page.
- `data/`: all text content (see §7).
- `app/progress/`, `app/router/`, `hooks/usePrefersReducedMotion.js`, `utils/contrast.js`
  (WCAG contrast maths) and `utils/seededShuffle.js`.
- `styles/`: see [GLOBAL_DESIGN_SYSTEM.md](GLOBAL_DESIGN_SYSTEM.md).
- `assets/elements/`: PNG glyphs for air, water, fire and life. Earth's glyph is an inline SVG.

## 6. Pages and features

### Home (`#home`)

- **Hero** (`pages/home/Hero.jsx`): an animated SVG sky with stars, flowing streams, rising
  embers and an Earth limb with a four-colour rim. It has the headline "Four Elements. One
  Experience.", two CTAs ("Explore the Earth" scrolls to `#atlas`, "Begin in Air") and the
  element strip.
- **Knowledge Map** (`pages/home/knowledge-map/`): 16 concepts, 18 connections, 5 tensions and 3
  patterns (`data/knowledgeMap.js`). It has a "links" view and a "tensions" view, a side
  `MapPanel` and a `TensionChallenge` whose answers persist in `aaux.tensions.v1`. It uses
  territory landscapes and the Earth globe, and respects reduced motion.
- **Earth Balance** (`EarthBalance.jsx`): the `EarthGlobe` quadrants light up with each
  territory's progress ratio. It shows a meter per element and badges.
- **Territory List** (`TerritoryList.jsx`): cards linking to each territory.

### Territory pages (`components/territory/TerritoryPage.jsx`)

They share one layout: a hero (art, glyph, kicker, h1, lede, fragment meter, badge), a sticky
section nav that marks completed sections, a "method" intro with an evidence note, one
`TerritorySection` per exercise with a fragment status pill, and a closing section. Section
text and order come from `data/<element>/page.js`. Each page file maps section ids to
components.

| Territory | Exercises (section id → component)                                                                                                                                                                                     |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Air (6)   | codex→`MindCodex`, load→`CognitiveLoad`, perception / mental / action / quiz→`ScenarioQuiz`                                                                                                                             |
| Water (6) | codex→`LawsCodex`, fitts→`FittsPlayground`, hick→`HickExperiment`, jakob→`JakobChallenge`, gestalt→`GestaltExplorer`, decision→`ScenarioQuiz`                                                                         |
| Fire (7)  | codex→`HeuristicCodex`, detective→`UxDetective`, violations→`ViolationChallenge`, fix→`FixTheInterface`, severity→`SeverityRanking`, before-after→`BeforeAfter` (drag slider), audit→`UsabilityAudit` (checklist, copy report to clipboard, `aaux.fire.audit.v1`) |
| Life (7)  | codex→`A11yCodex`, contrast→`ContrastLab`, keyboard→`KeyboardChallenge`, detective→`A11yDetective`, screenreader→`ScreenReaderPerspective`, inclusive→`InclusiveDesign`, audit→`A11yAudit` (`aaux.life.audit.v1`)        |
| Balance (1) | challenge→`BalanceChallenge` (8 scenarios via `ScenarioQuiz`, two per element. The globe fills per element as answers are correct) |

The Fire page's closing section has an extra "Enter the Heuristics Lab" button. The code comments
call it "the only addition to the Fire page".

### Heuristics Lab (`#fire/lab…`, `pages/fire/lab/`)

A sub-area of Fire with its own navigation bar (Heuristics, Experiments, Play, Map, Notebook),
breadcrumb, footer, toast and live region. Its content is in `data/fire/lab/content.js` (about 1,400 lines).

- **10 lessons** (`views/LessonPage.jsx`, `LessonQuiz.jsx`). All 10 are published (`pub: true`).
  Each opens with a hands-on **experiment** (10 in total: upload, oven, editor, dialogs, booking,
  reorder, inbox, trains, signup, parcel), uses lesson specimens, and ends with a quick check
  (score out of 3).
- **Games**: `SpotTheViolation` (2 rounds), `Showdown` (6 items), `RecallDrill` (spaced review
  at 1, 3 and 7 days).
- **Mysteries** (`views/Mystery.jsx`): 3 daily "homepage mysteries" picked by day number.
- **Heuristic Map** (`views/HeuristicMap.jsx`): 13 relations between heuristics.
- **Notebook**: knowledge level per heuristic (Unseen, Seen, Practised, Strong), achievements
  (9), a toggle to hide achievement toasts, and reset.
- **References** and **About** pages.
- "Coming soon" placeholders (`SOON` in content.js): 3 case studies (Basket&Co, Ledgerly,
  Snackr) and 2 games (Fix This UI, Heuristic Detective).
- Fictional app screens ("specimens") stay light-themed on a graph-paper "stage", on purpose:
  they look like real apps.

## 7. Content and data (`src/data/`)

- `elements.js`: `ELEMENTS`, `ELEMENT_ORDER` (air, water, fire, life), `ELEMENT_LINKS`,
  `ELEMENT_JOBS`, `ELEMENT_COLORS`.
- `progress.js`: `FRAGMENTS` (27 in total: Air 6, Water 6, Fire 7, Life 7, Earth 1) and `BADGES`.
- `heuristics.js`: `HEURISTICS` (Nielsen's 10) and `SEVERITY_SCALE` (0–4).
- `knowledgeMap.js`, plus `air/`, `water/`, `fire/`, `life/` and `balance/`. Each has a `page.js`
  and exercise content.
- Sources cited in the footer: NN/g, Laws of UX, WCAG 2.2, W3C WAI, Interaction Design Foundation.
  Lab text states: "Explanations, analogies and examples here are original. All products shown
  are fictional."

## 8. State and persistence (`localStorage`)

| Key                  | Owner                                | Contents                                                       |
| -------------------- | ------------------------------------ | -------------------------------------------------------------- |
| `aaux.progress.v1`   | `ProgressProvider`                   | `{ visited: [], done: [fragment ids] }`                         |
| `aaux.fire.lab.v1`   | `LabProvider`                        | `v:1`, seen, practised, quiz, recall, exp, spot, show, drill, ach, hideAch, myst |
| `aaux.tensions.v1`   | `KnowledgeMap`                       | tension challenge answers                                      |
| `aaux.fire.audit.v1` | Fire Usability Audit                 | audit checklist state                                          |
| `aaux.life.audit.v1` | Life Accessibility Audit             | audit checklist state                                          |
| `aaux.air.playground.v1` | UX Psychology Playground         | see the Air spec                                               |
| `aaux.water.museum.v1` | UX Laws                            | see the Water spec                                             |
| `aaux.life.wcag.v1`, `aaux.life.wcag.display.v1` | WCAG Playground | progress and display settings                    |

Every read and write is wrapped in `try/catch` so the site still works when storage is
unavailable. `complete(id)` announces "Knowledge fragment recovered: …" or "Badge earned: …"
through `Announcer`, which provides both a visually hidden `role=status` region and a visual
toast that clears after 5.2 s. The footer's "Clear my progress" (with confirmation) resets
`aaux.progress.v1` only. The Lab's progress is reset from the Lab Notebook.

## 9. Development history (from files on disk)

- `_original-build/` holds an earlier minified production build (one JS bundle and one CSS
  bundle). It is git-ignored and ESLint-ignored, and the README calls it a "backup of the old
  minified build; not part of the site".
- The current `src/` matches that build closely. CSS property order is identical to the minified
  CSS, and some JS keeps minifier traces (`1e3`, `==`, `background: 0 0`). This suggests the
  source was recovered or reconstructed from that build and then reorganised and commented
  **(unconfirmed: please confirm how `src/` was produced)**.
- Not in the original build, so added since: the whole Heuristics Lab (`fire/lab` does not occur
  in the original bundle), README, the deploy workflow, ESLint/Prettier config and the annotated
  `index.html`.
- All source files are dated 2026-12-03. `README.md` and `dist/` were last written at about
  15:53–15:55 that day.
- Since the audit the project has become a git repository (`main`, GitHub remote `origin`).

## 10. Territories: status and where they are documented

Folder 01 is the completed reference territory; 02 to 04 follow site order.

| Folder | Territory | Status | Docs |
| ------ | --------- | ------ | ---- |
| `docs/territories/territory-01/` | Fire: UX Heuristics, plus the Heuristics Lab | **Complete** (preserve exactly) | [brief](../territories/territory-01/TERRITORY_BRIEF.md), [status](../territories/territory-01/IMPLEMENTATION_STATUS.md) |
| `docs/territories/territory-02/` | Air: UX Psychology | UX Psychology Playground implemented | [brief](../territories/territory-02/TERRITORY_BRIEF.md), [spec](../territories/territory-02/TERRITORY_SPEC.md) |
| `docs/territories/territory-03/` | Water: UX Laws | UX Laws implemented | [brief](../territories/territory-03/TERRITORY_BRIEF.md), [spec](../territories/territory-03/TERRITORY_SPEC.md) |
| `docs/territories/territory-04/` | Life: WCAG Accessibility | WCAG Playground implemented | [brief](../territories/territory-04/TERRITORY_BRIEF.md), [spec](../territories/territory-04/TERRITORY_SPEC.md) |

The earlier Air, Water and Life pages (§6) are unchanged apart from an entry button to each
sub-area.

Earth (the Balance Challenge, `#balance`) is not one of the four territories. It is documented
in §6 and in [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md).

Relationships between the territories: the six `ELEMENT_LINKS` in `data/elements.js` (Air→Water
"Behaviour becomes pattern", Water→Fire "Patterns become principles", Fire→Life "Usable for
everyone", Life→Air "Every mind is different", Air→Fire "Minds shape principles", Water→Life
"Laws for every body"), plus the Knowledge Map's 18 concept connections and 5 tensions.

Design and technical decisions: see [DECISION_LOG.md](DECISION_LOG.md).
