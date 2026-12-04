import { useState } from "react";
import { SEVERITY_PROBLEMS } from "../../../data/fire/severity";
import { SEVERITY_SCALE } from "../../../data/heuristics";
import { useProgress } from "../../../app/progress/useProgress";
import { Feedback } from "../../../components/ui";

export function SeverityRanking() {
  const [ratings, setRatings] = useState({});
  const [revealed, setRevealed] = useState(false);
  const { complete } = useProgress();
  const allRated = SEVERITY_PROBLEMS.every((problem) => ratings[problem.id] !== undefined);
  const inRangeCount = SEVERITY_PROBLEMS.filter(
    (problem) => ratings[problem.id] >= problem.range[0] && ratings[problem.id] <= problem.range[1],
  ).length;
  return (
    <div className="severity">
      <div className="sev-scale" aria-label="Nielsen's severity scale">
        {SEVERITY_SCALE.map((level) => (
          <div key={level.v} className={`sv sv${level.v}`}>
            <b>
              {level.v}
              {" · "}
              {level.name}
            </b>
            <span>{level.desc}</span>
          </div>
        ))}
      </div>
      <p className="small muted">
        {"Severity combines three factors: "}
        <b>frequency</b>
        {" (how often it occurs), "}
        <b>impact</b>
        {" (how hard it is to overcome) and "}
        <b>persistence</b>
        {
          " (one-time, or repeatedly bothersome). NN/g also notes market impact. One evaluator’s ratings are unreliable — teams average several independent ratings."
        }
      </p>
      <ol className="sev-list">
        {SEVERITY_PROBLEMS.map((problem, index) => {
          const rating = ratings[problem.id];
          const inRange =
            rating !== undefined && rating >= problem.range[0] && rating <= problem.range[1];
          return (
            <li key={problem.id} className="panel sev-item">
              <fieldset>
                <legend>
                  <span className="sev-n">
                    {"Problem "}
                    {index + 1}
                  </span>
                  {problem.problem}
                </legend>
                <dl className="sev-factors">
                  <div>
                    <dt>Frequency</dt>
                    <dd>{problem.freq}</dd>
                  </div>
                  <div>
                    <dt>Impact</dt>
                    <dd>{problem.impact}</dd>
                  </div>
                  <div>
                    <dt>Persistence</dt>
                    <dd>{problem.persist}</dd>
                  </div>
                </dl>
                <div className="sev-rate">
                  {SEVERITY_SCALE.map((level) => (
                    <label
                      key={level.v}
                      className={`sev-pick sv${level.v} ${rating === level.v ? "on" : ""}`}
                    >
                      <input
                        type="radio"
                        name={`sev-${problem.id}`}
                        checked={rating === level.v}
                        disabled={revealed}
                        onChange={() =>
                          setRatings((prev) => ({
                            ...prev,
                            [problem.id]: level.v,
                          }))
                        }
                      />
                      <span>{level.v}</span>
                      <span className="vh">
                        {" — "}
                        {level.name}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {revealed && (
                <Feedback
                  ok={inRange}
                  title={
                    <>
                      {inRange ? "Within the expected range" : "Outside the expected range"}
                      {" — typical rating "}
                      {problem.range[0] === problem.range[1]
                        ? problem.range[0]
                        : `${problem.range[0]}–${problem.range[1]}`}
                      {". You said "}
                      {rating}.
                    </>
                  }
                >
                  <p>{problem.why}</p>
                </Feedback>
              )}
            </li>
          );
        })}
      </ol>
      <div className="sev-foot" aria-live="polite">
        {revealed ? (
          <>
            <p>
              <b>
                {inRangeCount}
                {" of "}
                {SEVERITY_PROBLEMS.length}
              </b>
              {
                " ratings within the typical range. Severity is a judgement — the reasoning matters more than the number."
              }
            </p>
            <button
              className="btn ghost"
              onClick={() => {
                setRatings({});
                setRevealed(false);
              }}
            >
              Rate again
            </button>
          </>
        ) : (
          <button
            className="btn"
            disabled={!allRated}
            aria-disabled={!allRated}
            onClick={() => {
              setRevealed(true);
              complete("fire.severity");
            }}
          >
            {allRated
              ? "Compare with expert reasoning"
              : `Rate all ${SEVERITY_PROBLEMS.length} problems to compare`}
          </button>
        )}
      </div>
      <p className="evidence">
        Scale and factors: Nielsen, “Severity Ratings for Usability Problems”, NN/g. Typical ranges
        are our teaching judgement, not published values.
      </p>
    </div>
  );
}
