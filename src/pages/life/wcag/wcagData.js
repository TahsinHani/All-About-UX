// WCAG Playground: the criteria as objects, plus the small helpers every page shares.
import { CRITERIA_ROWS, GUIDELINE_ROWS } from "../../../data/life/wcag/criteria";
import { ESSENTIALS, PAGE_TITLES } from "../../../data/life/wcag/content";
import { WCAG_ROOT } from "../../../app/router/routes";

/** All 86 criteria: id, t(itle), l(evel), v(ersion), s(ummary), u (Understanding slug), p(rinciple), g(uideline). */
export const CRITERIA = CRITERIA_ROWS.map(([id, t, l, v, s, u]) => ({
  id,
  t,
  l,
  v,
  s,
  u,
  p: id[0],
  g: id.split(".").slice(0, 2).join("."),
}));
export const BY_ID = Object.fromEntries(CRITERIA.map((c) => [c.id, c]));
export const GUIDELINES = GUIDELINE_ROWS.map(([id, t]) => ({ id, t, p: id[0] }));

/** The link to the W3C "Understanding" page for a criterion. */
export const understandingUrl = (c) => `https://www.w3.org/WAI/WCAG22/Understanding/${c.u}.html`;

/** The criteria in a deck: "ess" (12 essentials) or "all" (86). */
export const deckPool = (deck) =>
  deck === "ess" ? CRITERIA.filter((c) => ESSENTIALS.includes(c.id)) : CRITERIA;

// Randomness and time. Call these only from event handlers and state initialisers.
export const nowMs = () => Date.now();
export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const randomSign = () => Math.random() - 0.5;

// ---- Mastery (the learning state is { tracking, m: { id: { b, d } }, seen }) ----
const DAY = 864e5;
/** Review intervals by box: a known card comes back after 1 day, 3 days, a week, 16 days. */
export const INTERVALS = [0, 0, DAY, 3 * DAY, 7 * DAY, 16 * DAY];
export const mget = (state, id) => state.m[id] || { b: 0, d: 0 };
export const mstate = (state, id) => {
  const b = mget(state, id).b;
  return b === 0 ? "new" : b >= 3 ? "remembered" : "learning";
};

/** Pick n criteria, favouring the ones the visitor knows least. */
export const weighted = (state, pool, n) =>
  shuffle(pool)
    .sort((a, b) => mget(state, a.id).b - mget(state, b.id).b)
    .slice(0, n * 2)
    .sort(randomSign)
    .slice(0, n);

// ---- Paths ----
/** The route for a WCAG Playground page: wcag() → "life/wcag", wcag("play") → "life/wcag/play". */
export const wcag = (page) => (page && page !== "home" ? `${WCAG_ROOT}/${page}` : WCAG_ROOT);

/** "life/wcag/flashcards" → "flashcards". "data" shows the reference page; unknown pages show home. */
export function readWcagPage(route) {
  const page = route === WCAG_ROOT ? "home" : route.slice(WCAG_ROOT.length + 1);
  if (page === "data") return { view: "reference", data: true };
  return { view: PAGE_TITLES[page] ? page : "home", data: false };
}

export const wcagTitle = (view) =>
  `${view === "home" ? "" : `${PAGE_TITLES[view]} · `}WCAG Playground · Life — UX Playground`;

// ---- Beginner path and "your next step" ----
/** Is a Start-here step done? Pages count once seen; the last step once any essential is graded. */
export function stepDone(step, state) {
  if (step.id === "what") return !!state.seen.start;
  if (step.id === "cards") return ESSENTIALS.some((id) => mget(state, id).b > 0);
  return !!state.seen[step.id];
}

/** The next step: the beginner path first, then due flashcards, then Match-Up. */
export function nextStep(state, steps, now) {
  const due = CRITERIA.filter((c) => mget(state, c.id).b > 0 && mget(state, c.id).d <= now).length;
  const step = steps.find((x) => !stepDone(x, state));
  if (step) return { k: "Your next step", t: step.title, to: step.to, b: "Continue", m: step.meta };
  if (due)
    return {
      k: "Ready to review",
      t: `${due} flashcard${due > 1 ? "s are" : " is"} due`,
      to: "flashcards",
      b: "Review now",
      m: "Reviewing at the right time is what makes it stick.",
    };
  return {
    k: "Keep going",
    t: "Test yourself on real interfaces",
    to: "match-up",
    b: "Play WCAG Match-Up",
    m: "Or learn more criteria with the full deck.",
  };
}
