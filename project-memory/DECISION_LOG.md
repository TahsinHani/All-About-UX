# Decision Log: All About UX

These are decisions that can be seen in the implementation, recorded at the 2026-12-03 audit.
Where the code or README gives a reason, it is quoted or paraphrased. Where it gives none, the
reason is marked **(reason not recorded)**. Dates are unknown for decisions made before the audit.

New decisions go at the bottom, with the date, the decision, the reason and where it shows.

| #  | Decision | Reason given | Where it shows |
| -- | -------- | ------------ | -------------- |
| D1 | Hash routing with a hand-written router, no router library | Refreshing or sharing a link never hits a missing server route on GitHub Pages, so no 404 fallback is needed (README) | `src/router/` |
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
| D16 | Keep the legacy `#spirit` hash as an alias for `life` | (reason not recorded). The alias is already in the original build, which suggests Life was once named "Spirit" **(unconfirmed)** | `router/routes.js` |
| D17 | Keep `_original-build/` as a backup: git-ignored, ESLint-ignored, not deployed | "Backup of the old minified build; not part of the site" (`.gitignore`) | `_original-build/` |
| D18 | `dist/` is built in CI, not committed. CI runs lint before build | README, workflow | `.gitignore`, `deploy.yml` |
| D19 | Fonts: Fraunces for display, Manrope for body, from Google Fonts | (reason not recorded) | `index.html`, `tokens.css` |
| D20 | Project documentation is organised as `CLAUDE.md`, `project-memory/` and `territories/territory-01…04/`. Each territory has a `TERRITORY_BRIEF.md`. Territory 01 also has `IMPLEMENTATION_STATUS.md`, and territories 02 to 04 have `artifacts/` | Structure supplied by the owner, 2026-12-03 | Repository root |
| D21 | **Fire (with the Heuristics Lab) is the completed territory**, and it is the reference. Preserve it exactly | Owner, 2026-12-03 | `territories/territory-01/` |
| D22 | Folder numbers: 01 Fire (complete), then the territories awaiting artifacts in site order: 02 Air, 03 Water, 04 Life. This replaces the first mapping (01 Air … 04 Life), which was a guess | Territory 01 is the one with `IMPLEMENTATION_STATUS.md` in the owner's structure. The mapping of 02 to 04 was chosen by the auditor **(owner may rename)** | `territories/` |
| D23 | Air, Water and Life keep their existing pages **as they are**. New functionality will be **added** from design artifacts the owner will provide | Owner, 2026-12-03 ("It will be as it is, but functionalities will be added") | Territory briefs 02–04 |
| D24 | Do not implement any territory, or invent its requirements, until its artifacts are provided. The placeholder briefs contain only verified facts about what already exists | Owner, 2026-12-03 | Territory briefs 02–04 |
| D25 | Working rules: preserve existing work. No redesign, refactor, deleting or moving app files, or overwriting working components. Document only verified information. Keep CLAUDE.md concise and put details in separate files | Owner, 2026-12-03 | `CLAUDE.md` |
| D26 | Token-efficiency and session rules: one territory per session; analyse each artifact once and save its requirements in that territory's `TERRITORY_BRIEF.md`; never simplify the original interactions; an end-of-task checklist; compaction priorities | Owner, 2026-12-03 | `CLAUDE.md` |
| D27 | Quiz-style exercises (`ScenarioQuiz`, including the Balance Challenge) award their fragment for **finishing**, not for scoring. Answers get feedback, but they don't block the fragment | (reason not recorded; it matches the "Finish all…" hints) | `ScenarioQuiz.jsx:55` |
| D28 | In Detective exercises, revealing the answers **forfeits** the fragment. It is earned only by finding every issue yourself | Hints say "Identify all … yourself" | `Detective.jsx:57` |
| D29 | Progress is only ever added, never taken back (fragments, Lab levels and achievements stay once earned), except by an explicit reset with a confirmation step | (reason not recorded) | `ProgressProvider.jsx`, `LabProvider.jsx`, `SiteFooter.jsx` |
| D30 | Water's new functionality is a sub-area, **UX Laws**, under `#water/laws…`, following the Heuristics Lab pattern: lazy-loaded, its own storage (`aaux.water.museum.v1`), and the Water page changed only by an entry button | Owner, 2026-12-03 (chose "Water sub-area, separate progress") | `pages/water/museum/`, `WaterPage.jsx` |
| D31 | It is themed with Water (the request's "fire theme" was a slip), using the site fonts and shapes. The artifact's colour roles map to Water tokens via `--lm-*` | Owner, 2026-12-03 | `styles/water-laws.css` |
| D32 | The visible name is "UX Laws", never "Museum". Internal code names may still say `museum` | Owner, 2026-12-03 | Whole sub-area |
| D33 | Styling keeps the artifact's Tailwind-style utility class names through a scoped stylesheet generated from the artifact's compiled CSS (only the classes in use, under `.lm`). Component classes are prefixed `lm-`. No Tailwind dependency | Preserves the original layouts exactly without adding a build tool; can be converted to semantic classes later | `styles/water-laws.css` |
| D34 | Dropped from the artifact: its light/dark theme toggle, the night-owl achievement tied to that toggle, and its own header and mobile bottom nav, which were replaced by the `lm-bar` sub-navigation | The site has one theme and its own header | `pages/water/museum/` |
