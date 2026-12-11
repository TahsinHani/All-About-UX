# Decision Log: UX Playground

These are decisions that can be seen in the implementation, recorded at the 2026-12-03 audit.
Where the code or README gives a reason, it is quoted or paraphrased. Where it gives none, the
reason is marked **(reason not recorded)**. Dates are unknown for decisions made before the audit.

New decisions go at the bottom, with the date, the decision, the reason and where it shows.

| #  | Decision | Reason given | Where it shows |
| -- | -------- | ------------ | -------------- |
| D1 | Hash routing with a hand-written router, no router library | Refreshing or sharing a link never hits a missing server route on GitHub Pages, so no 404 fallback is needed (README) | `src/app/router/` |
| D2 | Vite `base: "./"` (relative asset paths) | The site works from any folder or sub-path, including `https://<user>.github.io/<repo>/` (`vite.config.js` comment) | `vite.config.js` |
| D3 | Fully static: no backend, accounts or database. Progress lives only in `localStorage` | "Kept only in this browser. No account, nothing sent anywhere." (footer, README) | `ProgressProvider.jsx`, `SiteFooter.jsx` |
| D4 | All written content lives in `src/data/`, separate from components. Page section order and text come from `data/<element>/page.js` | "Change wording there, not in the components" (README) | `src/data/` |
| D5 | One shared territory shell for Air, Water, Fire, Life and Balance | Each section is written once (reason not stated beyond reuse) | `components/territory/TerritoryPage.jsx` |
| D6 | Reusable exercise engines: `Codex`, `ScenarioQuiz`, `Detective`, `Audit` | README: "Reuse `Codex` or `ScenarioQuiz` where they fit" | `components/exercises/` |
| D7 | Theme through one attribute, `data-element`, which sets `--accent`. `.territory[data-element]` re-tints every surface | Keeps one stylesheet and varies only tokens (README conventions) | `tokens.css`, `territory.css` |
| D8 | A progress model of fragments (one per exercise) and badges (all of a territory's fragments). Earth's fragment is not counted in the four-territory total | Game structure: "As you recover knowledge in each territory, its quarter of the Earth comes alight" (home copy) | `data/progress.js`, `EarthBalance.jsx` |
| D9 | The Heuristics Lab is a sub-area of Fire under `#fire/lab…`. It is lazy-loaded, uses the `hl-` CSS prefix, and has separate storage (`aaux.fire.lab.v1`) and its own reset | "It never changes Fire's fragments or badge"; "Every class is prefixed `hl-` so nothing here can reach the Fire page itself" (code comments) | `pages/fire/lab/`, `fire-lab.css` |
| D10 | Adding the Lab changed the Fire page in one place only: an "Enter the Heuristics Lab" button | "The only addition to the Fire page" (code comment) | `FirePage.jsx` |
| D11 | Lab specimens (fictional app screens) are light-themed inside the dark site | "The fictional app screens ('specimens') stay light, like real apps" (`fire-lab.css`) | `fire-lab.css` §stage |
| D12 | Accessibility is practised, not only taught: skip link, focus moved on route change, live regions, 48px targets, a double focus ring, reduced-motion support | "An educational atlas built to practise what it teaches" (footer) | Site-wide |
| D13 | Contrast ratios are shown truncated, not rounded | "A displayed '4.50' never hides a failing 4.497" (`utils/contrast.js`) | `utils/contrast.js` |
| D14 | Answer options use a seeded, stable shuffle | "So the answer's position isn't a pattern" (`BalanceChallenge.jsx`) | `utils/seededShuffle.js` |
| D15 | Method sections state the evidence and limits of each discipline (for example, heuristics are "rules of thumb, not empirical laws"; replication caveats in Air) | Honesty about evidence strength (page copy) | `data/*/page.js` |
| D16 | Keep the legacy `#spirit` hash as an alias for `life` | (reason not recorded). The alias is already in the original build, which suggests Life was once named "Spirit" **(unconfirmed)** | `app/router/routes.js` |
| D17 | Keep `_original-build/` as a backup: git-ignored, ESLint-ignored, not deployed | "Backup of the old minified build; not part of the site" (`.gitignore`) | `_original-build/` |
| D18 | `dist/` is built in CI, not committed. CI runs lint before build | README, workflow | `.gitignore`, `deploy.yml` |
| D19 | Fonts: Fraunces for display, Manrope for body, from Google Fonts | (reason not recorded) | `index.html`, `tokens.css` |
| D20 | Project documentation is organised as `CLAUDE.md`, `docs/project-memory/` and `docs/territories/territory-01…04/`. Each territory has a `TERRITORY_BRIEF.md`. Territory 01 also has `IMPLEMENTATION_STATUS.md`, and territories 02 to 04 have `artifacts/` | Structure supplied by the owner, 2026-12-03 | Repository root |
| D21 | **Fire (with the Heuristics Lab) is the completed territory**, and it is the reference. Preserve it exactly | Owner, 2026-12-03 | `docs/territories/territory-01/` |
| D22 | Folder numbers: 01 Fire (complete), then the territories awaiting artifacts in site order: 02 Air, 03 Water, 04 Life. This replaces the first mapping (01 Air … 04 Life), which was a guess | Territory 01 is the one with `IMPLEMENTATION_STATUS.md` in the owner's structure. The mapping of 02 to 04 was chosen by the auditor **(owner may rename)** | `docs/territories/` |
| D23 | Air, Water and Life keep their existing pages **as they are**. New functionality will be **added** from design artifacts the owner will provide | Owner, 2026-12-03 ("It will be as it is, but functionalities will be added") | Territory briefs 02–04 |
| D24 | Do not implement any territory, or invent its requirements, until its artifacts are provided. The placeholder briefs contain only verified facts about what already exists | Owner, 2026-12-03 | Territory briefs 02–04 |
| D25 | Working rules: preserve existing work. No redesign, refactor, deleting or moving app files, or overwriting working components. Document only verified information. Keep CLAUDE.md concise and put details in separate files | Owner, 2026-12-03 | `CLAUDE.md` |
| D26 | Token-efficiency and session rules: one territory per session; analyse each artifact once and save its requirements in that territory's `TERRITORY_BRIEF.md`; never simplify the original interactions; an end-of-task checklist; compaction priorities | Owner, 2026-12-03 | `CLAUDE.md` |
| D27 | Quiz-style exercises (`ScenarioQuiz`, including the Balance Challenge) award their fragment for **finishing**, not for scoring. Answers get feedback, but they don't block the fragment | (reason not recorded; it matches the "Finish all…" hints) | `ScenarioQuiz.jsx:55` |
| D28 | In Detective exercises, revealing the answers **forfeits** the fragment. It is earned only by finding every issue yourself | Hints say "Identify all … yourself" | `Detective.jsx:57` |
| D29 | Progress is only ever added, never taken back (fragments, Lab levels and achievements stay once earned), except by an explicit reset with a confirmation step | (reason not recorded) | `ProgressProvider.jsx`, `LabProvider.jsx`, `SiteFooter.jsx` |
| D30 | Water's new functionality is a sub-area, **UX Laws**, under `#water/laws…`, following the Heuristics Lab pattern: lazy-loaded, its own storage (`aaux.water.museum.v1`), and the Water page changed only by an entry button | Owner, 2026-12-03 (chose "Water sub-area, separate progress") | `pages/water/ux-laws/`, `WaterPage.jsx` |
| D31 | It is themed with Water (the request's "fire theme" was a slip), using the site fonts and shapes. The artifact's colour roles map to Water tokens via `--lm-*` | Owner, 2026-12-03 | `styles/sub-areas/water-laws.css` |
| D32 | The visible name is "UX Laws", never "Museum". Internal code names may still say `museum` | Owner, 2026-12-03 | Whole sub-area |
| D33 | Styling keeps the artifact's Tailwind-style utility class names through a scoped stylesheet generated from the artifact's compiled CSS (only the classes in use, under `.lm`). Component classes are prefixed `lm-`. No Tailwind dependency | Preserves the original layouts exactly without adding a build tool; can be converted to semantic classes later | `styles/sub-areas/water-laws.css` |
| D34 | Dropped from the artifact: its light/dark theme toggle, the night-owl achievement tied to that toggle, and its own header and mobile bottom nav, which were replaced by the `lm-bar` sub-navigation | The site has one theme and its own header | `pages/water/ux-laws/` |
| D35 | Life's new functionality is a sub-area, the **WCAG Playground**, under `#life/wcag…`, following the Lab and UX Laws pattern: lazy-loaded, its own storage (`aaux.life.wcag.v1`, `aaux.life.wcag.display.v1`), and the Life page changed only by an entry button. "Fire theme" in the request was read as "Fire's pattern, in Life colours", as the owner confirmed for Water | Owner's request, 2026-12-03, by analogy with D30–D31 | `pages/life/wcag/`, `LifePage.jsx` |
| D36 | The visible name is the artifact's own, "WCAG Playground". The "ALL About UX" branding inside the artifact is dropped, because the site already carries it | Owner prefers content-based names (D32) | Whole sub-area |
| D37 | The artifact's vanilla JS is ported to React with semantic `wp-` classes scoped under `.wp`, with no utility CSS. The Display text size scales only the Playground, through `--u` | The artifact used hand-written CSS, so no utility layer was needed | `styles/sub-areas/life-wcag.css` |
| D38 | Dropped from the artifact: the "Review prototype" banner, its own header, skip link and brand (replaced by the `wp-bar` sub-navigation), and the Display "Colours" light/dark option. The site's fonts replace Atkinson Hyperlegible; this is an open question for the owner | The site has one dark theme, its own header and its own fonts (as in D34) | `pages/life/wcag/` |
| D39 | Air's new functionality is a sub-area, the **UX Psychology Playground**, under `#air/playground…`, following the Lab, UX Laws and WCAG Playground pattern: lazy-loaded, its own storage (`aaux.air.playground.v1`), and the Air page changed only by an entry button. "Fire theme" in the request was read as "Fire's pattern, in Air colours", as for Water and Life | Owner's request, 2026-12-03, by analogy with D30–D31 and D35 | `pages/air/playground/`, `AirPage.jsx` |
| D40 | The visible name is the artifact's own, "UX Psychology Playground". Dropped "part of ALL About UX" and "prototype" from the footer and home eyebrow, and the artifact's own header and brand (replaced by the `ap-bar` sub-navigation). Its "Museum of Huh" references link to the matching UX Laws page instead, and exhibits with a related law get an "Open … in UX Laws" card | Owner prefers content-based names and never "Museum" (D32, D36) | Whole sub-area |
| D41 | Semantic `ap-` classes scoped under `.ap`. The artifact's yellow highlighter is Air's accent, and the site's fonts replace Bricolage Grotesque and Inter (an open question). The "highlighted" modifier is `lit`, because `.hl` is the Heuristics Lab's root class and would pick up its styles | Keep the Air theme and leave Fire untouched | `styles/sub-areas/air-playground.css` |
| D42 | Kept from the artifact as they are, pending the owner: the "Prototype: skip to tomorrow" day counter, other prototype wording, the planned and locked items, and "of 7 forces" in the Decision Trap (its scenarios hold 6). Hick's Law option buttons use `aria-disabled` instead of `disabled`, so focus survives between rounds | Never invent or simplify; ask instead (CLAUDE.md) | `docs/territories/territory-02/TERRITORY_SPEC.md` §6 |
| D43 | The site's purpose is recorded in `CLAUDE.md`: UI/UX explained through the elements, with a practical task for every concept (theory, task with feedback, evidence note, keyboard access). Gaps are reported, not filled unasked | Owner, 2026-12-03 | `CLAUDE.md` |
| D44 | Three Claude subagents review theory, design system, and visuals and accessibility. Their tools are limited to reading, and they may read across territories | Owner, 2026-12-03 (chose "AI specialists") | `.claude/agents/` |
| D45 | Design-system and visual work is report first: nothing visual changes until the owner approves each item. Task coverage is audited before choosing which concepts get new tasks | Owner, 2026-12-03 | `reviews/` (when created) |
| D46 | Removed the `docs/territories/territory-02…04/artifacts/` folders (each held only a README linking the artifact). The artifact links now sit in each territory's brief and spec. Supersedes the `artifacts/` part of D20 | Owner, 2026-12-03: remove unused artifacts; all artifacts are implemented | `docs/territories/`, `CLAUDE.md` |

## 2026-12-04: Typefaces

- Sora (headings) and Figtree (body) replace Fraunces and Manrope, chosen by the owner from rendered
  options. The other refinement changes tried the same day were reverted at the owner's request.

## 2026-12-11: Renamed to UX Playground

- The site is now "UX Playground" and the GitHub repo is `uxplayground`, chosen by the owner. Storage
  keys keep the `aaux.` prefix so visitors keep their progress. The logo images (and their alt text)
  still read "All About UX" until the owner supplies new artwork.
