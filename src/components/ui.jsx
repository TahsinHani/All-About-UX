// Small markup pieces used across the site, so each one is written once.
import { ElementGlyph } from "./ElementGlyph";

/** Decorative arrow at the end of a button or link label. */
export function Arrow({ children = "→" }) {
  return (
    <span className="arrow" aria-hidden="true">
      {children}
    </span>
  );
}

/** Small label above a heading, optionally led by an element glyph. */
export function Kicker({ glyph, size = 22, className = "", children }) {
  return (
    <p className={`kicker ${className}`.trim()}>
      {glyph && glyph !== "earth" && (
        <>
          <ElementGlyph id={glyph} size={size} />{" "}
        </>
      )}
      {children}
    </p>
  );
}

/** Progress bar. `value` runs from 0 to 1; other props go on the outer element. */
export function Meter({ value, className = "", ...rest }) {
  return (
    <div className={`meter ${className}`.trim()} {...rest}>
      <span style={{ width: `${value * 100}%` }} />
    </div>
  );
}

/** Result message after an answer: green when `ok`, amber otherwise. */
export function Feedback({ ok, title, children, ...rest }) {
  return (
    <div className={`feedback ${ok ? "good" : "bad"}`} {...rest}>
      <strong>{title}</strong>
      {children}
    </div>
  );
}

/** A labelled form control: the label text sits above the input, select or slider. */
export function Field({ label, className = "", children }) {
  return (
    <label className={`field ${className}`.trim()}>
      <span>{label}</span>
      {children}
    </label>
  );
}
