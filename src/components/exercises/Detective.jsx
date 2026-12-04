import { useEffect, useState } from "react";
import { useProgress } from "../../app/progress/useProgress";
import { Feedback, Kicker, Meter } from "../ui";

/**
 * "Find the problems" exercise: a fictional screen made of inspectable zones, and a side
 * panel where you name what each zone breaks — or say it works.
 *
 * @param {Array}    spots        Hotspots: [{ id, label, hint, ... }].
 * @param {Function} issueOf      spot → the code of the problem it has, or null/undefined when
 *                                it works well.
 * @param {*}        works        The answer value that means "nothing wrong here".
 * @param {Function} optionsFor   spot → answer values to offer, `works` included.
 * @param {Function} renderOption value → content of its answer button (never called for `works`).
 * @param {Function} explain      spot → explanation shown once it is answered.
 * @param {Function} children     zone → the screen. Call zone(id, content, className?) for each
 *                                inspectable part.
 * @param {string}   fragment     Progress fragment completed when every problem is found.
 * @param {string}   caseId       Id of the case-file panel (its question gets `${caseId}-q`).
 * @param {string}   deviceLabel  Accessible name of the fictional screen.
 * @param {string}   noun         What the score counts, e.g. "violations".
 * @param {string}   codeName     Word before the code in screen-reader text, e.g. "WCAG".
 * @param {string}   question     Question asked in the case file.
 * @param {string}   confirmTitle Title of the success message for a real problem.
 * @param {string}   worksHint    Hint shown when you flag a zone that actually works.
 * @param {node}     intro        Case-file content before any zone is picked.
 */
export function Detective({
  spots,
  issueOf,
  works,
  optionsFor,
  renderOption,
  explain,
  children,
  fragment,
  caseId,
  deviceLabel,
  noun,
  codeName,
  question,
  confirmTitle,
  worksHint,
  intro,
  className = "",
}) {
  const [activeId, setActiveId] = useState(null);
  const [solved, setSolved] = useState({});
  const [attempt, setAttempt] = useState(null); // { pick, right }
  const [revealed, setRevealed] = useState(false);
  const { complete } = useProgress();

  const isIssue = (spot) => issueOf(spot) != null;
  const total = spots.filter(isIssue).length;
  const solvedCount = spots.filter((spot) => isIssue(spot) && solved[spot.id]).length;
  useEffect(() => {
    if (solvedCount === total && !revealed) complete(fragment);
  }, [solvedCount, total, revealed, complete, fragment]);

  const spot = spots.find((item) => item.id === activeId);
  const isShown = (item) => solved[item.id] || (revealed && isIssue(item));
  const answered = !!spot && isShown(spot);
  const questionId = `${caseId}-q`;

  const inspect = (id) => {
    setActiveId(id);
    setAttempt(null);
    requestAnimationFrame(() => document.getElementById(caseId)?.focus());
  };

  const answer = (pick) => {
    const right = pick === (issueOf(spot) ?? works);
    setAttempt({ pick, right });
    if (right) setSolved((prev) => ({ ...prev, [spot.id]: true }));
  };

  const reset = () => {
    setSolved({});
    setRevealed(false);
    setActiveId(null);
    setAttempt(null);
  };

  const zone = (id, content, extraClass = "") => {
    const item = spots.find((entry) => entry.id === id);
    const code = issueOf(item);
    const shown = isShown(item);
    return (
      <button
        type="button"
        className={`zone ${extraClass} ${activeId === id ? "active" : ""} ${shown ? (code != null ? "flaw" : "okz") : ""}`}
        onClick={() => inspect(id)}
      >
        <span className="vh">{`Inspect ${item.label}: `}</span>
        {shown && (
          <span className="pin" aria-hidden="true">
            {code ?? "✓"}
          </span>
        )}
        {content}
        {shown && (
          <span className="vh">
            {code != null ? ` — solved, ${codeName} ${code}` : " — works well"}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className={`detective ${className}`.trim()}>
      <div className="det-device" role="group" aria-label={deviceLabel}>
        <div className="mock">{children(zone)}</div>
      </div>

      <div className="det-side">
        <div className="det-score">
          <b>{solvedCount}</b>
          {` of ${total} ${noun} identified`}
          <Meter value={solvedCount / total} aria-hidden="true" />
        </div>
        <div id={caseId} className="panel case" tabIndex={-1} aria-live="polite">
          {spot ? (
            <>
              <Kicker>{`Case file · ${spot.label}`}</Kicker>
              <h4 id={questionId}>
                {answered && !attempt ? (isIssue(spot) ? "Solved" : "Answered") : question}
              </h4>
              {answered && !attempt ? (
                explain(spot)
              ) : (
                <>
                  <div className="choices one" role="group" aria-labelledby={questionId}>
                    {optionsFor(spot).map((option) => {
                      const state =
                        attempt?.pick === option ? (attempt.right ? "right" : "wrong") : "";
                      return (
                        <button
                          key={option}
                          className={`choice ${state}`}
                          disabled={attempt?.right}
                          onClick={() => answer(option)}
                        >
                          {option === works
                            ? "Nothing wrong here — this works"
                            : renderOption(option)}
                        </button>
                      );
                    })}
                  </div>
                  {attempt?.right && (
                    <Feedback ok title={isIssue(spot) ? confirmTitle : "Good eye."}>
                      {explain(spot)}
                    </Feedback>
                  )}
                  {attempt && !attempt.right && (
                    <Feedback title="Not quite — look again.">
                      <p>{isIssue(spot) ? spot.hint : worksHint}</p>
                    </Feedback>
                  )}
                </>
              )}
            </>
          ) : (
            intro
          )}
        </div>
        <div className="det-tools">
          {revealed ? (
            <p className="small muted">
              Answers revealed. Solve the case yourself to earn the fragment — reset to try again.
            </p>
          ) : (
            <button className="btn quiet" onClick={() => setRevealed(true)}>
              Reveal remaining answers
            </button>
          )}
          <button className="btn quiet" onClick={reset}>
            Reset case
          </button>
        </div>
      </div>
    </div>
  );
}
