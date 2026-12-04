// Small helpers shared by the Heuristics Lab pages.
import { H } from "../../../data/fire/lab/content";
import { LAB_ROOT } from "../../../app/router/routes";

/** Route for a Lab page: lab() → "fire/lab", lab("map") → "fire/lab/map", lab("03") → lesson 03. */
export const lab = (page) => (page ? `${LAB_ROOT}/${page}` : LAB_ROOT);

/** Heuristic by id ("01" … "10"). */
export const heuristic = (id) => H.find((item) => item.id === id);

/** Ids of the heuristics that have a published lesson, in order. */
export const LESSONS = H.filter((item) => item.pub).map((item) => item.id);

/** Days since 1 January 1970 in the visitor's own calendar, used for daily mysteries and reviews. */
export const dayNum = (date = new Date()) =>
  Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);

export function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** 1234 → "1.2 s". */
export const secs = (ms) => `${(ms / 1000).toFixed(1)} s`;

/** "1 tap", "2 taps". */
export const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

export const LEVELS = ["Unseen", "Seen", "Practised", "Strong"];

/** How well a heuristic is known: 0 unseen, 1 seen, 2 practised (quick check), 3 strong (drill on two days). */
export function level(state, id) {
  const recall = state.recall[id];
  if (recall?.days?.length >= 2) return 3;
  if (state.practised[id]) return 2;
  if (state.seen[id]) return 1;
  return 0;
}

/** Heuristics seen at least once whose review is due today or earlier. */
export const dueList = (state, today) =>
  LESSONS.filter((id) => state.seen[id] && (!state.recall[id] || state.recall[id].due <= today));
