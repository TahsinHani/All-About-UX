// No. 06 Doherty Threshold: feel response delays, then guess which of three hidden delays felt instant.
import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icons";
import { CompareVersions, ExperimentFrame, Feedback, InformalNote, Switch } from "../components/ui";
import { shuffle } from "../uxLawsData";

/** setTimeout that is cleared automatically when the component unmounts. */
function useLater() {
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (callback, ms) => {
    timers.current.push(setTimeout(callback, ms));
  };
}

/** A like button whose count goes up `delay` ms after a tap; optionally shows a spinner meanwhile. */
function LikeButton({ delay, label, feedback, onTap }) {
  const [likes, setLikes] = useState(12);
  const [pending, setPending] = useState(0);
  const later = useLater();
  const tap = () => {
    onTap?.();
    setPending((count) => count + 1);
    later(() => {
      setLikes((count) => count + 1);
      setPending((count) => count - 1);
    }, delay);
  };
  const waiting = feedback && pending > 0;
  return (
    <button
      type="button"
      onClick={tap}
      aria-label={`${label}: like, ${likes} likes`}
      className={`lm-like ${waiting ? "waiting" : ""}`}
    >
      <Icon name={waiting ? "loader" : "heart"} size={20} className={waiting ? "lm-spin" : ""} />
      <span className="font-mono">{likes}</span>
      <span className="lm-placard">{label}</span>
    </button>
  );
}

const DELAYS = [80, 400, 1200];
const NAMES = ["A", "B", "C"];

function DelayExperiment({ onComplete }) {
  const [delay, setDelay] = useState(400);
  const [feedback, setFeedback] = useState(false);
  const [round, setRound] = useState(0);
  const [hidden, setHidden] = useState(() => shuffle(DELAYS));
  const [taps, setTaps] = useState([0, 0, 0]);
  const [instant, setInstant] = useState(null);
  const [sluggish, setSluggish] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const readyToGuess = taps.every((count) => count >= 2);
  const fastest = hidden.indexOf(Math.min(...hidden));
  const slowest = hidden.indexOf(Math.max(...hidden));
  const guessedRight = instant === fastest && sluggish === slowest;

  const reveal = () => {
    setRevealed(true);
    onComplete();
  };
  const reset = () => {
    setRound((count) => count + 1);
    setHidden(shuffle(DELAYS));
    setTaps([0, 0, 0]);
    setInstant(null);
    setSluggish(null);
    setRevealed(false);
    setDelay(400);
    setFeedback(false);
  };

  const guessRow = (legend, picked, pick) => (
    <fieldset className="lm-guess" disabled={!readyToGuess}>
      <legend>{legend}</legend>
      {NAMES.map((name, index) => (
        <button
          key={name}
          type="button"
          className="lm-chip"
          aria-pressed={picked === index}
          onClick={() => pick(index)}
        >
          {name}
        </button>
      ))}
    </fieldset>
  );

  return (
    <ExperimentFrame
      title="feel the delay"
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">Part 1 · set the delay yourself</span>
          <label className="flex flex-col gap-1 text-[14px] font-semibold">
            Response time: <span className="font-mono text-xl">{delay} ms</span>
            <input
              type="range"
              min={0}
              max={2000}
              step={50}
              value={delay}
              onChange={(event) => setDelay(Number(event.target.value))}
              className="lm-range"
            />
          </label>
          <Switch checked={feedback} onChange={setFeedback}>
            Show instant feedback while waiting
          </Switch>
          <LikeButton
            key={`try-${delay}-${feedback}`}
            delay={delay}
            label="Try"
            feedback={feedback}
          />
          <p className="text-[14px] text-ink-soft">
            Somewhere around 400 ms the button stops feeling like it’s part of your hand. Turn on
            feedback and slow responses feel far less broken.
          </p>
          <InformalNote />
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <span className="lm-placard">Part 2 · blind test</span>
        <strong className="font-display text-[clamp(22px,2.6vw,30px)] leading-tight">
          Three like buttons, three hidden response times. Tap each one a few times.
        </strong>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        {hidden.map((ms, index) => (
          <LikeButton
            key={`${round}-${index}`}
            delay={ms}
            label={NAMES[index]}
            feedback={false}
            onTap={() =>
              setTaps((list) => list.map((count, i) => (i === index ? count + 1 : count)))
            }
          />
        ))}
      </div>
      {revealed ? (
        <Feedback
          tone={guessedRight ? "correct" : "neutral"}
          kicker="The reveal"
          title={guessedRight ? "Your fingers knew." : "Close — delays are sneaky."}
        >
          {hidden.map((ms, index) => `${NAMES[index]}: ${ms} ms`).join(" · ")}. Most people feel 80
          ms as instant and 1.2 s as broken; 400 ms sits right on the edge — which is roughly where
          Doherty and Thadani drew their line in 1982.
          <button type="button" className="lm-link ml-2 font-semibold" onClick={reset}>
            Shuffle and try again
          </button>
        </Feedback>
      ) : (
        <div className="flex flex-col gap-3">
          {guessRow(
            readyToGuess ? "Which felt instant?" : "Tap each button at least twice first.",
            instant,
            setInstant,
          )}
          {guessRow("Which felt sluggish?", sluggish, setSluggish)}
          <button
            type="button"
            className="lm-btn lm-btn-primary self-start"
            disabled={instant === null || sluggish === null}
            onClick={reveal}
          >
            Reveal the delays
          </button>
        </div>
      )}
    </ExperimentFrame>
  );
}

/** A note's Save button: silent for 1.6 s, or with instant "Saving…" and "Saved" feedback. */
function SaveNote({ honest }) {
  const [state, setState] = useState("idle"); // idle → saving → saved → idle
  const [presses, setPresses] = useState(0);
  const later = useLater();
  const save = () => {
    setPresses((count) => count + 1);
    if (state === "saving") return;
    setState("saving");
    later(() => {
      setState("saved");
      later(() => setState("idle"), 1800);
    }, 1600);
  };
  return (
    <div className="flex flex-col gap-3">
      <textarea
        className="lm-field h-24 py-3"
        defaultValue="Draft: notes from Tuesday's research session…"
        aria-label="Note"
      />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={save}
          className={`lm-btn ${honest && state === "saving" ? "lm-btn-ink" : "lm-btn-primary"}`}
          aria-busy={state === "saving"}
        >
          {honest && state === "saving" ? (
            <>
              <Icon name="loader" size={18} className="lm-spin" />
              Saving…
            </>
          ) : honest && state === "saved" ? (
            <>
              <Icon name="check" size={18} />
              Saved
            </>
          ) : (
            "Save"
          )}
        </button>
        <span className="lm-caption" role="status">
          {presses > 1 && !honest ? `You pressed Save ${presses} times.` : ""}
        </span>
      </div>
    </div>
  );
}

export function DohertyThreshold({ part, onComplete }) {
  if (part === "experiment") return <DelayExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="Saving a note (the save takes 1.6 s)"
      badLabel="Silent"
      goodLabel="Instant feedback"
      bad={<SaveNote />}
      good={<SaveNote honest />}
      badText="Nothing happens for 1.6 seconds. Did it work? Most people press again — which, in real products, can mean double submissions."
      goodText="The save takes just as long, but the button responds instantly, says what it’s doing and confirms when it’s done. Same speed, very different feel."
    />
  );
}
