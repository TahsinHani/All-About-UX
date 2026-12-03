import { TENSIONS } from "../../../data/knowledgeMap";
import { ConceptChip } from "./ConceptChip";
import { Feedback, Kicker } from "../../../components/ui";

export function TensionChallenge({ tension, setSel, answers, setAnswers }) {
  const index = TENSIONS.indexOf(tension);
  const next = TENSIONS[(index + 1) % TENSIONS.length];
  const answerIndex = answers[tension.id];
  const answer = answerIndex === undefined ? null : tension.options[answerIndex];
  return (
    <>
      <Kicker className="km-tk">{`Trade-off ${index + 1} of ${TENSIONS.length}`}</Kicker>
      <h3>{tension.title}</h3>
      <div className="km-chiprow km-vs">
        <ConceptChip id={tension.a} onPick={setSel} />
        <span aria-hidden="true">vs.</span>
        <span className="vh">versus</span>
        <ConceptChip id={tension.b} onPick={setSel} />
      </div>
      <p className="small muted">{tension.summary}</p>
      <h4 className="panel-h" id={`tq-${tension.id}`}>
        {tension.scenario}
      </h4>
      <div className="choices one" role="group" aria-labelledby={`tq-${tension.id}`}>
        {tension.options.map((option, i) => (
          <button
            key={i}
            className={`choice ${answerIndex === i ? (option.grade === "best" ? "right" : "wrong") : ""}`}
            aria-pressed={answerIndex === i}
            onClick={() =>
              setAnswers((prev) => ({
                ...prev,
                [tension.id]: i,
              }))
            }
          >
            {option.label}
          </button>
        ))}
      </div>
      {answer && (
        <Feedback
          ok={answer.grade === "best"}
          role="status"
          title={
            answer.grade === "best"
              ? "Balanced."
              : answer.grade === "partial"
                ? "Half the problem solved."
                : "One discipline wins, another loses."
          }
        >
          <p>{answer.why}</p>
          {answer.grade !== "best" && (
            <p className="small">Try another option — the strongest answer serves both sides.</p>
          )}
        </Feedback>
      )}
      <div className="km-tnav">
        <button
          className="btn ghost"
          onClick={() =>
            setSel({
              kind: "tension",
              id: next.id,
            })
          }
        >
          Next trade-off
        </button>
        <button className="btn quiet" onClick={() => setSel(null)}>
          Back to overview
        </button>
      </div>
    </>
  );
}
