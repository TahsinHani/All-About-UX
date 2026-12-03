// Small building blocks shared by every WCAG Playground page.
import { useId, useState } from "react";
import { Link } from "../../../../components/Link";
import { GLOSSARY, PRINCIPLES, START_STEPS } from "../../../../data/life/wcag/content";
import { useLearning } from "../state/wcagStore";
import { CRITERIA, mstate, nextStep, nowMs, wcag } from "../wcagData";

/** A link to a WCAG Playground page. */
export function WLink({ to, ...rest }) {
  return <Link to={wcag(to)} {...rest} />;
}

const TAG_ICONS = { pass: "✓", fail: "✕", info: "i", warn: "!", lock: "○" };
/** A PASS/FAIL style tag. The icon is decorative; the words carry the meaning. */
export function Tag({ kind, children }) {
  return (
    <span className={`wp-tag ${kind}`}>
      <span aria-hidden="true">{TAG_ICONS[kind]}</span>
      {children}
    </span>
  );
}

/** A conformance level badge: A, AA (filled) or AAA (double border). */
export function Lvl({ level }) {
  return (
    <span className={`wp-lvl ${level}`}>
      <span className="vh">Level </span>
      {level}
    </span>
  );
}

/** A principle chip: coloured letter plus name. */
export function PChip({ p }) {
  return (
    <span className="wp-p-chip">
      <span
        className="wp-p-dot"
        style={{ background: `var(${PRINCIPLES[p][3]})` }}
        aria-hidden="true"
      >
        {PRINCIPLES[p][1][0]}
      </span>
      {PRINCIPLES[p][1]}
    </span>
  );
}

const MASTERY_LABELS = {
  new: ["○", "New"],
  learning: ["◐", "Learning"],
  remembered: ["●", "Remembered"],
};
/** The visitor's mastery of one criterion: New, Learning or Remembered. */
export function MTag({ id }) {
  const learning = useLearning();
  const s = mstate(learning, id);
  return (
    <span className={`wp-tag m-${s}`}>
      <span aria-hidden="true">{MASTERY_LABELS[s][0]}</span>
      {MASTERY_LABELS[s][1]}
    </span>
  );
}

/** "r of n criteria remembered", a meter and a legend. */
export function MasteryBlock({ list = CRITERIA }) {
  const learning = useLearning();
  const n = list.length;
  const r = list.filter((c) => mstate(learning, c.id) === "remembered").length;
  const l = list.filter((c) => mstate(learning, c.id) === "learning").length;
  return (
    <>
      <p className="wp-mastery-h">
        {r} of {n} criteria remembered
      </p>
      <div
        className="wp-meter"
        role="img"
        aria-label={`${r} remembered, ${l} learning, ${n - r - l} new`}
      >
        <i className="r" style={{ width: `${(r / n) * 100}%` }} />
        <i className="l" style={{ width: `${(l / n) * 100}%` }} />
      </div>
      <div className="wp-legend">
        <span>
          <Tag kind="pass">Remembered {r}</Tag>
        </span>
        <span className="wp-tag m-learning">
          <span aria-hidden="true">◐</span>Learning {l}
        </span>
        <span className="wp-tag m-new">
          <span aria-hidden="true">○</span>New {n - r - l}
        </span>
      </div>
    </>
  );
}

/** Round markers: right (filled), missed (striped), current (dark), to come (empty). */
export function Steps({ results, current, count }) {
  return (
    <ol className="wp-steps" aria-label="Round results">
      {Array.from({ length: count }, (_, k) => {
        const r = results[k];
        const cls = r === true ? "ok" : r === false ? "ko" : k === current ? "cur" : "";
        const word =
          r === true ? "correct" : r === false ? "missed" : k === current ? "current" : "to come";
        return (
          <li key={k} className={cls}>
            <span className="vh">
              Round {k + 1}: {word}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

const capitalise = (t) => t[0].toUpperCase() + t.slice(1);

/**
 * A glossary word as a toggletip: a dotted-underlined button that opens its definition in place.
 * Escape on the word or inside the definition closes it and returns focus to the word.
 */
export function Term({ term, children }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const close = (event) => {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    document.getElementById(`${id}-b`)?.focus();
  };
  return (
    <>
      <button
        type="button"
        id={`${id}-b`}
        className="wp-term"
        aria-expanded={open}
        aria-controls={`${id}-d`}
        onClick={() => setOpen(!open)}
        onKeyDown={close}
      >
        {children}
      </button>
      <span className="wp-def" id={`${id}-d`} hidden={!open} role="note" onKeyDown={close}>
        <b>{capitalise(term)}:</b> {GLOSSARY[term]} <WLink to="glossary">All terms</WLink>
      </span>
    </>
  );
}

/** "Your next step": the beginner path, then due reviews, then Match-Up. */
export function NextStep() {
  const learning = useLearning();
  const n = nextStep(learning, START_STEPS, nowMs());
  return (
    <div className="wp-next">
      <div>
        <p className="k">{n.k}</p>
        <p className="wp-next-t">{n.t}</p>
        <p className="wp-small wp-muted wp-m0">{n.m}</p>
      </div>
      <WLink className="wp-btn" to={n.to}>
        {n.b}
      </WLink>
    </div>
  );
}

/** A segmented radio group. `options` is a list of [value, label, accessible label?]. */
export function Seg({ name, options, value, onChange, titles }) {
  return (
    <div className="wp-seg">
      {options.map(([v, label, aria], i) => (
        <label key={v} title={titles?.[i]}>
          <input
            type="radio"
            name={name}
            value={v}
            checked={v === value}
            aria-label={aria}
            onChange={() => onChange(v)}
          />
          {label}
        </label>
      ))}
    </div>
  );
}

/** Breadcrumb for game pages: Home › Play › this game. */
export function Crumbs({ here }) {
  return (
    <nav className="wp-crumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <WLink to="home">Home</WLink>
        </li>
        <li>
          <WLink to="play">Play</WLink>
        </li>
        <li aria-current="page">{here}</li>
      </ol>
    </nav>
  );
}

/** A page heading. Every page's h1 takes focus when you arrive. */
export function PageHead({ title, crumbs, children }) {
  return (
    <div className="wp-page-h">
      {crumbs && <Crumbs here={crumbs} />}
      <h1 tabIndex={-1} className={crumbs ? "wp-mt10" : undefined}>
        {title}
      </h1>
      {children}
    </div>
  );
}

/** "How to play": steps that stay visible on every game page. */
export function HowTo({ id, children }) {
  return (
    <section className="wp-howto" aria-labelledby={id}>
      <h2 id={id}>How to play</h2>
      <ol>{children}</ol>
    </section>
  );
}

/** The deck switch used by Flashcards, Name it and Sort. */
export function DeckSeg({ name, deck, onChange }) {
  return (
    <Seg
      name={name}
      options={[
        ["ess", "Essentials (12)"],
        ["all", "All 86"],
      ]}
      value={deck}
      onChange={onChange}
    />
  );
}
