// 01 · Visibility of System Status: the same upload with four kinds of feedback.
import { useEffect, useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { MockHeading, Spinner } from "../specimens/parts";
import { useLab } from "../state/LabContext";
import { focusIn, useTimers } from "../useTimers";

const MODES = [
  ["none", "No feedback"],
  ["spin", "Spinner only"],
  ["bar", "Progress bar"],
  ["done", "Progress + done message"],
];
const ANSWERS = ["Not sure", "Fairly sure", "Certain"];
const DURATION = 4500;

export function UploadExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("none");
  const [run, setRun] = useState(null); // { t0 } while an upload is shown
  const [progress, setProgress] = useState(0);
  const [asking, setAsking] = useState(false);
  const [results, setResults] = useState({}); // mode → { answer, presses }
  const [notice, setNotice] = useState("");
  const presses = useRef(0);
  const frame = useRef(0);
  const sideRef = useRef(null);
  const { later, clear } = useTimers();

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const reset = () => {
    cancelAnimationFrame(frame.current);
    clear();
    setResults({});
    setRun(null);
    setAsking(false);
    setNotice("");
    setMode("none");
  };

  const pressUpload = () => {
    // While a run is on screen, extra presses are only counted (they matter in "No feedback").
    if (run) {
      if (progress < 1) presses.current += 1;
      return;
    }
    presses.current = 1;
    setNotice("");
    const t0 = performance.now();
    setRun({ t0 });
    setProgress(0);
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / DURATION);
      setProgress(p);
      if (p < 1) frame.current = requestAnimationFrame(tick);
      else
        later(() => {
          setAsking(true);
          focusIn(sideRef, ".choice");
        }, 600);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const answer = (choice) => {
    const next = { ...results, [mode]: { answer: choice, presses: presses.current } };
    setResults(next);
    setNotice(
      mode === "none" && presses.current > 1
        ? `You pressed Upload ${presses.current} times. Without protection, a real system might have uploaded the file ${presses.current} times.`
        : "",
    );
    setRun(null);
    setAsking(false);
    const nextMode = MODES.find(([id]) => !next[id]);
    if (nextMode) setMode(nextMode[0]);
    if (Object.keys(next).length === MODES.length) {
      finishExperiment(hid);
      say("Experiment complete.");
    }
  };

  const count = Object.keys(results).length;
  const active = run && progress < 1;
  const showsBar = (mode === "bar" || mode === "done") && run;
  const percent = Math.round(progress * 100);
  let label = "Upload";
  if (mode === "spin" && active)
    label = (
      <>
        <Spinner light /> Uploading
      </>
    );
  if (showsBar) label = active ? "Uploading…" : mode === "done" ? "Upload another" : "Upload";
  const locked = (mode === "spin" || showsBar) && active;

  return (
    <ExperimentFrame
      number="01"
      name="Simulated upload"
      onReset={reset}
      switcher={
        <ModeSwitch
          modes={MODES}
          mode={mode}
          done={results}
          disabled={Boolean(run)}
          label="Feedback style"
          onChange={(id) => {
            setMode(id);
            setAsking(false);
            setRun(null);
            setNotice("");
          }}
        />
      }
      screen={
        <div className="hl-m">
          <div className="hl-m-pad hl-m-stack">
            <MockHeading>Upload a file</MockHeading>
            <span className="hl-m-in hl-m-line">
              <span>quarterly-report.pdf</span>
              <span>24 MB</span>
            </span>
            <div style={{ minHeight: 46 }} aria-live="polite">
              {mode === "spin" && active && (
                <small className="hl-m-row">
                  <Spinner /> Uploading…
                </small>
              )}
              {showsBar && (
                <>
                  <span className="hl-m-bar">
                    <i style={{ width: `${percent}%` }} />
                  </span>
                  <small className="hl-m-line" style={{ marginTop: 4 }}>
                    <span>{percent}%</span>
                    <span>
                      {active
                        ? `About ${Math.ceil(((1 - progress) * DURATION) / 1000)} s left`
                        : ""}
                    </span>
                  </small>
                </>
              )}
              {mode === "done" && run && !active && (
                <span className="hl-m-ok" style={{ marginTop: 10 }}>
                  ✓ Uploaded quarterly-report.pdf to Shared files.
                </span>
              )}
            </div>
            <button
              type="button"
              className={`hl-m-b start ${locked ? "busy" : ""}`}
              disabled={locked}
              onClick={pressUpload}
            >
              {label}
            </button>
          </div>
        </div>
      }
    >
      <div ref={sideRef} className="hl-stack">
        {notice && <Note title="Did you notice?">{notice}</Note>}
        {asking ? (
          <>
            <b>How sure are you that the file uploaded?</b>
            <div className="hl-opts">
              {ANSWERS.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className="choice"
                  onClick={() => answer(choice)}
                >
                  {choice}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="hl-soft">
            {run ? "Uploading… watch the screen." : "Press Upload in the specimen."}
          </p>
        )}
        {count > 0 && (
          <ResultsTable
            heads={["Feedback", "You felt"]}
            rows={MODES.filter(([id]) => results[id]).map(([id, name]) => [
              name,
              <>
                {results[id].answer}
                {results[id].presses > 1 && (
                  <span className="hl-caption"> (pressed {results[id].presses}×)</span>
                )}
              </>,
            ])}
          />
        )}
        {count === MODES.length ? (
          <Note ok title="What just happened">
            Same file, same speed, same result every time. Only the feedback changed, and with it
            how sure you felt.
          </Note>
        ) : (
          count > 0 && <p className="hl-caption">{MODES.length - count} more to try.</p>
        )}
      </div>
    </ExperimentFrame>
  );
}
