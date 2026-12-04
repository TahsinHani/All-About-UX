import { useEffect, useState } from "react";
import { INCLUSIVE_DECISIONS, PERSONAS } from "../../../data/life/inclusive";
import { useProgress } from "../../../app/progress/useProgress";

const VERDICT = { best: "Inclusive. ", partial: "Partly inclusive. ", poor: "Excludes people. " };

export function InclusiveDesign() {
  const [choices, setChoices] = useState({});
  const { complete } = useProgress();

  const chosen = (decision) => decision.opts.find((option) => option.id === choices[decision.id]);
  const bestCount = INCLUSIVE_DECISIONS.filter(
    (decision) => chosen(decision)?.grade === "best",
  ).length;
  const solved = bestCount === INCLUSIVE_DECISIONS.length;

  useEffect(() => {
    if (solved) complete("life.inclusive");
  }, [solved, complete]);

  // For each persona, the decisions whose current choice still leaves them out.
  const blockers = (personaId) =>
    INCLUSIVE_DECISIONS.filter((decision) => chosen(decision)?.excludes.includes(personaId));
  const decided = Object.keys(choices).length;

  return (
    <div className="fixer inclusive">
      <div className="fx-controls">
        {INCLUSIVE_DECISIONS.map((decision) => {
          const option = chosen(decision);
          return (
            <fieldset key={decision.id} className="fx-set">
              <legend>
                <b>{decision.title}</b>
                <span className="small muted">{decision.issue}</span>
              </legend>
              <div className="fx-opts">
                {decision.opts.map((item) => (
                  <label
                    key={item.id}
                    className={`fx-opt ${choices[decision.id] === item.id ? `sel ${item.grade}` : ""}`}
                  >
                    <input
                      type="radio"
                      name={`inc-${decision.id}`}
                      checked={choices[decision.id] === item.id}
                      onChange={() => setChoices((prev) => ({ ...prev, [decision.id]: item.id }))}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              {option && (
                <p className={`fx-note ${option.grade}`} role="status">
                  <b>{VERDICT[option.grade]}</b>
                  {option.note}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      <div className="fx-preview">
        <div className="fx-score" aria-live="polite">
          <b>{bestCount}</b>
          {` of ${INCLUSIVE_DECISIONS.length} decisions include everyone`}
        </div>
        <ul className="personas">
          {PERSONAS.map((persona) => {
            const blocked = blockers(persona.id);
            const status = blocked.length ? "out" : decided ? "in" : "";
            return (
              <li key={persona.id} className={`persona ${status}`}>
                <span className="persona-face" aria-hidden="true">
                  {persona.name[0]}
                </span>
                <span>
                  <b>{persona.name}</b>
                  <span className="small muted">
                    {persona.need} · {persona.kind}
                  </span>
                  <span className="small persona-status">
                    {blocked.length
                      ? `Left out by: ${blocked.map((decision) => decision.title.toLowerCase()).join(", ")}`
                      : decided
                        ? "Nothing chosen so far leaves them out"
                        : "Make a choice to see"}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="small muted">
          Solve for one, extend to many: captions designed for deaf people help Chen on the train; a
          one-handed design helps every parent holding a child.
        </p>
      </div>
    </div>
  );
}
