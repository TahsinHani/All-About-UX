import { useEffect } from "react";
import { CB_ROUNDS, RESEARCH } from "../../../../data/air/playground/pages";
import { Btn, Eyebrow, Research } from "../components/ui";
import { reducedMotion } from "../playgroundData";
import { playgroundStore } from "../state/playgroundStore";
import { useDemoState } from "./useDemo";

const INTRO = {
  ph: "intro",
  round: 0,
  frame: "A",
  cycles: 0,
  paused: false,
  noBlank: false,
  res: [],
  msg: "",
  mk: "",
};

/** The next frame: A → blank → B → blank → A (or A ↔ B without the blank). A new A is a cycle. */
function advance(x) {
  const q = x.noBlank ? ["A", "B"] : ["A", "blank1", "B", "blank2"];
  const frame = q[(q.indexOf(x.frame) + 1) % q.length];
  return { ...x, frame, cycles: x.cycles + (frame === "A" ? 1 : 0) };
}

/** One part of the fictional dashboard: click it if you think it is what changes. */
function El({ id, x, rr, onPick, children, className = "", label }) {
  const hit = x.ph === "between" && rr && id === rr.id;
  const miss = x.ph === "run" && x.mk === "miss" && x.miss === id;
  return (
    <button
      type="button"
      className={`ap-el ${hit ? "hit" : ""} ${miss ? "miss" : ""} ${className}`}
      aria-label={label}
      onClick={() => onPick(id)}
    >
      {children}
    </button>
  );
}

/** Lab 2: a dashboard flickers between two versions with a brief blank between them. */
export function ChangeBlindness() {
  const [x, setX] = useDemoState(
    "demo-cb",
    INTRO,
    (s) => s.ph === "run",
    (s) => ({ ...s, ph: "intro", round: 0, frame: "A", cycles: 0, res: [], msg: "" }),
  );
  const run = x.ph === "run";
  const between = x.ph === "between";
  const rr = CB_ROUNDS[x.round];
  const isB = run && x.frame === "B";

  // 400 ms frames with a 120 ms blank, unless paused.
  useEffect(() => {
    if (!run || x.paused) return undefined;
    const timer = setTimeout(
      () => setX((s) => (s.ph === "run" && !s.paused ? advance(s) : s)),
      x.frame.startsWith("blank") ? 120 : 400,
    );
    return () => clearTimeout(timer);
  }, [run, x.paused, x.frame, x.cycles, setX]);

  const start = (noBlankRun) => {
    const red = reducedMotion();
    setX({
      ...x,
      ph: "run",
      round: 0,
      frame: "A",
      cycles: 0,
      paused: red,
      noBlank: noBlankRun ? true : x.noBlank,
      msg: red ? "Reduced motion is on: press Next frame to flip." : "",
      mk: "",
    });
  };
  const togglePause = () => {
    if (x.paused) setX({ ...x, paused: false });
    else
      setX({
        ...x,
        paused: true,
        frame: x.frame === "blank1" ? "B" : x.frame === "blank2" ? "A" : x.frame,
      });
  };
  const pickEl = (id) => {
    if (!run || x.frame.startsWith("blank")) return;
    if (id === rr.id)
      setX({
        ...x,
        res: [...x.res, { cycles: x.cycles, found: true, noBlank: x.noBlank }],
        ph: "between",
        frame: "A",
        msg: `Found it after ${x.cycles} cycle${x.cycles === 1 ? "" : "s"}: ${rr.what}.`,
        mk: "ok",
      });
    else setX({ ...x, msg: "Not that one. Keep watching.", mk: "miss", miss: id });
  };
  const give = () =>
    setX({
      ...x,
      res: [...x.res, { cycles: x.cycles, found: false, noBlank: x.noBlank }],
      ph: "between",
      frame: "A",
      msg: `It was ${rr.what}. You watched ${x.cycles} cycle${x.cycles === 1 ? "" : "s"}.`,
      mk: "ok",
    });
  const next = () => {
    if (x.round + 1 < 3) {
      const red = reducedMotion();
      setX({
        ...x,
        ph: "run",
        round: x.round + 1,
        frame: "A",
        cycles: 0,
        paused: red,
        msg: "",
        mk: "",
      });
    } else {
      setX({ ...x, ph: "done", msg: "" });
      playgroundStore.finishDemo("cb");
    }
  };
  const reset = () => setX(INTRO);

  const ep = { x, rr, onPick: pickEl };

  const status =
    x.ph === "intro"
      ? "Ready · 3 rounds"
      : x.ph === "done"
        ? "All rounds complete"
        : `Round ${x.round + 1} of 3 · cycle ${x.cycles}${x.noBlank ? " · no blank" : ""}${x.paused && run ? " · paused" : ""}`;
  const withBlank = x.res.filter((r) => !r.noBlank);
  const noBlank = x.res.filter((r) => r.noBlank);
  const avg = (a) =>
    a.length ? (a.reduce((t, r) => t + r.cycles, 0) / a.length).toFixed(1) : null;

  return (
    <>
      <div className="ap-row ap-between ap-gap10">
        <Eyebrow ink aria-live="polite">
          {status}
        </Eyebrow>
        <div className="ap-row ap-gap8">
          {x.ph === "intro" && (
            <Btn primary onClick={() => start(false)}>
              Start round 1
            </Btn>
          )}
          {run && (
            <>
              <Btn onClick={togglePause}>{x.paused ? "Resume" : "Pause"}</Btn>
              {x.paused && <Btn onClick={() => setX(advance(x))}>Next frame</Btn>}
              <Btn onClick={give}>Show me</Btn>
            </>
          )}
          {between && (
            <Btn primary onClick={next}>
              {x.round + 1 < 3 ? "Next round" : "See results"}
            </Btn>
          )}
          {x.ph !== "intro" && <Btn onClick={reset}>Reset</Btn>}
        </div>
      </div>
      {x.ph === "intro" && (
        <>
          <p className="ap-m0 ap-soft">
            The dashboard alternates between two versions with a brief grey blank in between. Click
            the thing that changes as soon as you see it.
          </p>
          <label className="ap-row ap-gap10 ap-check">
            <input
              type="checkbox"
              checked={x.noBlank}
              onChange={() => setX({ ...x, noBlank: !x.noBlank })}
            />{" "}
            Comparison: remove the blank
          </label>
        </>
      )}
      <div className="ap-dash">
        <div className="ap-dash-nav">
          <div className="ap-dash-brand">Metricly</div>
          <El {...ep} id="n1">
            Overview
          </El>
          <El {...ep} id="n2">
            Customers
          </El>
          <El {...ep} id="n3" label="Navigation item 3">
            {isB && rr.id === "n3" ? "" : "Reports"}
          </El>
          <El {...ep} id="n4">
            Settings
          </El>
        </div>
        <div className="ap-dash-main">
          <div className="ap-row ap-between ap-gap8">
            <El {...ep} id="title" className="ap-dash-title">
              Sales overview
            </El>
            <El {...ep} id="exp" className="ap-dash-export">
              {isB && rr.id === "exp" ? "Export PDF" : "Export CSV"}
            </El>
          </div>
          <div className="ap-grid ap-min140 ap-gap10">
            <El {...ep} id="rev" className="ap-kpi">
              <span className="ap-kpi-l">Revenue</span>
              <span className="ap-kpi-v">$48,210</span>
              <span className="ap-f13">{isB && rr.id === "rev" ? "▼" : "▲"} 12% vs last month</span>
            </El>
            <El {...ep} id="usr" className="ap-kpi">
              <span className="ap-kpi-l">Active users</span>
              <span className="ap-kpi-v">3,904</span>
              <span className="ap-f13">▲ 4% vs last month</span>
            </El>
            <El {...ep} id="chu" className="ap-kpi">
              <span className="ap-kpi-l">Churn</span>
              <span className="ap-kpi-v">2.1%</span>
              <span className="ap-f13">▼ 0.3 pts vs last month</span>
            </El>
          </div>
          <div className="ap-pl">Fictional data</div>
        </div>
        {run && x.frame.startsWith("blank") && <div aria-hidden="true" className="ap-dash-blank" />}
      </div>
      {x.msg && (
        <p role="status" className={`ap-msg ${x.mk === "miss" ? "dash" : ""}`}>
          {x.msg}
        </p>
      )}
      {x.ph === "done" && (
        <div className="ap-grid ap-min320 ap-gap20">
          <div className="ap-card dash">
            <Eyebrow ink>Your demonstration · this attempt only</Eyebrow>
            <p className="ap-m0">
              {withBlank.length
                ? `With the blank you needed ${avg(withBlank)} cycles on average over ${withBlank.length} rounds.`
                : ""}
              {noBlank.length
                ? ` Without it: ${avg(noBlank)} cycles. That gap is the motion cue the blank hides.`
                : " Try the no-blank comparison to feel the difference."}{" "}
              One person, three scenes: an illustration, not a measurement.
            </p>
            <div>
              <Btn onClick={() => start(true)}>Run again without the blank</Btn>
            </div>
          </div>
          <Research text={RESEARCH.cb[0]} label={RESEARCH.cb[1]} />
        </div>
      )}
      <p className="ap-pl ap-plain ap-m0">
        400 ms frames with a 120 ms low-contrast blank (under 2 flashes a second, slower than the
        original study). Pause or step at any time; reduced-motion settings start in step mode.
      </p>
    </>
  );
}
