// The visitor's progress in UX Laws, saved in this browser only.
// It has its own storage key, so it never touches Water's fragments or badge.
//
// The store lives outside React so any component can read it with useUxLaws() and any event
// handler can change it with uxLawsStore.<action>(). Achievements are checked after every change.
import { useSyncExternalStore } from "react";
import { ACHIEVEMENTS } from "./achievements";

// The key keeps the sub-area's old working name ("museum"): renaming it would wipe visitors'
// saved progress.
const STORAGE_KEY = "aaux.water.museum.v1";

const emptyVisit = () => ({
  v: 1,
  visited: [], // exhibit slugs opened
  experiments: [], // flagship slugs whose experiment was finished
  games: {}, // game id → { best, max, plays, last }
  achievements: [], // achievement ids earned
  bookmarks: [], // exhibit slugs saved
  secrets: [], // one-off events, e.g. "spot-perfect"
});

let visit = emptyVisit();
let loaded = false;
const listeners = new Set();
const achievementListeners = new Set();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (saved?.v === 1) visit = { ...emptyVisit(), ...saved };
  } catch {
    // Unreadable storage: start a fresh visit.
  }
}

function save() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(visit));
  } catch {
    // Storage full or blocked: progress just won't persist.
  }
}

/** Replace the visit, award any new achievements, save, and tell everyone. */
function commit(next) {
  const earned = ACHIEVEMENTS.filter(
    (item) => !next.achievements.includes(item.id) && item.test(next),
  );
  visit = earned.length
    ? { ...next, achievements: [...next.achievements, ...earned.map((item) => item.id)] }
    : next;
  save();
  listeners.forEach((listener) => listener());
  earned.forEach((item) => achievementListeners.forEach((listener) => listener(item)));
}

const addOnce = (list, value) => (list.includes(value) ? list : [...list, value]);

export const uxLawsStore = {
  visit(slug) {
    load();
    if (!visit.visited.includes(slug)) commit({ ...visit, visited: addOnce(visit.visited, slug) });
  },
  completeExperiment(slug) {
    load();
    if (!visit.experiments.includes(slug)) {
      commit({ ...visit, experiments: addOnce(visit.experiments, slug) });
    }
    window.dispatchEvent(new CustomEvent("ux-laws:experiment", { detail: slug }));
  },
  recordGame(id, score, max) {
    load();
    const before = visit.games[id];
    const result = {
      best: Math.max(before?.best ?? 0, score),
      max,
      plays: (before?.plays ?? 0) + 1,
      last: score,
    };
    commit({ ...visit, games: { ...visit.games, [id]: result } });
  },
  secret(id) {
    load();
    if (!visit.secrets.includes(id)) commit({ ...visit, secrets: addOnce(visit.secrets, id) });
  },
  toggleBookmark(slug) {
    load();
    const saved = visit.bookmarks.includes(slug);
    commit({
      ...visit,
      bookmarks: saved
        ? visit.bookmarks.filter((item) => item !== slug)
        : [...visit.bookmarks, slug],
    });
  },
  reset() {
    visit = emptyVisit();
    save();
    listeners.forEach((listener) => listener());
  },
};

function subscribe(listener) {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const serverVisit = emptyVisit();

/** The visitor's saved progress; re-renders when it changes. */
export function useUxLaws() {
  return useSyncExternalStore(
    subscribe,
    () => (load(), visit),
    () => serverVisit,
  );
}

/** Call `listener(achievement)` whenever one is earned. Returns an unsubscribe function. */
export function onAchievement(listener) {
  achievementListeners.add(listener);
  return () => achievementListeners.delete(listener);
}
