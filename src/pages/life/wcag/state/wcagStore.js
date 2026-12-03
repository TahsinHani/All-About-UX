// WCAG Playground state, kept outside React so any page can read it and any handler can change it.
//
// - Learning (mastery per criterion, pages seen, the "save my learning" switch) is saved in
//   `aaux.life.wcag.v1`. It never touches Life's fragments (`aaux.progress.v1`).
// - Display settings (text size, spacing) are saved in `aaux.life.wcag.display.v1`.
// - Game sessions are kept in memory while the site is open, so leaving a game and coming back
//   carries on where you were, as in the artifact.
// - say() sends a message to the live region (and, optionally, a toast).
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { INTERVALS, mget, nowMs } from "../wcagData";

const LEARNING_KEY = "aaux.life.wcag.v1";
const DISPLAY_KEY = "aaux.life.wcag.display.v1";

function read(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key) || "{}") || {};
  } catch {
    return {};
  }
}
function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: nothing is saved.
  }
}

// ---- Learning ----
let learning = null;
const learningListeners = new Set();
const getLearning = () => {
  if (!learning) learning = { tracking: true, m: {}, seen: {}, ...read(LEARNING_KEY) };
  if (!learning.seen) learning.seen = {};
  return learning;
};
const saveLearning = () => {
  if (learning.tracking) write(LEARNING_KEY, learning);
};
const setLearning = (next, { force = false } = {}) => {
  learning = next;
  if (force) write(LEARNING_KEY, learning);
  else saveLearning();
  learningListeners.forEach((listener) => listener());
};
const subscribeLearning = (listener) => {
  learningListeners.add(listener);
  return () => learningListeners.delete(listener);
};

export const learningStore = {
  get: getLearning,
  /** Record an answer: known moves the card up a box, missed sends it back to box 1. */
  grade(id, ok) {
    const s = getLearning();
    const b = ok ? Math.min(5, mget(s, id).b + 1) : 1;
    setLearning({ ...s, m: { ...s.m, [id]: { b, d: nowMs() + INTERVALS[b] } } });
  },
  markSeen(page) {
    const s = getLearning();
    if (!s.seen[page]) setLearning({ ...s, seen: { ...s.seen, [page]: 1 } });
  },
  /** The switch always saves its own value, so turning saving off is remembered. */
  setTracking(tracking) {
    setLearning({ ...getLearning(), tracking }, { force: true });
  },
  clear() {
    try {
      window.localStorage.removeItem(LEARNING_KEY);
    } catch {
      // Nothing to remove.
    }
    setLearning({ ...getLearning(), m: {}, seen: {} });
  },
};

export const useLearning = () => useSyncExternalStore(subscribeLearning, getLearning);

// ---- Display ----
let display = null;
const displayListeners = new Set();
const getDisplay = () => {
  if (!display) {
    const saved = read(DISPLAY_KEY);
    display = { fs: "1", lh: "normal", ...saved };
  }
  return display;
};
export const displayStore = {
  set(key, value) {
    display = { ...getDisplay(), [key]: value };
    write(DISPLAY_KEY, display);
    displayListeners.forEach((listener) => listener());
  },
};
export const useDisplay = () =>
  useSyncExternalStore((listener) => {
    displayListeners.add(listener);
    return () => displayListeners.delete(listener);
  }, getDisplay);

// ---- Game sessions kept while the site is open ----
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

/** Change a kept value from another page (the next visit reads it). */
export const setKept = (key, value) => kept.set(key, value);

// ---- Announcements ----
const sayListeners = new Set();
/** Announce a message politely; with `toast`, also show it on screen for six seconds. */
export const say = (message, toast = false) =>
  sayListeners.forEach((listener) => listener(message, toast));
export function useSayListener(listener) {
  useEffect(() => {
    sayListeners.add(listener);
    return () => sayListeners.delete(listener);
  }, [listener]);
}

// ---- Focus after a change ----
/**
 * Returns focusNext(selector): after the next render, focus the first element matching it.
 * Used to move focus to new feedback or the next question, as the artifact does.
 */
export function useFocusNext() {
  const pending = useRef(null);
  useEffect(() => {
    if (!pending.current) return;
    const selector = pending.current;
    pending.current = null;
    document.querySelector(selector)?.focus();
  });
  return useCallback((selector) => {
    pending.current = selector;
  }, []);
}
