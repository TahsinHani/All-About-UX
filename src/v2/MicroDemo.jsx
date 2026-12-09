// Small live demos for the concept cards. Each one works by keyboard and announces its result.
import { useEffect, useRef, useState } from "react";

const now = () => performance.now();

function Result({ children }) {
  return (
    <p className="v2-result" role="status">
      {children}
    </p>
  );
}

function Choose({ demo }) {
  const [picked, setPicked] = useState(null);
  return (
    <>
      <div className="v2-row">
        {demo.options.map((option, i) => (
          <button
            type="button"
            key={i}
            className={`v2-chip ${option.look ? `is-${option.look}` : ""}`}
            aria-pressed={picked === i}
            aria-label={option.name}
            onClick={() => setPicked(i)}
          >
            {option.text}
          </button>
        ))}
      </div>
      <Result>
        {picked !== null &&
          (picked === demo.best ? `Yes. ${demo.right}` : `Not quite. ${demo.wrong}`)}
      </Result>
    </>
  );
}

const ART = {
  gestalt: (on) => (
    <div className={`v2-dots ${on ? "split" : ""}`} aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <i key={i} />
      ))}
    </div>
  ),
  load: (on) => (
    <div className="v2-clutter">
      {!on && <span>FLASH SALE</span>}
      {!on && <span>Join our club!</span>}
      <b>Price: 24.00</b>
      {!on && <span>NEW · HOT · TRENDING</span>}
      {!on && <span>Chat with us</span>}
    </div>
  ),
  chunks: (on) => <p className="v2-number">{on ? "491 555 0173" : "4915550173"}</p>,
  recall: (on) =>
    on ? (
      <div className="v2-row">
        {["Left", "Centre", "Right"].map((name) => (
          <label className="v2-chip" key={name}>
            <input type="radio" name="v2-align" /> {name}
          </label>
        ))}
      </div>
    ) : (
      <input className="v2-input" aria-label="Alignment command" placeholder="Type a command" />
    ),
  guard: (on) => (
    <input
      key={String(on)}
      className="v2-input"
      aria-label="Quantity"
      inputMode="numeric"
      placeholder="Quantity"
      onInput={(event) => {
        if (on) event.target.value = event.target.value.replace(/\D/g, "");
      }}
    />
  ),
  targets: (on) => (
    <div className={`v2-stars ${on ? "big" : ""}`}>
      {[1, 2, 3].map((n) => (
        <button type="button" key={n} aria-label={`Star ${n}`}>
          ★
        </button>
      ))}
    </div>
  ),
};

function Toggle({ demo }) {
  const [on, setOn] = useState(false);
  return (
    <>
      <div className="v2-stage">{ART[demo.art](on)}</div>
      <button type="button" className="v2-chip" aria-pressed={on} onClick={() => setOn(!on)}>
        {demo.label}
      </button>
      <Result>{on ? demo.on : demo.off}</Result>
    </>
  );
}

function Memory({ demo }) {
  const [phase, setPhase] = useState("start");
  const [answer, setAnswer] = useState("");
  const input = useRef(null);
  useEffect(() => {
    if (phase === "recall") input.current?.focus({ preventScroll: true });
    if (phase !== "show") return;
    const timer = setTimeout(() => setPhase("recall"), 2500);
    return () => clearTimeout(timer);
  }, [phase]);
  return (
    <>
      {phase === "show" && (
        <p className="v2-number" role="status">
          {demo.code.split("").join(" ")}
        </p>
      )}
      {phase === "recall" && (
        <form
          className="v2-row"
          onSubmit={(event) => {
            event.preventDefault();
            setPhase("done");
          }}
        >
          <input
            ref={input}
            className="v2-input"
            aria-label="The code you saw"
            inputMode="numeric"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
          />
          <button type="submit" className="v2-chip">
            Check
          </button>
        </form>
      )}
      {(phase === "start" || phase === "done") && (
        <button
          type="button"
          className="v2-chip"
          onClick={() => {
            setAnswer("");
            setPhase("show");
          }}
        >
          {phase === "start" ? "Show the code" : "Try again"}
        </button>
      )}
      <Result>
        {phase === "done" &&
          (answer.replace(/\s/g, "") === demo.code
            ? "You held all six. Now imagine doing it while reading something else."
            : `It was ${demo.code}. Six digits is already enough to slip.`)}
      </Result>
    </>
  );
}

const HICK_SETS = [
  ["Save", "Close"],
  ["Share", "Close", "Save", "Print"],
  ["Share", "Copy", "Close", "Move", "Print", "Save", "Export", "Rename"],
];

function Hick() {
  const [round, setRound] = useState(-1);
  const [times, setTimes] = useState([]);
  const started = useRef(0);
  const running = round >= 0 && round < HICK_SETS.length;
  const next = (value) => {
    started.current = now();
    setRound(value);
  };
  return (
    <>
      {running ? (
        <div className="v2-row">
          {HICK_SETS[round].map((word) => (
            <button
              type="button"
              className="v2-chip"
              key={`${round}-${word}`}
              onClick={() => {
                if (word !== "Save") return;
                setTimes([...times, Math.round(now() - started.current)]);
                next(round + 1);
              }}
            >
              {word}
            </button>
          ))}
        </div>
      ) : (
        <button
          type="button"
          className="v2-chip"
          onClick={() => {
            setTimes([]);
            next(0);
          }}
        >
          {round < 0 ? "Start" : "Try again"}
        </button>
      )}
      <Result>
        {times.map((ms, i) => `${HICK_SETS[i].length} choices: ${ms} ms`).join(" · ")}
        {times.length === 3 && ". Three taps are a feel for the law, not a measurement of it."}
      </Result>
    </>
  );
}

const FITTS_SPOTS = [
  { left: 4, top: 50, size: 56 },
  { left: 88, top: 20, size: 56 },
  { left: 45, top: 72, size: 24 },
  { left: 6, top: 12, size: 24 },
];

function Fitts() {
  const [step, setStep] = useState(0);
  const [message, setMessage] = useState("");
  const started = useRef(0);
  const spot = FITTS_SPOTS[step % FITTS_SPOTS.length];
  return (
    <>
      <div className="v2-field">
        <button
          type="button"
          className="v2-target"
          aria-label="Target"
          style={{
            left: `${spot.left}%`,
            top: `${spot.top}%`,
            width: spot.size,
            height: spot.size,
          }}
          onClick={(event) => {
            // Keyboard presses have no pointer travel, so there is no time to report.
            const byKeyboard = event.detail === 0;
            if (byKeyboard) setMessage("Hit. Use a mouse or finger to compare times.");
            else if (started.current)
              setMessage(`${spot.size}px target: ${Math.round(now() - started.current)} ms`);
            started.current = byKeyboard ? 0 : now();
            setStep(step + 1);
          }}
        />
      </div>
      <Result>{message}</Result>
    </>
  );
}

function Status() {
  const [shown, setShown] = useState(false);
  const [progress, setProgress] = useState(null);
  const busy = progress !== null && progress < 100;
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setProgress((value) => value + 10), 300);
    return () => clearTimeout(timer);
  }, [busy, progress]);
  return (
    <>
      <div className="v2-row">
        <button type="button" className="v2-chip" onClick={() => !busy && setProgress(0)}>
          Upload
        </button>
        <label className="v2-chip">
          <input type="checkbox" checked={shown} onChange={() => setShown(!shown)} /> Show progress
        </label>
      </div>
      {shown && <progress max="100" value={progress ?? 0} aria-label="Upload progress" />}
      {/* Without the progress bar nothing is said until the end: that silence is the point. */}
      <Result>{progress === 100 ? "Uploaded." : shown && busy ? "Uploading…" : ""}</Result>
    </>
  );
}

const TYPES = {
  choose: Choose,
  toggle: Toggle,
  memory: Memory,
  hick: Hick,
  fitts: Fitts,
  status: Status,
};

export function MicroDemo({ demo }) {
  const Demo = TYPES[demo.type];
  return (
    <div className="v2-demo">
      <p className="v2-prompt">{demo.prompt}</p>
      <Demo demo={demo} />
    </div>
  );
}
