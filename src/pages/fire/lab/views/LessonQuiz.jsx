import { useState } from "react";
import { Link } from "../../../../components/Link";
import { L } from "../../../../data/fire/lab/content";
import { Note } from "../components/ui";
import { lab } from "../labUtils";
import { useLab } from "../state/LabContext";

const KINDS = ["Recall", "Recognise", "Best fix"];

/** Three questions at the end of a lesson. Two right marks the heuristic as Practised. */
export function LessonQuiz({ id }) {
  const questions = L[id].quiz;
  const { say, passQuickCheck } = useLab();
  const [answers, setAnswers] = useState({}); // question index → option index

  const answered = Object.keys(answers).length;
  const right = Object.entries(answers).filter(([q, o]) => questions[q].a === o).length;
  const finished = answered === questions.length;

  const answer = (q, o) => {
    const next = { ...answers, [q]: o };
    setAnswers(next);
    say(o === questions[q].a ? "Right." : "Not quite.");
    if (Object.keys(next).length === questions.length) {
      const score = Object.entries(next).filter(([k, v]) => questions[k].a === v).length;
      if (score >= 2) passQuickCheck(id, score);
    }
  };

  return (
    <>
      <div className="hl-sec-h">
        <h2>Quick check</h2>
        <span className="hl-caption">
          {answered} of {questions.length} answered{answered ? ` · ${right} right` : ""}
        </span>
      </div>
      <div className="hl-quiz">
        {questions.map((question, q) => {
          const picked = answers[q];
          const isAnswered = picked !== undefined;
          return (
            <fieldset key={question.q} className="hl-q">
              <legend className="vh">
                {KINDS[q]}: {question.q}
              </legend>
              <span className="hl-placard" aria-hidden="true">
                {KINDS[q]}
              </span>
              <b aria-hidden="true">{question.q}</b>
              <div className="hl-opts">
                {question.o.map((option, o) => {
                  let state = "";
                  if (isAnswered && o === question.a) state = "right";
                  else if (isAnswered && o === picked) state = "wrong";
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`choice ${state}`}
                      disabled={isAnswered}
                      aria-pressed={isAnswered ? o === picked : undefined}
                      onClick={() => answer(q, o)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <Note
                  ok={picked === question.a}
                  title={picked === question.a ? "Right." : "Not quite."}
                >
                  {question.e}
                </Note>
              )}
            </fieldset>
          );
        })}
        {finished && (
          <div className="hl-quiz-end">
            <Note
              ok={right >= 2}
              title={
                right >= 2
                  ? `${right} of 3. Marked as Practised.`
                  : `${right} of 3. Try again later.`
              }
            >
              {right >= 2 ? "It will come back in the Recall Drill." : "Retry to reach Practised."}
            </Note>
            <div className="hl-row">
              <button type="button" className="btn ghost" onClick={() => setAnswers({})}>
                Retry the check
              </button>
              <Link to={lab("drill")} className="btn">
                Recall Drill
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
