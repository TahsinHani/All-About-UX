const ROUTES = ["home", "air", "water", "fire", "life", "balance"];

// The Heuristics Lab lives under Fire: "fire/lab", "fire/lab/<page>" and "fire/lab/01" … "fire/lab/10".
export const LAB_ROOT = "fire/lab";
export const LAB_PAGES = [
  "heuristics",
  "experiments",
  "play",
  "spot",
  "showdown",
  "drill",
  "map",
  "notebook",
  "references",
  "about",
];
const LESSON_IDS = /^(0[1-9]|10)$/;

function isLabRoute(hash) {
  if (hash === LAB_ROOT) return true;
  if (!hash.startsWith(`${LAB_ROOT}/`)) return false;
  const page = hash.slice(LAB_ROOT.length + 1);
  return LAB_PAGES.includes(page) || LESSON_IDS.test(page);
}

// UX Laws lives under Water: "water/laws" and any path below it, such as
// "water/laws/hicks-law", "water/laws/play/match-the-law" or "water/laws/map/fitts-law".
// UX Laws itself shows a "room not found" page for paths it doesn't know.
export const MUSEUM_ROOT = "water/laws";
const MUSEUM_PATH = /^[a-z0-9-]+(\/[a-z0-9-]+)?$/;

function isMuseumRoute(hash) {
  if (hash === MUSEUM_ROOT) return true;
  return hash.startsWith(`${MUSEUM_ROOT}/`) && MUSEUM_PATH.test(hash.slice(MUSEUM_ROOT.length + 1));
}

// The WCAG Playground lives under Life: "life/wcag" and "life/wcag/<page>", such as
// "life/wcag/flashcards". The Playground shows its home page for pages it doesn't know.
export const WCAG_ROOT = "life/wcag";

function isWcagRoute(hash) {
  if (hash === WCAG_ROOT) return true;
  return hash.startsWith(`${WCAG_ROOT}/`) && /^[a-z-]+$/.test(hash.slice(WCAG_ROOT.length + 1));
}

// The UX Psychology Playground lives under Air: "air/playground" and "air/playground/<page>", such
// as "air/playground/library" or a concept, "air/playground/hick". Unknown pages show its home.
export const PLAYGROUND_ROOT = "air/playground";

function isPlaygroundRoute(hash) {
  if (hash === PLAYGROUND_ROOT) return true;
  return (
    hash.startsWith(`${PLAYGROUND_ROOT}/`) &&
    /^[a-z-]+$/.test(hash.slice(PLAYGROUND_ROOT.length + 1))
  );
}

export function readRouteFromHash() {
  const hash = location.hash.replace(/^#/, "");
  if (hash === "spirit") return "life";
  if (isLabRoute(hash) || isMuseumRoute(hash) || isWcagRoute(hash) || isPlaygroundRoute(hash))
    return hash;
  return ROUTES.includes(hash) ? hash : "home";
}

export function routeHref(route) {
  return route === "home" ? "#home" : `#${route}`;
}

/** The element a route belongs to: "fire/lab/03" → "fire", "water/laws/map" → "water",
 * "life/wcag/play" → "life". */
export const routeElement = (route) => route.split("/")[0];
