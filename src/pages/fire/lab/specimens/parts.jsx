// Pieces of the fictional app screens ("specimens"). Specimens stay light, like real apps,
// whatever the page theme.

export function MockHeading({ children }) {
  return <span className="hl-m-h">{children}</span>;
}

/** Numbered marker that ties a part of a specimen to a note beside it. */
export function Pin({ n }) {
  return (
    <span className="hl-pin" aria-hidden="true">
      {n}
    </span>
  );
}

export function Spinner({ light, size }) {
  return (
    <span
      className={`hl-spin ${light ? "light" : ""}`}
      style={size ? { width: size, height: size } : undefined}
      aria-hidden="true"
    />
  );
}

/** A row with text on the left and the right edge, like "Total … £58.00". */
export function Line({ left, right, className = "", style }) {
  return (
    <span className={`hl-m-line ${className}`} style={style}>
      <span>{left}</span>
      <span>{right}</span>
    </span>
  );
}

/**
 * A part of a specimen you can tap to inspect, in the mystery and Spot the Violation.
 * status: "found" (a problem you found), "nope" (checked, nothing wrong) or "".
 */
export function Zone({ status = "", pressed, pin, onPick, children }) {
  return (
    <button
      type="button"
      className={`hl-z ${status}`}
      aria-pressed={pressed || undefined}
      onClick={onPick}
    >
      {children}
      {pin && <Pin n={pin} />}
      {status === "found" && <span className="vh"> (problem found)</span>}
    </button>
  );
}
