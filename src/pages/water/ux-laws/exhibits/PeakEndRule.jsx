// No. 08 Peak-End Rule: sit through two loading screens, one of which lasts longer but ends well,
// rate them, and pick which you'd repeat.
import { useEffect, useState } from "react";
import { Icon } from "../components/icons";
import { CompareVersions, ExperimentFrame, Feedback, InformalNote } from "../components/ui";
import { shuffle } from "../uxLawsData";

// Both waits are identical for 8 s; the short one stalls at 74% and stops, the long one carries on
// for 3 more seconds and finishes smoothly.
const DURATION = { short: 8000, long: 11000 };

function progressAt(kind, ms) {
  if (ms < 5000) return (ms / 5000) * 70;
  if (ms < 8000) return 70 + ((ms - 5000) / 3000) * 4;
  return kind === "short" ? 74 : 74 + ((ms - 8000) / 3000) * 26;
}

function messageAt(kind, ms) {
  if (ms < 2500) return "Preparing your playlist…";
  if (ms < 5000) return "Fetching tracks…";
  if (ms < 8000) return "Still working… this is taking longer than expected.";
  return kind === "long" ? "Picking up speed — adding the finishing touches…" : "";
}

function LoadingScreen({ kind, label, onDone }) {
  const [elapsed, setElapsed] = useState(0);
  const [nags, setNags] = useState(0);
  const done = elapsed >= DURATION[kind];

  useEffect(() => {
    const start = performance.now();
    let frame;
    const tick = () => {
      const ms = performance.now() - start;
      setElapsed(ms);
      if (ms < DURATION[kind]) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [kind]);

  const percent = Math.min(100, done ? (kind === "long" ? 100 : 74) : progressAt(kind, elapsed));
  return (
    <div className="flex flex-col gap-4">
      <span className="lm-placard">{label}</span>
      <div className="lm-progress">
        <div style={{ width: `${percent}%` }} />
      </div>
      <p aria-live="polite" className="min-h-[26px] text-[17px]">
        {done
          ? kind === "long"
            ? "Done — your playlist is ready. Enjoy!"
            : "Done."
          : messageAt(kind, elapsed)}
      </p>
      {done ? (
        <button
          type="button"
          className="lm-btn lm-btn-primary self-start"
          onClick={() => onDone(nags)}
        >
          {kind === "long" && <Icon name="check" size={18} />}
          Continue
        </button>
      ) : (
        <button
          type="button"
          className="lm-btn lm-btn-s self-start"
          onClick={() => setNags((count) => count + 1)}
        >
          Are we there yet?{nags ? ` (${nags})` : ""}
        </button>
      )}
    </div>
  );
}

function WaitExperiment({ onComplete }) {
  const [order, setOrder] = useState(["short", "long"]);
  // -1 intro · 0 first wait · 0.5 rate it · 1 second wait · 1.5 rate it · 2 choose · 3 reveal
  const [step, setStep] = useState(-1);
  const [ratings, setRatings] = useState({}); // kind → 1–5
  const [choice, setChoice] = useState(null);

  const start = () => {
    setOrder(shuffle(["short", "long"]));
    setRatings({});
    setChoice(null);
    setStep(0);
  };
  const reset = () => {
    setStep(-1);
    setRatings({});
    setChoice(null);
  };
  const rate = (kind, value) => {
    setRatings((all) => ({ ...all, [kind]: value }));
    setStep(step === 0.5 ? 1 : 2);
  };
  const waitName = (kind) => `Wait ${order.indexOf(kind) + 1}`;
  const current = order[Math.floor(step)];

  return (
    <ExperimentFrame
      title="sit through two waits"
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">How it works</span>
          <p className="text-[15px] text-ink-soft">
            Two short loading screens. After each, rate how annoying it felt. Then choose which one
            you’d sit through again. Keep this tab open — each wait lasts a few seconds.
          </p>
          {ratings.short !== undefined && (
            <p className="text-[14px]">
              {waitName("short")}: annoyance {ratings.short}/5
            </p>
          )}
          {ratings.long !== undefined && (
            <p className="text-[14px]">
              {waitName("long")}: annoyance {ratings.long}/5
            </p>
          )}
          <InformalNote />
        </>
      }
    >
      {step === -1 && (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[15em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            Two loading screens. Which would you rather repeat?
          </strong>
          <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={start}>
            Start the first wait
          </button>
        </div>
      )}
      {(step === 0 || step === 1) && (
        <LoadingScreen
          key={step}
          kind={current}
          label={`Wait ${step + 1} of 2`}
          onDone={() => setStep(step + 0.5)}
        />
      )}
      {(step === 0.5 || step === 1.5) && (
        <fieldset className="lm-rating">
          <legend>How annoying was wait {Math.ceil(step)}?</legend>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                className="lm-chip min-w-[56px] justify-center"
                onClick={() => rate(current, value)}
              >
                {value}
                {value === 1 ? " · fine" : value === 5 ? " · awful" : ""}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {step === 2 && (
        <div className="flex flex-col gap-3">
          <strong className="font-display text-2xl">
            If you had to sit through one of them again, which would you pick?
          </strong>
          <div className="flex flex-wrap gap-2">
            {order.map((kind, index) => (
              <button
                key={kind}
                type="button"
                className="lm-btn"
                onClick={() => {
                  setChoice(kind);
                  setStep(3);
                  onComplete();
                }}
              >
                Wait {index + 1}
              </button>
            ))}
          </div>
        </div>
      )}
      {step === 3 && choice && (
        <Feedback
          tone="correct"
          kicker="The reveal"
          title={choice === "long" ? "You picked the longer wait." : "You picked the shorter wait."}
        >
          {waitName("long")} lasted 11 seconds; {waitName("short")} lasted 8. They were identical
          for the first 8 seconds — the longer one just kept going and ended smoothly instead of
          stalling.
          {choice === "long"
            ? " Many people prefer it anyway: the ending shaped the memory more than the length did."
            : " Plenty of people do pick the shorter one — the peak-end rule is a tendency, not a certainty."}
          {ratings.short !== undefined &&
            ratings.long !== undefined &&
            ` You rated them ${ratings.short}/5 (short) and ${ratings.long}/5 (long).`}
          <button type="button" className="lm-link ml-2 font-semibold" onClick={start}>
            Try again
          </button>
        </Feedback>
      )}
    </ExperimentFrame>
  );
}

const ONBOARDING_STEPS = ["Name your workspace", "Invite a teammate", "Pick a template"];

/** Three onboarding steps that end flatly, or with a designed ending. */
function Onboarding({ good }) {
  const [step, setStep] = useState(0);
  if (step < ONBOARDING_STEPS.length) {
    return (
      <div className="flex flex-col gap-3">
        <span className="lm-placard">Onboarding · step {step + 1} of 3</span>
        <strong className="font-display text-xl">{ONBOARDING_STEPS[step]}</strong>
        <button
          type="button"
          className="lm-btn lm-btn-ink self-start"
          onClick={() => setStep(step + 1)}
        >
          Next
        </button>
      </div>
    );
  }
  if (good) {
    return (
      <div className="lm-anim-drop flex flex-col gap-3">
        <span className="lm-placard text-signal-text">All set</span>
        <strong className="font-display text-2xl">Your workspace “Field notes” is ready.</strong>
        <p className="text-[15px] text-ink-soft">
          One teammate invited · “Weekly review” template added. Here’s a good first thing to try.
        </p>
        <div className="flex gap-2">
          <button type="button" className="lm-btn lm-btn-primary">
            Write your first note
          </button>
          <button type="button" className="lm-btn lm-btn-quiet" onClick={() => setStep(0)}>
            Replay
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[14px]">Account updated.</p>
      <div className="h-16 bg-plinth" aria-hidden="true" />
      <button type="button" className="lm-btn lm-btn-quiet self-start" onClick={() => setStep(0)}>
        Replay
      </button>
    </div>
  );
}

export function PeakEndRule({ part, onComplete }) {
  if (part === "experiment") return <WaitExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="The last step of onboarding (click through it)"
      badLabel="It just stops"
      goodLabel="A designed ending"
      bad={<Onboarding />}
      good={<Onboarding good />}
      badText="Three steps of effort end in a grey “Account updated.” and an empty dashboard. That flat ending is what people remember."
      goodText="The same three steps, but the ending reflects back what you did and hands you a clear next step. Same effort — a better memory of it."
    />
  );
}
