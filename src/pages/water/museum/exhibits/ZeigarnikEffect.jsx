// No. 09 Zeigarnik Effect: a five-task checklist that gets interrupted at three — do you want to finish?
import { useRef, useState } from "react";
import { Icon } from "../components/icons";
import { CompareVersions, ExperimentFrame, Feedback } from "../components/ui";
import { shuffle } from "../museumData";

const TASKS = [
  "Tap the three circles",
  "Tap 1, 2, 3 in order",
  "Type “huh”",
  "Pick a favourite shape",
  "Set the slider to 50",
];

/** One tiny task. Calls `onDone` once, the first time it's completed. */
function Task({ index, onDone }) {
  const finished = useRef(false);
  const done = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };
  const [circles, setCircles] = useState([]);
  const [numbers] = useState(() => shuffle([1, 2, 3]));
  const [reached, setReached] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [text, setText] = useState("");
  const [slider, setSlider] = useState(20);

  if (index === 0) {
    return (
      <div className="flex gap-4">
        {[0, 1, 2].map((circle) => (
          <button
            key={circle}
            type="button"
            aria-label={`Circle ${circle + 1}`}
            aria-pressed={circles.includes(circle)}
            onClick={() => {
              const next = circles.includes(circle) ? circles : [...circles, circle];
              setCircles(next);
              if (next.length === 3) done();
            }}
            className="lm-circle-btn"
          />
        ))}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div
        className={`flex gap-3 ${shaking ? "lm-anim-shake" : ""}`}
        onAnimationEnd={() => setShaking(false)}
      >
        {numbers.map((number) => (
          <button
            key={number}
            type="button"
            disabled={number <= reached}
            onClick={() => {
              if (number !== reached + 1) return setShaking(true);
              setReached(number);
              if (number === 3) done();
            }}
            className="lm-btn lm-btn-l min-w-[64px] font-mono text-xl"
          >
            {number <= reached ? (
              <Icon name="check" size={18} aria-label={`${number} done`} />
            ) : (
              number
            )}
          </button>
        ))}
      </div>
    );
  }
  if (index === 2) {
    const isHuh = (value) => value.trim().toLowerCase() === "huh";
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (isHuh(text)) done();
        }}
        className="flex max-w-sm gap-2"
      >
        <label htmlFor="lm-zeigarnik-huh" className="vh">
          Type huh
        </label>
        <input
          id="lm-zeigarnik-huh"
          className="lm-field"
          value={text}
          autoFocus
          onChange={(event) => {
            setText(event.target.value);
            if (isHuh(event.target.value)) done();
          }}
          placeholder="huh"
          autoComplete="off"
        />
      </form>
    );
  }
  if (index === 3) {
    return (
      <div className="flex gap-3">
        {["●", "■", "▲"].map((shape) => (
          <button
            key={shape}
            type="button"
            className="lm-btn lm-btn-l min-w-[64px] text-2xl"
            onClick={done}
          >
            {shape}
          </button>
        ))}
      </div>
    );
  }
  return (
    <label className="flex max-w-sm flex-col gap-2 text-[15px] font-semibold">
      Slider: <span className="font-mono text-2xl">{slider}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={slider}
        onChange={(event) => {
          const value = Number(event.target.value);
          setSlider(value);
          if (Math.abs(value - 50) <= 1) done();
        }}
        className="lm-range"
      />
    </label>
  );
}

const urgeLabel = (value) =>
  value < 25
    ? "Not at all"
    : value < 50
      ? "A little"
      : value < 75
        ? "Quite a bit"
        : "It’s bugging me";

function ChecklistExperiment({ onComplete }) {
  const [done, setDone] = useState([]); // task indexes finished
  const [phase, setPhase] = useState("idle"); // idle → tasks → interrupted → tasks|left → finished
  const [urge, setUrge] = useState(50);
  const current = done.length;

  const finishTask = () => {
    const next = [...done, current];
    setDone(next);
    if (next.length === 3 && phase === "tasks") setPhase("interrupted");
    else if (next.length === TASKS.length) {
      setPhase("finished");
      onComplete();
    }
  };
  const reset = () => {
    setDone([]);
    setPhase("idle");
    setUrge(50);
  };

  return (
    <ExperimentFrame
      title="finish the checklist"
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">
            Your checklist · {done.length} of {TASKS.length}
          </span>
          <ol className="lm-checklist">
            {TASKS.map((task, index) => (
              <li key={task} className={done.includes(index) ? "done" : ""}>
                <Icon
                  name={done.includes(index) ? "check" : "circle"}
                  size={18}
                  aria-label={done.includes(index) ? "done" : "not done"}
                />
                <span>{task}</span>
              </li>
            ))}
          </ol>
          <div className="lm-progress-thin">
            <div style={{ width: `${(done.length / TASKS.length) * 100}%` }} />
          </div>
        </>
      }
    >
      {phase === "idle" && (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[15em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            Five tiny tasks. Each takes a couple of seconds.
          </strong>
          <button
            type="button"
            className="lm-btn lm-btn-primary lm-btn-l"
            onClick={() => setPhase("tasks")}
          >
            Start the checklist
          </button>
        </div>
      )}
      {phase === "tasks" && current < TASKS.length && (
        <div key={current} className="lm-anim-drop flex flex-col gap-4">
          <span className="lm-placard">
            Task {current + 1} of {TASKS.length}
          </span>
          <strong className="font-display text-[clamp(24px,3vw,32px)]">{TASKS[current]}</strong>
          <Task index={current} onDone={finishTask} />
        </div>
      )}
      {phase === "interrupted" && (
        <div className="lm-anim-drop flex flex-col gap-4">
          <span className="lm-placard text-signal-text">Interrupted</span>
          <strong className="font-display text-[clamp(24px,3vw,32px)] leading-tight">
            Sorry — we stopped you at 3 of 5.
          </strong>
          <label className="flex max-w-md flex-col gap-2 text-[15px] font-semibold">
            Be honest: how much do you want to finish those last two?{" "}
            <span className="font-mono">{urgeLabel(urge)}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={urge}
              onChange={(event) => setUrge(Number(event.target.value))}
              className="lm-range"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="lm-btn lm-btn-primary"
              onClick={() => setPhase("tasks")}
            >
              Finish the checklist
            </button>
            <button
              type="button"
              className="lm-btn"
              onClick={() => {
                setPhase("left");
                onComplete();
              }}
            >
              Leave it unfinished
            </button>
          </div>
        </div>
      )}
      {phase === "left" && (
        <Feedback
          tone="neutral"
          kicker="What you just felt"
          title={urge >= 50 ? "That little tug is the point" : "You walked away calmly"}
        >
          {urge >= 50
            ? "Even trivial tasks create a pull to finish once started."
            : "Not everyone feels it, and that’s worth knowing."}{" "}
          The well-supported part of this idea is the urge to resume an interrupted task.
          Zeigarnik’s original claim — that we remember unfinished tasks better — hasn’t replicated
          reliably.
          <button
            type="button"
            className="lm-link ml-2 font-semibold"
            onClick={() => setPhase("tasks")}
          >
            Finish it after all
          </button>
        </Feedback>
      )}
      {phase === "finished" && (
        <Feedback
          tone="correct"
          kicker="What you just felt"
          title="Done — and it felt good to close it out"
        >
          You came back to finish{" "}
          {urge >= 50 ? "and said it was bugging you" : "even though you said you didn’t mind"}.
          That pull to resume interrupted tasks is what progress bars and “3 of 5 steps” lean on —
          so use it honestly. The memory version of the effect is shakier than the motivation one.
        </Feedback>
      )}
    </ExperimentFrame>
  );
}

const PROFILE_STEPS = [
  "Add a photo",
  "Write a short bio",
  "Connect your calendar",
  "Choose notifications",
];

/** A profile setup checklist, with or without visible progress. */
function ProfileSetup({ good }) {
  const [checked, setChecked] = useState(["Add a photo"]);
  const percent = Math.round((checked.length / PROFILE_STEPS.length) * 100);
  return (
    <div className="flex flex-col gap-3">
      <strong className="font-display text-xl">Set up your profile</strong>
      {good && (
        <div className="flex flex-col gap-1">
          <span className="text-[14px] font-semibold">
            {checked.length} of {PROFILE_STEPS.length} done · {percent}%
          </span>
          <div className="lm-progress-thin">
            <div style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}
      <ul className="flex flex-col gap-1">
        {PROFILE_STEPS.map((step) => (
          <li key={step}>
            <label className="flex min-h-[44px] items-center gap-3 text-[15px]">
              <input
                type="checkbox"
                className="lm-checkbox"
                checked={checked.includes(step)}
                onChange={() =>
                  setChecked((list) =>
                    list.includes(step) ? list.filter((item) => item !== step) : [...list, step],
                  )
                }
              />
              {step}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ZeigarnikEffect({ part, onComplete }) {
  if (part === "experiment") return <ChecklistExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="Profile setup"
      badLabel="No sense of progress"
      goodLabel="Progress you can see"
      bad={<ProfileSetup />}
      good={<ProfileSetup good />}
      badText="Four loose checkboxes. Nothing tells you how close you are, so there’s little reason to come back to the rest."
      goodText="“1 of 4 done” and a bar make the unfinished part visible. Ticking items moves the bar — an honest nudge to finish, not a fake one."
    />
  );
}
