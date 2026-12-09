// A trade-off challenge as a story: timed steps, a segmented bar, pause, and a verdict.
// Rendered inside the map panel; the story itself is a modal dialog.
import { useEffect, useRef, useState } from "react";
import { Link } from "../components/Link";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { CONCEPTS_BY_ID, TENSIONS, countResolved } from "../data/knowledgeMap";
import { setScrollLock } from "./motion";

const VERDICTS = {
  best: "Balanced.",
  partial: "Half the problem solved.",
  poor: "One discipline wins, another loses.",
};
const STEPS = 4;
const CHOOSE = 2;

// Reading time for a timed step: 60ms a character, at least 5 seconds.
const readingMs = (text) => Math.max(5000, text.length * 60);

export function TensionStory({ tension, setSel, answers, setAnswers }) {
  const reduceMotion = usePrefersReducedMotion();
  const dialog = useRef(null);
  const opener = useRef(null);
  const content = useRef(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [shownId, setShownId] = useState(tension.id);
  if (shownId !== tension.id) {
    setShownId(tension.id);
    setStep(0);
  }

  const index = TENSIONS.indexOf(tension);
  const next = TENSIONS[(index + 1) % TENSIONS.length];
  const answerIndex = answers[tension.id];
  const answer = tension.options[answerIndex];
  const concepts = [CONCEPTS_BY_ID[tension.a], CONCEPTS_BY_ID[tension.b]];
  const resolved = countResolved(answers);
  // The choice and the verdict wait for the reader; reduced motion never advances by itself.
  const timed = step < CHOOSE && !reduceMotion;

  const open = () => {
    if (!dialog.current.open) dialog.current.showModal();
    setScrollLock(true);
  };

  useEffect(() => {
    open();
    return () => setScrollLock(false);
  }, [tension.id]);

  // Move to the verdict when it appears, and never let focus fall out of the story when a
  // control it was on (such as Pause) goes away.
  useEffect(() => {
    if (!dialog.current.open) return;
    if (step === STEPS - 1 || !dialog.current.contains(document.activeElement))
      content.current.focus();
  }, [step]);

  const go = (to) => setStep(Math.max(0, Math.min(STEPS - 1, to)));
  const last = answer ? STEPS - 1 : CHOOSE;

  return (
    <>
      <h3>{tension.title}</h3>
      <p className="small muted">{`${resolved} of ${TENSIONS.length} trade-offs resolved.`}</p>
      <div className="km-tnav">
        <button
          type="button"
          className="btn"
          ref={opener}
          onClick={() => {
            setStep(0);
            open();
          }}
        >
          Open the challenge
        </button>
        <button type="button" className="btn quiet" onClick={() => setSel(null)}>
          Back to overview
        </button>
      </div>

      <dialog
        ref={dialog}
        className="v2-story"
        data-element={concepts[1].el}
        aria-labelledby="v2-story-h"
        data-lenis-prevent
        onClose={() => {
          setScrollLock(false);
          opener.current?.focus();
        }}
      >
        <div className="v2-bar" aria-hidden="true">
          {Array.from({ length: STEPS }, (_, i) => (
            <span key={`${tension.id}-${i}`} className={i < step ? "done" : ""}>
              {i === step && (
                <i
                  className={timed ? "run" : ""}
                  style={
                    timed
                      ? {
                          animationDuration: `${readingMs(step ? tension.scenario : tension.summary)}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }
                      : undefined
                  }
                  onAnimationEnd={() => go(step + 1)}
                />
              )}
            </span>
          ))}
        </div>

        <div className="v2-story-top">
          <p className="small">
            {`Trade-off ${index + 1} of ${TENSIONS.length} · ${resolved} resolved`}
          </p>
          {!reduceMotion && step < CHOOSE && (
            <button type="button" className="v2-chip" onClick={() => setPaused(!paused)}>
              {paused ? "Play" : "Pause"}
            </button>
          )}
          <button type="button" className="v2-chip" onClick={() => dialog.current.close()}>
            Close
          </button>
        </div>

        <h2 id="v2-story-h">{tension.title}</h2>
        <p className="vh">{`Step ${step + 1} of ${STEPS}`}</p>

        <div className="v2-step" aria-live="polite" ref={content} tabIndex={-1}>
          {step === 0 && (
            <>
              <p className="v2-versus">
                {concepts[0].name} <span>versus</span> {concepts[1].name}
              </p>
              <p className="v2-big">{tension.summary}</p>
            </>
          )}
          {step === 1 && <p className="v2-big">{tension.scenario}</p>}
          {step === CHOOSE && (
            <div role="group" aria-label={tension.scenario}>
              <p>{tension.scenario}</p>
              {tension.options.map((option, i) => (
                <button
                  type="button"
                  className="v2-option"
                  key={option.label}
                  aria-pressed={answerIndex === i}
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, [tension.id]: i }));
                    setStep(STEPS - 1);
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
          {step === STEPS - 1 && answer && (
            <div className="v2-verdict">
              <p className="v2-big">{VERDICTS[answer.grade]}</p>
              <p>
                <b>{answer.label}</b>
              </p>
              <p>{answer.why}</p>
              {answer.grade !== "best" && (
                <button type="button" className="v2-chip" onClick={() => go(CHOOSE)}>
                  Try another option
                </button>
              )}
              <ul className="v2-more">
                {concepts.map((concept) => (
                  <li key={concept.id}>
                    <Link to={concept.el}>{`Read more: ${concept.name}`}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="v2-story-nav">
          <button
            type="button"
            className="v2-chip"
            disabled={step === 0}
            onClick={() => go(step - 1)}
          >
            Back
          </button>
          {step < last ? (
            <button type="button" className="v2-chip" onClick={() => go(step + 1)}>
              Next
            </button>
          ) : (
            <button
              type="button"
              className="v2-chip"
              onClick={() => setSel({ kind: "tension", id: next.id })}
            >
              Next trade-off
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
