// Timing and randomness for experiments. Only call these from event handlers, timers and
// effects, never while rendering. (The React compiler can't tell that a callback handed to a
// custom component such as TapButton runs on a tap, so the experiments use these helpers.)

/** Milliseconds since the page loaded, for measuring reaction times. */
export const now = () => performance.now();

/** A random number between `min` and `max`. */
export const randomBetween = (min, max) => min + Math.random() * (max - min);
