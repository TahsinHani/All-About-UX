import { useRef, useState } from "react";
import { useProgress } from "../../app/progress/useProgress";
import { Arrow, Feedback, Meter } from "../ui";

/**
 * One scenario at a time: pick an option, read the explanation, move on.
 * Finishing every scenario completes the fragment and shows a review.
 *
 * @param {Array}  questions  [{ scene, snippet?, visual?, visualLabel?, prompt?, options: [{ id, label, tag? }],
 *                            answer, why, note?, closer?, review? }]
 *                            `answer` is the id of the best option. `tag` is a short label shown
 *                            before the option text. `note` is an extra line shown after answering.
 *                            `visual` is an illustration; `visualLabel` is its text alternative.
 *                            `closer` replaces the "Closer to: …" title after a wrong answer, and
 *                            `review` replaces the answer text on the results screen.
 * @param {string} fragment   Progress fragment id.
 * @param {string} idPrefix   Unique prefix for element ids.
 * @param {string} prompt     Default question shown under each scenario.
 * @param {string} counter    Word for one step, e.g. "Scenario" or "Question".
 * @param {Function} result   (score, total) → heading of the results screen.
 * @param {Function} verdict  (score, total) → summary sentence for the results screen.
 * @param {Function} onAnswer (answers) → called whenever the answers change (optional).
 */
export function ScenarioQuiz({
  questions,
  fragment,
  idPrefix,
  prompt,
  counter = "Scenario",
  result = defaultResult,
  verdict = defaultVerdict,
  onAnswer,
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() => questions.map(() => null));
  const { complete } = useProgress();
  const headingRef = useRef(null);

  const finished = step >= questions.length;
  const score = answers.filter((answer, index) => answer === questions[index].answer).length;
  const optionLabel = (question, id) => question.options.find((option) => option.id === id)?.label;
  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());

  const updateAnswers = (nextAnswers) => {
    setAnswers(nextAnswers);
    onAnswer?.(nextAnswers);
  };

  const pick = (choice) =>
    updateAnswers(answers.map((answer, index) => (index === step ? choice : answer)));

  const next = () => {
    const nextStep = step + 1;
    setStep(nextStep);
    if (nextStep >= questions.length) complete(fragment);
    focusHeading();
  };

  if (finished) {
    return (
      <div className="panel quiz">
        <h4 ref={headingRef} tabIndex={-1}>
          {result(score, questions.length)}
        </h4>
        <p className="muted">{verdict(score, questions.length)}</p>
        <ol className="review">
          {questions.map((question, index) => {
            const right = answers[index] === question.answer;
            return (
              <li key={index} className={right ? "ok" : "miss"}>
                <span>{question.scene}</span>
                <span className="small">
                  <b>{right ? "Correct" : "Answer"}:</b>{" "}
                  {question.review ?? optionLabel(question, question.answer)}
                </span>
              </li>
            );
          })}
        </ol>
        <button
          className="btn"
          onClick={() => {
            setStep(0);
            updateAnswers(questions.map(() => null));
            focusHeading();
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  const question = questions[step];
  const answer = answers[step];
  const answered = answer !== null;
  const right = answer === question.answer;
  const headingId = `${idPrefix}-q`;

  return (
    <div className="panel quiz">
      <div className="quiz-top">
        <span className="small muted">{`${counter} ${step + 1} of ${questions.length}`}</span>
        <Meter value={step / questions.length} style={{ flex: 1 }} aria-hidden="true" />
      </div>
      <h4 ref={headingRef} tabIndex={-1} id={headingId}>
        {question.scene}
      </h4>
      {question.visual && (
        <div className="quiz-visual" role="img" aria-label={question.visualLabel}>
          {question.visual}
        </div>
      )}
      {question.snippet && (
        <div className="snippet" aria-hidden="true">
          {question.snippet}
        </div>
      )}
      <p className="small muted">{question.prompt ?? prompt}</p>
      <div className="choices" role="group" aria-labelledby={headingId}>
        {question.options.map((option) => {
          const isAnswer = option.id === question.answer;
          const state = !answered ? "" : isAnswer ? "right" : option.id === answer ? "wrong" : "";
          return (
            <button
              key={option.id}
              className={`choice ${state}`}
              disabled={answered}
              onClick={() => pick(option.id)}
            >
              {option.tag && <span className="num">{option.tag}</span>}
              {option.label}
              {answered && isAnswer && <span className="vh"> (correct answer)</span>}
              {answered && option.id === answer && !isAnswer && (
                <span className="vh"> (your answer)</span>
              )}
            </button>
          );
        })}
      </div>
      {answered && (
        <Feedback
          ok={right}
          role="status"
          title={
            right
              ? "Correct."
              : (question.closer ?? `Closer to: ${optionLabel(question, question.answer)}.`)
          }
        >
          <p>{question.why}</p>
          {question.note && <p className="small muted">{question.note}</p>}
        </Feedback>
      )}
      <div className="quiz-nav">
        <button className="btn" disabled={!answered} aria-disabled={!answered} onClick={next}>
          {step === questions.length - 1 ? "See results" : `Next ${counter.toLowerCase()}`}{" "}
          <Arrow />
        </button>
      </div>
    </div>
  );
}

function defaultResult(score, total) {
  return `You got ${score} of ${total}.`;
}

function defaultVerdict(score, total) {
  if (score === total) return "Flawless.";
  if (score >= total * 0.6) return "Strong instincts. Review the ones you missed below.";
  return "These ideas overlap, and that’s normal. Review each answer below, then try again.";
}
