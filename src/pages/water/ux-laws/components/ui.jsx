// Small building blocks shared by UX Laws' pages, exhibits and games.
import { useCallback, useState } from "react";
import { Link } from "../../../../components/Link";
import { EXHIBITS } from "../../../../data/water/ux-laws/exhibits";
import { useRouter } from "../../../../app/router/useRouter";
import { FLAGSHIPS, exhibitLabel } from "../uxLawsData";
import { uxLaws, readUxLawsPath } from "../uxLawsPaths";
import { useUxLaws } from "../state/uxLawsStore";
import { Icon } from "./icons";

const wingColor = (wing) => `var(--lm-wing-${wing})`;

/** The coloured dot that marks an exhibit's category. */
export function WingDot({ wing, className = "" }) {
  return (
    <span
      className={`lm-dot ${className}`}
      style={{ background: wingColor(wing) }}
      aria-hidden="true"
    />
  );
}

/** A small uppercase label: solid border, dashed border, or filled. */
export function Badge({ children, variant = "solid" }) {
  const style = { dashed: "lm-badge-dashed", fill: "lm-badge-fill" }[variant] ?? "";
  return <span className={`lm-badge ${style}`}>{children}</span>;
}

/** How strong the evidence is, drawn so weaker evidence looks less solid. */
export function EvidenceBadge({ evidence }) {
  const variant =
    evidence === "Well-replicated" ? "solid" : evidence === "Convention" ? "fill" : "dashed";
  return <Badge variant={variant}>{evidence}</Badge>;
}

/** A card for one exhibit in a grid. */
export function ExhibitCard({ item, seen }) {
  return (
    <Link
      to={uxLaws(item.slug)}
      className="lm-card h-full"
      style={{ borderTop: `4px solid ${wingColor(item.wing)}` }}
    >
      <span className="lm-card-glyph" aria-hidden="true">
        <span className="lm-glyph inline-block">{item.glyph}</span>
      </span>
      <span className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="lm-placard flex justify-between gap-2">
          <span>{exhibitLabel(item)}</span>
          <span className="flex items-center gap-2">
            {item.flagship && <span className="text-signal-text">Try it</span>}
            {seen && <span title="You've visited this exhibit">Seen</span>}
          </span>
        </span>
        <span className="font-display text-[21px] font-bold leading-tight tracking-tight">
          {item.name}
        </span>
        <span className="text-[15px] leading-snug text-ink-soft">{item.hook}</span>
      </span>
    </Link>
  );
}

/**
 * The frame around every hands-on experiment: a title bar with controls and Reset,
 * the stage where the experiment happens, and an optional side panel for results.
 */
export function ExperimentFrame({
  title,
  status,
  onReset,
  controls,
  children,
  aside,
  className = "",
}) {
  return (
    <section
      className={`lm-plinth flex flex-wrap ${className}`}
      aria-label={`Experiment: ${title}`}
    >
      <div className="flex min-w-0 flex-[999_1_560px] flex-col">
        <div className="lm-frame-bar">
          <span className="lm-placard text-ink">Try it · {title}</span>
          <div className="flex flex-wrap items-center gap-2">
            {controls}
            {status && <span className="lm-placard">{status}</span>}
            {onReset && (
              <button type="button" className="lm-btn lm-btn-quiet lm-btn-s" onClick={onReset}>
                <Icon name="rotateCcw" size={16} /> Reset
              </button>
            )}
          </div>
        </div>
        <div className="lm-stage flex min-h-[320px] flex-1 flex-col gap-5 p-4 sm:p-8">
          {children}
        </div>
      </div>
      {aside && <aside className="lm-frame-aside">{aside}</aside>}
    </section>
  );
}

const FEEDBACK_ICONS = { correct: "check", hint: "lightbulb" };

/** A feedback panel. `tone` is "correct", "miss", "hint" or "neutral". */
export function Feedback({ tone = "neutral", kicker, title, children, className = "" }) {
  const dashed = tone === "miss" || tone === "hint";
  return (
    <div
      role="status"
      className={`lm-fb lm-anim-drop ${dashed ? "lm-fb-miss" : ""} ${tone === "correct" ? "lm-fb-good" : ""} ${className}`}
    >
      <Icon name={FEEDBACK_ICONS[tone] ?? "info"} size={22} className="mt-0.5 flex-none" />
      <div className="flex min-w-0 flex-col gap-1">
        {kicker && <span className="lm-placard text-signal-text">{kicker}</span>}
        {title && <strong className="font-display text-lg leading-snug">{title}</strong>}
        {children && <div className="text-[15px] leading-normal text-ink-soft">{children}</div>}
      </div>
    </div>
  );
}

/** A row of toggle buttons; exactly one option is pressed. */
export function Segmented({ label, options, value, onChange }) {
  return (
    <div className="lm-seg" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** An on/off switch with its label. */
export function Switch({ checked, onChange, children }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="lm-switch"
    >
      <span className="lm-switch-track" aria-hidden="true">
        <span className="lm-switch-thumb" />
      </span>
      {children}
    </button>
  );
}

/** A labelled horizontal bar: `value` out of `max`, with `display` as the readable value. */
export function Meter({ label, value, max, display, tone = "ink" }) {
  const percent = max > 0 ? Math.max(2, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between gap-3 text-[14px]">
        <strong>{label}</strong>
        <span className="font-mono text-[13px]">{display}</span>
      </div>
      <div className="lm-meter" role="img" aria-label={`${label}: ${display}`}>
        <div
          key={display}
          className={`lm-bar-grow lm-meter-fill ${tone === "signal" ? "signal" : ""}`}
          style={{ width: `${value > 0 ? percent : 0}%` }}
        />
      </div>
    </div>
  );
}

export const INFORMAL = "Informal demo — your device, a few taps. Not a scientific test.";

export function InformalNote() {
  return <p className="lm-caption">{INFORMAL}</p>;
}

/** Shows a bad and a better version of the same interface, one at a time, with an explanation. */
export function CompareVersions({
  bad,
  good,
  badLabel = "Bad",
  goodLabel = "Better",
  badText,
  goodText,
  context,
}) {
  const [shown, setShown] = useState("bad");
  const isBad = shown === "bad";
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="lm-placard">{context}</span>
        <Segmented
          label="Compare versions"
          value={shown}
          onChange={setShown}
          options={[
            { value: "bad", label: badLabel },
            { value: "good", label: goodLabel },
          ]}
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <div className="lm-compare-panel">
          <span className={`lm-badge lm-compare-label ${isBad ? "lm-badge-dashed" : ""}`}>
            {isBad ? badLabel : goodLabel}
          </span>
          <div key={shown} className="lm-anim-drop pt-2">
            {isBad ? bad : good}
          </div>
        </div>
        <p key={`${shown}-text`} className="lm-anim-drop text-[17px] leading-relaxed">
          {isBad ? badText : goodText}
        </p>
      </div>
    </div>
  );
}

/** Returns a function that opens a random exhibit: an unseen flagship first, then any unseen one. */
function useSurprise() {
  const { route, go } = useRouter();
  const { visited } = useUxLaws();
  return useCallback(() => {
    const { page, param } = readUxLawsPath(route);
    const current = page === "exhibit" ? param : null;
    const unseen = (list) =>
      list.filter((item) => !visited.includes(item.slug) && item.slug !== current);
    const pool = [
      unseen(FLAGSHIPS),
      unseen(EXHIBITS),
      EXHIBITS.filter((item) => item.slug !== current),
    ].find((list) => list.length);
    go(uxLaws(pool[Math.floor(Math.random() * pool.length)].slug));
  }, [route, go, visited]);
}

export function SurpriseButton({ className = "lm-btn", children }) {
  const surprise = useSurprise();
  return (
    <button type="button" className={className} onClick={surprise}>
      <Icon name="shuffle" size={18} />
      {children ?? "Surprise me"}
    </button>
  );
}

/** A small link drawn as a line in a relationship's style. */
export function ConnectionLine({ width = 30, kind, color, dash, strokeWidth = 3 }) {
  return (
    <svg width={width} height="8" aria-hidden="true" className="lm-inline-svg">
      <line
        x1="2"
        y1="4"
        x2={width - 2}
        y2="4"
        stroke={color ?? `var(--lm-rel-${kind})`}
        strokeWidth={strokeWidth}
        strokeDasharray={dash}
        strokeLinecap="round"
      />
    </svg>
  );
}
