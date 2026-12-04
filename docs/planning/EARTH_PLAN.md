# All About UX — Earth: repository discovery and plan

Planning document only. Nothing in it is implemented. Findings are as of 2026-12-04.

Labels used: **Observed** (read in the repo), **Reported** (from an existing repo report, not
re-checked), **Recommendation**, **Assumption**, **Open**.

## 1. Summary and principles

**Context.** The brief asks for a plan to create All About UX — Earth. Observed: most of it is
already built. This is therefore a plan to close gaps and preserve strong work, not to rebuild.

**Biggest gaps**
1. The home page does not present the site as UI + UX education, and adjacent disciplines are
   hardly present.
2. Many concepts have no practical task.
3. Sourcing is uneven across territories.
4. Known accessibility, phone-layout and consistency problems are still open.

**Principles** (from `PRODUCT.md` and the brief): doing over reading; honest evidence; one connected
atlas; the site proves what it teaches; clear for beginners and quick for practitioners; no
registration, score or fixed order needed to learn.

Earth = UX as the whole system. Air = UX Psychology, Water = UX Laws, Fire = UX Heuristics,
Life = WCAG Accessibility. The elements are a teaching metaphor, not a scientific taxonomy.

## 2. Repository findings

Inspected 2026-12-04, read-only. Working tree clean at `81c0a89`. Nothing was built, linted, run in a
browser or fetched from the network.

| Area | Observed |
| ---- | -------- |
| Stack | React 19, Vite 8, plain JSX and CSS, npm; two runtime dependencies (`package.json`) |
| Routing | Custom hash router (`src/router/routes.js`, `src/App.jsx`); four sub-areas lazy-loaded |
| Deploy | GitHub Pages on push to `main` (`.github/workflows/deploy.yml`). Success **not verified** |
| State | `localStorage` only; no backend, accounts or analytics |
| Content | `src/data/`, with some exercise text still inside components |
| Design | Tokens in `src/styles/tokens.css`; Sora + Figtree; dark theme plus a light theme (`theme/theme.js`, `theme-light.css`); `DESIGN.md`, `PRODUCT.md` |
| Home | Hero, knowledge map (16 concepts, connections, tensions, patterns), Earth balance, territory list |
| Map access | Concept chips duplicate the SVG nodes; territory names are links; SVG has title and description |
| Access support | Skip link, focus moved on route change, live announcer, reduced motion |
| Tests | None. No automated accessibility checks. `lint`, `build`, `format` scripts exist |
| Tooling | `.claude/agents/` (three report-only reviewers, plus Impeccable agents); ESLint ignores `.claude` and `.github` |

**Stale documentation**
- `CLAUDE.md` says the audience is not recorded; `PRODUCT.md` records four.
- `PROJECT_OVERVIEW.md` and `GLOBAL_DESIGN_SYSTEM.md` still name Fraunces and Manrope.
- `DEVELOPMENT_STATUS.md` still lists the committed Air work as pending.

**Conflict to resolve:** `reviews/design-refinement-phase-1-2.md` proposes refinement *including
Fire* and is marked awaiting approval. `CLAUDE.md` says preserve Fire exactly. The decision log
records that only the typefaces were kept; other changes were reverted. This plan assumes Fire is
frozen.

**Unknown:** live site versus source (not opened); whether interactions work today; light theme,
tablet, screen-reader and touch behaviour; lint and build status at this commit.

## 3. Audiences, outcomes, journeys

Audiences (Observed, `PRODUCT.md`, unranked): beginners; working designers; developers and product
managers; portfolio reviewers.

Outcomes: explain each territory plainly; recognise a concept in a real interface; try it and see the
effect; tell a principle from an absolute rule; see where the lenses overlap; leave with a next step.

| Journey | Time | Path | Gap |
| ------- | ---- | ---- | --- |
| First visit | 1 min | Hero → map → one concept → one task | Map concepts need a direct "try it" link (**to verify** in `MapPanel.jsx`) |
| Learn a territory | 20 min | Territory → exercises → sub-area | Relationship between base page and sub-area is one button |
| Look something up | 2 min | Sub-area library or reference | No search across territories |
| Collaborate as a developer | 5 min | Life or a UI topic → related lenses | No topic-based entry |
| Judge the portfolio | 3 min | Home on a phone → one interaction | Phone map unreadable (Reported) |

## 4. Experience and Earth/map model

**Keep** the 2×2 map around Earth (Air, Water, then Fire, Life), the globe that lights with progress,
and the conventional alternatives (header, chips, territory cards).

**Recommendation**
- Hero: add the positioning line "All About UX explores the science, principles, and standards behind
  better UI and UX—through four connected foundations: Air, Water, Fire, and Life." Keep "Four
  Elements. One Experience."
- State that the four are foundations, not the whole discipline.
- Move "choose a territory" above or beside the map.
- On phones, replace the shrunken SVG with the list view, not both.
- Add a **Topics lens** to the existing map: six topics that highlight related concepts. No new element.

## 5. Information architecture and routes

Keep the existing scheme. No new top-level route in the first release.

| Route | Intent | Content and actions | Return and related |
| ----- | ------ | ------------------- | ------------------ |
| `#home` | Orient, choose | Hero, territories, map and topics, Earth balance | Hub |
| `#air` `#water` `#fire` `#life` | Learn one lens | Hero, section nav, method note, exercises, closing | Header; add links to the other three (**to verify** what closings offer) |
| `#air/playground…` | Explore psychology | Library, experiments, games, notebook, ethics | Breadcrumb bar; links to UX Laws |
| `#water/laws…` | Explore laws | Exhibits, experiments, games, map, search | Breadcrumb bar |
| `#fire/lab…` | Practise heuristics | Lessons, games, map, notebook | Unchanged |
| `#life/wcag…` | Learn WCAG | Learn, practise, play, reference, glossary | Breadcrumb bar |
| `#balance` | Combine lenses | Scenario challenge | Header, home |

States to cover on each: lazy-load text (exists); chunk load failure (**no error boundary seen in
`App.jsx`**, recommend one); unknown path (falls back; UX Laws has its own page); storage unavailable
(reads and writes are guarded); 360px; reduced motion; empty notebook and search.

## 6. Territories: coverage and next interactions

| Element | Observed tasks | Gap |
| ------- | -------------- | --- |
| Air | 6 base exercises; Playground 24 concepts, 6 playable | 18 show "planned experiment" |
| Water | 6 base; UX Laws 54 exhibits, 12 experiments, 4 games | 42 exhibits without their own experiment (games may cover some; **audit**) |
| Fire | 7 base; Lab 10 lessons, each with an experiment | Complete. Case studies and 2 games are placeholders |
| Life | 7 base; WCAG 86 criteria, 6 games | Locked Practise experiments and Release 2 games; per-criterion coverage **to audit** |
| Earth | Balance challenge | Quiz only; no reflection or next step seen (**to verify**) |

Do not aim for 54 or 86 bespoke tasks. **Recommendation:** a few reusable patterns (compare two
designs; predict then reveal; spot and repair), reusing `Codex`, `ScenarioQuiz`, `Detective`,
`Audit` (`src/components/exercises/`). Each has an objective, instructions, feedback, explanation,
reset or reveal, and keyboard use. No timers as pressure, streaks or leaderboards.

Candidate directions, after the coverage audit:
- **Air:** density and hierarchy comparison; mental-model mismatch before and after. Limit: one
  person's try is not an experiment.
- **Water:** extend predict-then-reveal to priority laws. Limit: a demo does not prove a law.
- **Fire:** none. Preserve.
- **Life:** zoom and reflow, captions and text alternatives, error recovery. No disability
  simulation as entertainment; a contrast result is not conformance.

## 7. Cross-element connections and play rules

Observed: six element links (`data/elements.js`) and map connections and tensions
(`data/knowledgeMap.js`).

**Topics** (many-to-many; each link needs a one-line reason):

| Topic | UI / UX paired example | Main lenses |
| ----- | ---------------------- | ----------- |
| UX research and validation | A finding / the decision it changes | Air, Water as hypotheses; Fire, Life then validate with people |
| Information architecture | Navigation cues / findability | Air, Water, Fire, Life |
| Interaction design | Button and state / recovery | All four |
| Visual design | Type, colour / comprehension | Air, Water, Fire, Life |
| Content design | Label and error text / task completion | Air, Fire, Life |
| Service design | One screen / the whole journey | Context only; mark as adjacent |

Worked example for the first release: an accessible form, showing every lens that applies.

Play rules: progress stays optional and local; badges are not proof of competence; nothing core is
locked behind a game; never rely on colour alone.

## 8. Visual direction and responsive design

Keep the "Elemental Atlas" direction, existing palette, fonts, glyphs and landscapes. Original art
only; no franchise assets. No new assets needed for the first release.

Open problems (Reported, `reviews/design-refinement-phase-1-2.md`): unreadable phone map; territory
choice too low; sub-area bars wrap; two stacked footers; uneven layouts; very small text; four
sub-areas with different buttons and cards. Handle these item by item with approval.

Also: SVG map colours are hex literals in `KnowledgeMap.jsx`, so **check the light theme**; verify
200% zoom and images disabled. Motion stays purposeful with a reduced-motion alternative.

## 9. Accessibility

Target (Observed, `PRODUCT.md`): WCAG 2.2 AA, AAA where practical, 48px targets. This is a goal, not
a conformance claim.

Open (Reported, `.impeccable/audit/`, re-verify before fixing): UX Laws search dialog focus; Gestalt
shapes exposed as images; mobile menu focus on Escape; heading levels skip h2 to h4 (includes Fire,
needs approval); wordmark wraps at 360px; blanket reduced-motion override.

Validation per release: automated scan (a tool is **Open**; nothing installed); keyboard only;
200% and 400% zoom; 320, 360, 768 and 1440px; NVDA with Firefox or Chrome; reduced motion; both
themes. Record results in `reviews/`. Automated tools cannot establish conformance.

## 10. Content model, source policy, sources

Model per concept: plain explanation; interface example; experience outcome; practical task;
evidence strength and limits; source; related lenses.

Observed: all 54 UX Laws exhibits carry a `sources` field (accuracy not checked); the Air Playground
displays "Sources pending verification"; Fire and WCAG link some primary pages; base-page Air,
Water and Life content showed no source links in a narrow search.

Policy: primary sources first; record title, author, URL, date, claim supported and date checked;
never invent figures or citations; check WCAG wording and level against W3C; label demos as teaching
examples.

Starting list, **all to be verified** (no network use in this phase):

| Source | Supports |
| ------ | -------- |
| W3C, WCAG 2.2 and Understanding docs (w3.org/TR/WCAG22) | Criteria, levels, POUR |
| Nielsen, NN/g, 10 Usability Heuristics | Fire |
| Fitts (1954), J. Experimental Psychology | Target size and distance |
| Hick (1952); Hyman (1953) | Choice reaction time |
| Miller (1956); Cowan (2001) | Working-memory limits |
| Wertheimer (1923) | Gestalt grouping |
| Redelmeier and Kahneman (1996) | Peak–end effect |
| Laws of UX; Interaction Design Foundation | Secondary reading only |

## 11. Technical recommendation

Stay static, React and Vite, hash routes, no new runtime dependency. Add topic data to `src/data/`
and reuse `knowledgeMap.js`, the exercise engines and the `TerritoryPage` shell.

Likely files in a later phase: `pages/home/{Hero,HomePage}.jsx`,
`pages/home/knowledge-map/{KnowledgeMap,MapPanel}.jsx`, `data/knowledgeMap.js`, a new
`data/topics.js`, `styles/home/*.css`, `components/layout/SiteHeader.jsx`,
`pages/water/museum/views/SearchDialog.jsx`, `pages/water/exercises/GestaltExplorer.jsx`, `App.jsx`
(error boundary, optional lazy territory pages).

Later options: lazy-load territory pages and shrink glyph PNGs (Reported).

## 12. Roadmap, scope, risks, open questions

| Phase | Scope and reason | Depends on | Exit when |
| ----- | ---------------- | ---------- | --------- |
| 1 Inventory | Run the app, lint, build; test interactions; fix stale docs | Approval | Every feature marked works, broken or untested |
| 2 Content audit | Coverage and source table (`ux-theory-reviewer`) | 1 | `reviews/concept-task-coverage.md` covers every concept |
| 3 Architecture | Topic links, home order, phone map | 2 | Each topic link has a reason; owner approves |
| 4 Design | Low-fidelity home and topic lens, both themes | 3 | Owner approves at phone and desktop widths |
| 5 Access and source review | Re-verify audit findings; check first-release claims | 4 | Findings confirmed or closed; claims traced |
| 6 Implementation plan | Tasks, files, checks | 5 | Each task is one session, one area |
| 7 Build and validate (future) | See §13 | 6 | Acceptance met |

**Smallest complete first release:** positioning and territory choice on Home; readable phone map;
topics lens with the form example; P1 accessibility fixes; sources checked for the 16 map concepts.

**Later:** new tasks for gap concepts; cross-site search; shared sub-area components; performance.

**Risks:** content volume makes verification slow; accessibility problems on a site that teaches it;
accidental Fire changes through shared components or CSS; no tests, so regressions can pass unseen.

**Open questions for the owner**
1. Does Fire stay frozen, including its heading-level fix and the refinement proposal?
2. Is the first release above the right scope?
3. Topics as a map lens (recommended) or as their own pages?
4. Does a quiz question alone count as a practical task?
5. Is one audience primary? `PRODUCT.md` ranks none.
6. Should locked and "Coming soon" items be built, kept or removed?
7. Should sub-area progress count toward territory badges?

## 13. Acceptance criteria for the eventual build

| Criterion | Evidence |
| --------- | -------- |
| Home states UI + UX scope and "foundations, not the whole field" | Screenshot at 360 and 1440px |
| All four territories reachable without the SVG map, by keyboard | Keyboard test record |
| All six topics show linked concepts with reasons | Data review and walkthrough |
| Every first-release concept has theory, task with feedback, evidence note, keyboard access | Coverage table |
| Every first-release external claim has a checked source | Source table with dates |
| No horizontal scroll at 320px; usable at 200% zoom; both themes meet AA contrast | Review record with ratios |
| No open P0 or P1 accessibility findings | Manual and automated reports |
| Fire unchanged unless approved | Diff of Fire files and visual comparison |
| `npm run lint` and `npm run build` pass | Command output |
| No new network requests, accounts or analytics | Network check |

