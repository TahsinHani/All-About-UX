import { useCallback, useEffect, useRef } from "react";

/**
 * setTimeout that is cancelled when the component unmounts, or on clear().
 * Experiments use it for simulated waits (uploads, dialogs, the booking test user).
 */
export function useTimers() {
  const timers = useRef(new Set());
  const clear = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current.clear();
  }, []);
  const later = useCallback((fn, ms) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
  }, []);
  useEffect(() => clear, [clear]);
  return { later, clear };
}

/** Focus the first element matching `selector` inside `ref` after the next paint. */
export function focusIn(ref, selector) {
  requestAnimationFrame(() => ref.current?.querySelector(selector)?.focus());
}
