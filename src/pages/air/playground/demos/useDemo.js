// Shared behaviour for the Lab experiments.
import { useEffect } from "react";
import { getKept, setKept, useKept } from "../state/playgroundStore";

/**
 * An experiment's state, kept while the site is open. If you leave while it is running (a timer
 * or a timed display), it goes back to its start screen, as in the artifact; finished results
 * stay.
 */
export function useDemoState(key, initial, isRunning, onLeave) {
  const state = useKept(key, initial);
  useEffect(
    () => () => {
      const current = getKept(key);
      if (isRunning(current)) setKept(key, onLeave(current));
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps -- runs once, on leaving the page
  );
  return state;
}

/** Focus the element matching `selector` after the next paint (new inputs and first targets). */
export const focusSoon = (selector) =>
  requestAnimationFrame(() => document.querySelector(selector)?.focus());
