# UX Playground

An explorable atlas of UX psychology (Air), UX laws (Water), usability heuristics (Fire) and
accessibility (Life), brought together in the Earth Balance Challenge. Built with React and Vite.

It is a fully static site: no backend, no database, no accounts. Visitor progress is saved
only in their own browser (`localStorage`). It is hosted on GitHub Pages.

## Getting started

```sh
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
npm run format    # Prettier: format the source
npm run format:check  # Prettier: report unformatted files, change nothing
```

## Deploying to GitHub Pages

Deployment is automatic: every push to `main` runs
[.github/workflows/deploy.yml](.github/workflows/deploy.yml), which installs, lints, builds and
publishes `dist/` to GitHub Pages.

One-time setup:

1. Push this project to a GitHub repository (default branch `main`).
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push again, or run the workflow from the **Actions** tab. The site appears at
   `https://<your-username>.github.io/<repo-name>/`.

The setup suits GitHub Pages:

- Asset paths are relative (`base: "./"` in `vite.config.js`), so the site works under the
  `/<repo-name>/` sub-path without extra configuration.
- Pages are switched with the URL hash (`#fire`, `#air`, …), so refreshing or sharing a link
  never hits a missing server route. No 404 fallback is needed.
- `dist/` is built on GitHub, so it is not committed (see `.gitignore`).

## Project structure

```
index.html                  Page shell: meta tags, fonts, #root, saved-theme script
docs/                       Project documentation (see CLAUDE.md)
  project-memory/           Overview, status, design system, decision log
  territories/              One folder per territory: brief, spec, implementation status
src/
  main.jsx                  Entry point: mounts <App /> and loads the styles
  app/                      App-wide plumbing, used by every page
    App.jsx                 Providers, page shell (header, main, footer) and page switching
    router/                 Hash-based routing (#home, #air, #water, #fire, #life, #balance)
      routes.js             Route list, hash parsing, link hrefs
      RouterContext.js, RouterProvider.jsx, useRouter.js
    progress/               Fragments and badges the visitor earns, saved in localStorage
      ProgressContext.js, ProgressProvider.jsx, useProgress.js
    theme/theme.js          Light/dark theme: the saved choice and useTheme()
  components/               Reusable UI
    layout/                 SiteHeader, ThemeToggle, SiteFooter, Announcer (toast + screen-reader live region)
    territory/              Shared territory page layout: TerritoryPage, TerritorySection, TerritoryArt
    exercises/              Shared exercises: Codex (tabbed reference), ScenarioQuiz
    Link.jsx, ScrollLink.jsx
    ElementGlyph.jsx        Element icons (Air, Water, Fire, Life, Earth)
    EarthGlobe.jsx          The four-quadrant Earth illustration
    Landscape.jsx           Animated landscape for each element
  pages/
    home/                   Home page sections (hero, map, Earth balance, territories)
      knowledge-map/        The interactive concept map
    air/                    Air page; its own exercises in air/exercises/
      playground/           UX Psychology Playground (#air/playground): exhibits, experiments, games, notebook
    water/                  Water page and exercises
      ux-laws/              UX Laws (#water/laws): exhibits, experiments, games, map, search
    fire/                   Fire page and exercises
      lab/                  Heuristics Lab (#fire/lab): lessons, experiments, games, map, notebook
    life/                   Life page and exercises
      wcag/                 WCAG Playground (#life/wcag): learn, practise, games, reference
    balance/                Earth Balance Challenge
  data/                     All written content, kept separate from the components
    elements.js, heuristics.js, knowledgeMap.js
    progress.js             Every fragment (one per exercise) and badge
    air/, water/, fire/, life/, balance/
                            Each has page.js (page text and section order) plus exercise content
    fire/lab/content.js     Heuristics Lab text: lessons, mysteries, games, achievements
    water/ux-laws/          UX Laws data: exhibits, categories, connections, games
    life/wcag/              WCAG Playground data: 86 criteria, page text, Detective and Match-Up
    air/playground/         UX Psychology Playground data: 24 concepts, experiments, games, ethics
  hooks/                    usePrefersReducedMotion
  utils/                    seededShuffle, contrast (WCAG contrast maths)
  assets/elements/          Element glyph images
  styles/
    index.css               Imports every partial in cascade order; keep the order when adding files
    tokens.css              Colours, type scale, spacing, motion, per-element accents
    base.css, components.css
    territory.css           Territory page layout and each territory's palette
    layout/, home/          Styles for each area
    exercises/              One file per exercise type, plus air/water/life/balance.css
    sub-areas/              fire-lab, water-laws, life-wcag, air-playground: one file per sub-area
    theme-light.css         The light theme: token overrides, applied only in light mode
```

## Adding an exercise

1. Add its fragment to `src/data/progress.js`.
2. Add a section (id, title, fragment) to the territory's `data/<element>/page.js`.
3. Build the component in `pages/<element>/exercises/` and call `complete("<fragment id>")`
   when it is finished. Reuse `Codex` or `ScenarioQuiz` where they fit.
4. Map the section id to the component in the territory's page file.

## Conventions

- Content (text, quiz questions, scenarios) lives in `src/data/`. Change wording there,
  not in the components.
- Each element's accent colour comes from `data-element="air|water|fire|life|earth"`, which sets
  `--accent` (see `styles/tokens.css`).
- Progress is kept only in the browser (`localStorage` keys starting with `aaux.`).
  The Heuristics Lab keeps its own (`aaux.fire.lab.v1`), separate from the Fire fragments.
  Nothing is sent anywhere.
- Animations respect `prefers-reduced-motion`.
