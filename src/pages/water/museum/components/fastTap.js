// Timed experiments react on pointer-down instead of click, so a tap is measured when the finger
// lands rather than when it lifts. The click that follows is swallowed so the action doesn't run
// twice; keyboard "clicks" (no pointer-down before them) still work as normal.

let swallowUntil = 0;
let downX = -999;
let downY = -999;
let lastDown = 0;
let listening = false;

function swallowFollowingClick() {
  if (listening || typeof document === "undefined") return;
  listening = true;
  document.addEventListener(
    "click",
    (event) => {
      const sameSpot = Math.hypot(event.clientX - downX, event.clientY - downY) < 24;
      if (performance.now() < swallowUntil && sameSpot) {
        event.preventDefault();
        event.stopPropagation();
        swallowUntil = 0;
      }
    },
    true,
  );
}

/** Spread onto a button: <button {...fastTap(() => pick(i))}>. */
export function fastTap(action) {
  swallowFollowingClick();
  return {
    onPointerDown: (event) => {
      if (event.button !== 0) return;
      lastDown = performance.now();
      downX = event.clientX;
      downY = event.clientY;
      swallowUntil = lastDown + 700;
      action();
    },
    onClick: () => {
      if (performance.now() - lastDown > 700) action();
    },
  };
}
