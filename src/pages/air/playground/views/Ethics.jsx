import { DARK_PATTERNS, ETHICS_STEPS, NUDGE_TEST } from "../../../../data/air/playground/pages";
import { Eyebrow, PLink } from "../components/ui";
import { BY_ID } from "../playgroundData";

export function Ethics() {
  return (
    <div className="ap-stack ap-gap32">
      <div className="ap-stack ap-gap10">
        <h1 className="ap-d ap-h1">Ethical psychology in UX</h1>
        <p className="ap-p">
          Understanding people is a design skill. Using that understanding against them is a choice.
          This site teaches the first and names the second.
        </p>
      </div>
      <ol className="ap-spectrum">
        {ETHICS_STEPS.map(([name, text], i) => (
          <li key={name} className={`s${i}`}>
            <div className="ap-pl">{i + 1} of 5</div>
            <div className="ap-b">{name}</div>
            <div className="ap-f14 ap-o85">{text}</div>
          </li>
        ))}
      </ol>
      <div className="ap-card ap-max760">
        <Eyebrow ink>The three-question test for any nudge</Eyebrow>
        <ol className="ap-nudge">
          {NUDGE_TEST.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </div>
      <div className="ap-grid">
        {DARK_PATTERNS.map(([name, exploits, fair, id]) => (
          <div key={name} className="ap-card">
            <div className="ap-b">{name}</div>
            <p className="ap-m0 ap-f14 ap-soft">
              {exploits} <strong>Fair alternative:</strong> {fair}
            </p>
            <PLink className="ap-q ap-inline ap-self-start" to={id}>
              The psychology: {BY_ID[id].n}
            </PLink>
          </div>
        ))}
      </div>
      <p className="ap-pl ap-plain">
        Pattern names follow the dark-patterns literature (e.g. Mathur et al., 2019). Sources
        pending verification.
      </p>
    </div>
  );
}
