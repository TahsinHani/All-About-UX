// Small building blocks shared by every UX Psychology Playground page.
import { Link } from "../../../../components/Link";
import { CATEGORIES } from "../../../../data/air/playground/content";
import { RESEARCH } from "../../../../data/air/playground/pages";
import { pg } from "../playgroundData";

/** A link to a Playground page or concept. */
export function PLink({ to, ...rest }) {
  return <Link to={pg(to)} {...rest} />;
}

/** A category colour dot (decorative). */
export function Dot({ cat }) {
  return <span className="ap-dot" style={{ background: CATEGORIES[cat].c }} aria-hidden="true" />;
}

/** The small mono eyebrow label. `ink` makes it full-contrast. */
export function Eyebrow({ ink, className = "", children, ...rest }) {
  return (
    <div className={`ap-pl ${ink ? "ink" : ""} ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function Btn({ primary, className = "", ...rest }) {
  return (
    <button type="button" className={`${primary ? "ap-btnp" : "ap-btn"} ${className}`} {...rest} />
  );
}

/** "Your demonstration · this attempt only" plus "What the research found", side by side. */
export function Findings({ demo, summary, again, onAgain }) {
  const [text, label] = RESEARCH[demo];
  return (
    <div className="ap-grid ap-min320 ap-gap20">
      <div className="ap-card dash">
        <Eyebrow ink>Your demonstration · this attempt only</Eyebrow>
        <p className="ap-m0">{summary}</p>
        <div>
          <Btn onClick={onAgain}>{again}</Btn>
        </div>
      </div>
      <Research text={text} label={label} />
    </div>
  );
}

export function Research({ text, label }) {
  return (
    <div className="ap-card">
      <Eyebrow ink>What the research found</Eyebrow>
      <p className="ap-m0">{text}</p>
      <span className="ap-badge ap-self-start">{label}</span>
    </div>
  );
}

/** "← Games" style back link. */
export function BackLink({ to, children }) {
  return (
    <PLink className="ap-q ap-inline" to={to}>
      ← {children}
    </PLink>
  );
}
