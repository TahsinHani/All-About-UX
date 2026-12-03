import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ElementGlyph } from "../../../../components/ElementGlyph";
import { ACH } from "../../../../data/fire/lab/content";
import { LESSONS, dayNum } from "../labUtils";
import { LabContext } from "./LabContext";

// Separate from the territory progress ("aaux.progress.v1"): the Lab never touches Fire's fragments.
const STORAGE_KEY = "aaux.fire.lab.v1";

const blank = () => ({
  v: 1,
  seen: {}, // heuristic id → day first opened
  practised: {}, // heuristic id → day the quick check was passed
  quiz: {}, // heuristic id → best quick-check score (of 3)
  recall: {}, // heuristic id → { lvl, due, days } from the Recall Drill
  exp: {}, // heuristic id → true once its experiment is finished
  spot: {}, // Spot the Violation round id → best score
  show: { best: 0, done: 0 },
  drill: { sessions: 0, best: 0 },
  ach: {}, // achievement id → day unlocked
  hideAch: false,
  myst: 0, // mysteries solved
});

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved?.v === 1) return { ...blank(), ...saved };
  } catch {
    // Storage can be unavailable (private browsing, quota); carry on without it.
  }
  return blank();
}

// Drill spacing: a heuristic named correctly comes back in 1, then 3, then 7 days.
const REVIEW_GAPS = [1, 3, 7];

export function LabProvider({ children }) {
  const [state, setState] = useState(load);
  const stateRef = useRef(state);
  const [toast, setToast] = useState("");
  const [live, setLive] = useState("");
  const toastTimer = useRef(undefined);
  const liveTimer = useRef(undefined);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private browsing, quota); carry on without it.
    }
  }, [state]);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
      window.clearTimeout(liveTimer.current);
    },
    [],
  );

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }, []);

  /** Announce a message to screen readers (cleared first, so a repeat is still read). */
  const say = useCallback((message) => {
    setLive("");
    window.clearTimeout(liveTimer.current);
    liveTimer.current = window.setTimeout(() => setLive(message), 30);
  }, []);

  // Every change goes through here so several changes in one event build on each other.
  const update = useCallback((change) => {
    const next = change(stateRef.current);
    if (next !== stateRef.current) {
      stateRef.current = next;
      setState(next);
    }
    return next;
  }, []);

  const unlock = useCallback(
    (id) => {
      if (stateRef.current.ach[id]) return;
      const next = update((s) => ({ ...s, ach: { ...s.ach, [id]: dayNum() } }));
      const achievement = ACH.find(([achId]) => achId === id);
      if (achievement && !next.hideAch) showToast(`Achievement: ${achievement[1]}`);
    },
    [update, showToast],
  );

  const actions = useMemo(
    () => ({
      seeLesson(id) {
        if (stateRef.current.seen[id]) return;
        const next = update((s) => ({ ...s, seen: { ...s.seen, [id]: dayNum() } }));
        if (LESSONS.every((lessonId) => next.seen[lessonId])) unlock("three");
      },
      passQuickCheck(id, right) {
        const firstTime = !stateRef.current.practised[id];
        update((s) => ({
          ...s,
          practised: { ...s.practised, [id]: s.practised[id] || dayNum() },
          quiz: { ...s.quiz, [id]: Math.max(s.quiz[id] || 0, right) },
        }));
        if (firstTime) showToast(`${id} is now Practised`);
      },
      finishExperiment(id) {
        const next = update((s) => (s.exp[id] ? s : { ...s, exp: { ...s.exp, [id]: true } }));
        if (Object.keys(next.exp).length >= 5) unlock("lab10");
      },
      solveMystery() {
        update((s) => ({ ...s, myst: s.myst + 1 }));
        unlock("mystery");
      },
      finishSpotRound(roundId, score, cleanRun) {
        update((s) => ({
          ...s,
          spot: { ...s.spot, [roundId]: Math.max(s.spot[roundId] || 0, score) },
        }));
        if (cleanRun) unlock("decoy");
      },
      finishShowdown(score) {
        update((s) => ({
          ...s,
          show: { done: s.show.done + 1, best: Math.max(s.show.best, score) },
        }));
        unlock("showdown");
      },
      /** results: [{ id, ok }] for each card in the drill. */
      finishDrill(results, right) {
        const today = dayNum();
        update((s) => {
          const recall = { ...s.recall };
          const seen = { ...s.seen };
          for (const id of LESSONS) {
            const cards = results.filter((result) => result.id === id);
            if (!cards.length) continue;
            const prev = recall[id] || { lvl: 0, due: today, days: [] };
            const entry = { ...prev, days: [...prev.days] };
            if (cards.every((card) => card.ok)) {
              entry.lvl = Math.min(entry.lvl + 1, 3);
              entry.due = today + REVIEW_GAPS[entry.lvl - 1];
              if (!entry.days.includes(today)) entry.days.push(today);
            } else {
              entry.lvl = 0;
              entry.due = today + 1;
            }
            recall[id] = entry;
            seen[id] = seen[id] || today;
          }
          return {
            ...s,
            recall,
            seen,
            drill: { sessions: s.drill.sessions + 1, best: Math.max(s.drill.best, right) },
          };
        });
        if (right >= 5) unlock("recall5");
      },
      setHideAchievements(hide) {
        update((s) => ({ ...s, hideAch: hide }));
      },
      reset() {
        update(() => blank());
        showToast("Progress erased");
      },
    }),
    [update, unlock, showToast],
  );

  const value = useMemo(
    () => ({ state, unlock, say, toast: showToast, ...actions }),
    [state, unlock, say, showToast, actions],
  );

  return (
    <LabContext.Provider value={value}>
      {children}
      <div className="vh" aria-live="polite">
        {live}
      </div>
      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        <ElementGlyph id="fire" size={20} /> {toast}
      </div>
    </LabContext.Provider>
  );
}
