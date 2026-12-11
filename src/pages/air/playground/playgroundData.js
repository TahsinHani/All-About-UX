// UX Psychology Playground: lookups, paths and the small helpers every page shares.
import { CONCEPTS } from "../../../data/air/playground/content";
import { PLAYGROUND_ROOT } from "../../../app/router/routes";

export const BY_ID = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]));

export const PAGES = [
  "home",
  "library",
  "lab",
  "games",
  "mind-reader",
  "decision-trap",
  "notebook",
  "ethics",
];

/** The route for a Playground page or concept: pg() → "air/playground", pg("hick") → "air/playground/hick". */
export const pg = (page) =>
  page && page !== "home" ? `${PLAYGROUND_ROOT}/${page}` : PLAYGROUND_ROOT;

/** "air/playground/hick" → { screen: "exhibit", id: "hick" }. Unknown pages show home. */
export function readPlaygroundPath(route) {
  const page = route === PLAYGROUND_ROOT ? "home" : route.slice(PLAYGROUND_ROOT.length + 1);
  if (BY_ID[page]) return { screen: "exhibit", id: page };
  return { screen: PAGES.includes(page) ? page : "home", id: null };
}

export const playgroundTitle = ({ screen, id }) =>
  `${screen === "exhibit" ? `${BY_ID[id].n} · ` : ""}UX Psychology Playground · Air — UX Playground`;

/** The main-navigation item a screen belongs to. */
export const navSection = (screen) =>
  screen === "exhibit"
    ? "library"
    : screen === "mind-reader" || screen === "decision-trap"
      ? "games"
      : screen;

// ---- Progress lookups (the progress object is described in state/playgroundStore.js) ----
export const stateOf = (p, id) => {
  const x = p.prog[id] || {};
  return x.rem ? "Remembered" : x.learned ? "Learned" : x.seen ? "Seen" : "New";
};
export const dueIds = (p) =>
  CONCEPTS.filter((c) => {
    const x = p.prog[c.id];
    return x && x.learned && !x.rem && x.due <= p.day;
  }).map((c) => c.id);

/** The three answer positions, rotated by i so the right answer isn't always first. */
export const rot = (i) => [0, 1, 2].map((k) => (k + i) % 3);

export function median(list) {
  if (!list.length) return null;
  const s = [...list].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Randomness, time and media queries. Call these only from handlers, timers, effects and
// state initialisers, never while rendering.
export function shuffle(list) {
  const a = [...list];
  for (let j = a.length - 1; j > 0; j--) {
    const r = Math.floor(Math.random() * (j + 1));
    [a[j], a[r]] = [a[r], a[j]];
  }
  return a;
}
export const randomInt = (n) => Math.floor(Math.random() * n);
export const randomBetween = (min, max) => min + Math.random() * (max - min);
export const now = () => performance.now();
export const dayOfMonth = () => new Date().getDate();
export function reducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/** "Surprise me": a random concept not seen yet, or any concept once all are seen. */
export function surpriseId(p) {
  const unseen = CONCEPTS.filter((c) => !(p.prog[c.id] && p.prog[c.id].seen));
  const pool = unseen.length ? unseen : CONCEPTS;
  return pool[randomInt(pool.length)].id;
}

/** The library filter (category index, -1 = all) and search, kept while the site is open. */
export const LIBRARY_KEY = "library";
