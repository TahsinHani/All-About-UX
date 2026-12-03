// UX Psychology Playground progress, kept outside React so any page can read it and any handler
// can change it. Saved in `aaux.air.playground.v1`; it never touches Air's fragments
// (`aaux.progress.v1`).
//
// Progress: { prog: { id: { seen, learned, box, due, rem } }, ip, done: { demoKey: true },
//   bm: { id: true }, day, badges: { id: true }, mrBest, dtDone, ans: { id: answerIndex } }
//
// Every change goes through commit(): it awards new badges, saves, and shows a toast (a new
// badge wins over the action's own message), as in the artifact.
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { BADGES, CONCEPTS } from "../../../../data/air/playground/content";
import { BY_ID, dueIds } from "../playgroundData";

const KEY = "aaux.air.playground.v1";
const INTERVALS = [1, 3, 7];
const empty = () => ({
  prog: {},
  ip: 0,
  done: {},
  bm: {},
  day: 0,
  badges: {},
  mrBest: 0,
  dtDone: false,
  ans: {},
});

let progress = null;
const listeners = new Set();
const get = () => {
  if (!progress) {
    progress = empty();
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) progress = { ...empty(), ...JSON.parse(raw) };
    } catch {
      // Unreadable storage: start fresh.
    }
  }
  return progress;
};

function earned(p) {
  const pr = p.prog;
  const seen = (x) => pr[x.id] && pr[x.id].seen;
  const seenIn = (cat) => CONCEPTS.filter((x) => x.cat === cat).some(seen);
  return {
    first: Object.keys(p.done).length >= 1,
    bench: Object.keys(p.done).length >= 3,
    pa: CONCEPTS.filter((x) => x.cat === 0).every(seen),
    tour: [0, 1, 2, 3, 4, 5].every(seenIn),
    myth: !!(pr.wm && pr.wm.learned && pr.hick && pr.hick.learned),
    mind: p.mrBest >= 4,
    trap: !!p.dtDone,
    mem: CONCEPTS.some((x) => pr[x.id] && pr[x.id].rem),
  };
}

// ---- Toasts ----
const toastListeners = new Set();
export const toast = (message) => toastListeners.forEach((listener) => listener(message));
export function useToastListener(listener) {
  useEffect(() => {
    toastListeners.add(listener);
    return () => toastListeners.delete(listener);
  }, [listener]);
}

function commit(next, message) {
  const e = earned(next);
  const fresh = BADGES.filter((b) => e[b[0]] && !next.badges[b[0]]);
  progress = fresh.length
    ? { ...next, badges: { ...next.badges, ...Object.fromEntries(fresh.map((b) => [b[0], true])) } }
    : next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Storage full or blocked: progress just won't persist.
  }
  listeners.forEach((listener) => listener());
  if (fresh.length) toast(`Badge earned: ${fresh.map((b) => b[1]).join(", ")}`);
  else if (message) toast(message);
}

const withProg = (p, id, patch) => ({
  ...p,
  prog: { ...p.prog, [id]: { ...(p.prog[id] || {}), ...patch } },
});

export const playgroundStore = {
  get,
  markSeen(id) {
    commit(withProg(get(), id, { seen: true }));
  },
  /** "Lock it in": answer once. Right adds the concept to the Review Deck (+10 IP). */
  answer(id, choice) {
    const p = get();
    if (p.ans[id] !== undefined) return;
    const next = { ...p, ans: { ...p.ans, [id]: choice } };
    if (choice === 0)
      commit(
        {
          ...withProg(next, id, { seen: true, learned: true, box: 0, due: p.day + 1 }),
          ip: p.ip + 10,
        },
        `+10 IP · ${BY_ID[id].n} added to your Review Deck`,
      );
    else commit(next);
  },
  /** An experiment finished for the first time: +20 IP. */
  finishDemo(key) {
    const p = get();
    if (p.done[key]) return;
    commit(
      { ...p, done: { ...p.done, [key]: true }, ip: p.ip + 20 },
      "+20 IP · experiment complete",
    );
  },
  toggleBookmark(id) {
    const p = get();
    const on = !p.bm[id];
    commit({ ...p, bm: { ...p.bm, [id]: on } }, on ? "Bookmarked" : "Bookmark removed");
  },
  addIP(n) {
    const p = get();
    commit({ ...p, ip: p.ip + n });
  },
  mindReaderRound(score) {
    const p = get();
    commit({ ...p, mrBest: Math.max(p.mrBest, score) });
  },
  decisionTrapDone() {
    commit({ ...get(), dtDone: true });
  },
  /** A review answer for the first due concept. Returns the concept id reviewed. */
  review(choice) {
    const p = get();
    const id = dueIds(p)[0];
    if (!id) return null;
    const cur = { ...p.prog[id] };
    let ip = p.ip;
    if (choice === 0) {
      cur.box = (cur.box || 0) + 1;
      if (cur.box >= 3) cur.rem = true;
      else cur.due = p.day + INTERVALS[cur.box];
      ip += 10;
    } else {
      cur.box = 0;
      cur.due = p.day + 1;
    }
    commit(
      { ...p, ip, prog: { ...p.prog, [id]: cur } },
      cur.rem ? `${BY_ID[id].n} is now Remembered` : "",
    );
    return id;
  },
  nextDay() {
    const p = get();
    const next = { ...p, day: p.day + 1 };
    const due = dueIds(next).length;
    commit(next, `Day ${next.day} · ${due} review${due === 1 ? "" : "s"} due`);
  },
  wipe() {
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      // Nothing to remove.
    }
    progress = empty();
    listeners.forEach((listener) => listener());
    toast("Progress wiped");
  },
};

export const useProgress = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, get);

// ---- Experiment and game sessions kept while the site is open ----
const kept = new Map();

/** Like useState, but the value survives leaving the page and coming back. */
export function useKept(key, init) {
  const [value, setValue] = useState(() => {
    if (!kept.has(key)) kept.set(key, typeof init === "function" ? init() : init);
    return kept.get(key);
  });
  const set = useCallback(
    (next) => {
      const resolved = typeof next === "function" ? next(kept.get(key)) : next;
      kept.set(key, resolved);
      setValue(resolved);
    },
    [key],
  );
  return [value, set];
}

/** Change a kept value from outside its page (the next visit reads it). */
export const setKept = (key, value) => kept.set(key, value);
export const getKept = (key) => kept.get(key);
