import { useEffect, useRef } from "react";
import { HICK_WORDS } from "../../../../data/air/playground/content";
import { Btn, Eyebrow, Research } from "../components/ui";
import { RESEARCH } from "../../../../data/air/playground/pages";
import { median, now, randomBetween, randomInt, shuffle } from "../playgroundData";
import { playgroundStore } from "../state/playgroundStore";
import { useDemoState } from "./useDemo";

const INTRO = { ph: "intro", trials: [], i: 0, res: [] };

/** Lab 4: a word appears with 2, 4 or 8 buttons; 12 timed rounds in mixed order. */
export function HickChoice() {
  const [h, setH] = useDemoState(
    "demo-hick",
    INTRO,
    (x) => x.ph === "ready" || x.ph === "trial",
    () => INTRO,
  );
  const started = useRef(0);

  // "Get ready" lasts a random 0.6–1.2 s, then the word appears and the clock starts.
  useEffect(() => {
    if (h.ph !== "ready") return undefined;
    const timer = setTimeout(
      () => {
        started.current = now();
        setH((x) => ({ ...x, ph: "trial" }));
      },
      randomBetween(600, 1200),
    );
    return () => clearTimeout(timer);
  }, [h.ph, h.i, setH]);

  const start = () => {
    const trials = [];
    [2, 4, 8].forEach((n) => {
      for (let k = 0; k < 4; k++) trials.push({ n, target: HICK_WORDS[randomInt(n)] });
    });
    setH({ ph: "ready", trials: shuffle(trials), i: 0, res: [] });
  };
  const reset = () => setH(INTRO);
  const pick = (word) => {
    if (h.ph !== "trial") return;
    const tr = h.trials[h.i];
    const res = [...h.res, { n: tr.n, rt: now() - started.current, ok: word === tr.target }];
    if (h.i + 1 >= h.trials.length) {
      setH({ ...h, res, ph: "done" });
      playgroundStore.finishDemo("hick");
    } else setH({ ...h, res, i: h.i + 1, ph: "ready" });
  };

  if (h.ph === "intro")
    return (
      <div className="ap-card ap-max600">
        <p className="ap-m0">
          A word appears with 2, 4 or 8 buttons. Press the matching button as fast as you
          comfortably can. 12 rounds in mixed order.
        </p>
        <div>
          <Btn primary onClick={start}>
            Start the experiment
          </Btn>
        </div>
      </div>
    );

  if (h.ph === "done") {
    const meds = [2, 4, 8].map((k) =>
      median(h.res.filter((r) => r.n === k && r.ok).map((r) => r.rt)),
    );
    const mx = Math.max(1, ...meds.map((m) => m || 0));
    const errs = h.res.filter((r) => !r.ok).length;
    const txt =
      meds[0] && meds[2]
        ? meds[2] > meds[0] + 30
          ? `Your median rose from ${Math.round(meds[0])} ms with 2 options to ${Math.round(meds[2])} ms with 8: the pattern Hick described, in one short try.`
          : `Your times did not rise steadily this time (${Math.round(meds[0])} → ${Math.round(meds[2])} ms). That's common in a short, uncontrolled try: practice, attention and device lag move single results.`
        : "Not enough correct presses to compare.";
    return (
      <div className="ap-grid ap-min320 ap-gap20">
        <div className="ap-stack ap-gap10">
          <Eyebrow ink>Your demonstration · this attempt only</Eyebrow>
          <div className="ap-card ap-gap12">
            {[2, 4, 8].map((k, j) => (
              <div key={k} className="ap-row ap-gap10 ap-nowrap">
                <span className="ap-pl ap-w90">{k} options</span>
                <span className="ap-bar-track">
                  <span
                    className="ap-bar-fill"
                    style={{ width: `${meds[j] ? Math.max(3, (100 * meds[j]) / mx) : 0}%` }}
                  />
                </span>
                <span className="ap-mono ap-w80">
                  {meds[j] ? `${Math.round(meds[j])} ms` : "—"}
                </span>
              </div>
            ))}
          </div>
          <p className="ap-m0">
            {txt} {errs ? `(${errs} wrong press${errs > 1 ? "es" : ""} left out.)` : ""}
          </p>
          <div>
            <Btn onClick={reset}>Try again</Btn>
          </div>
        </div>
        <Research text={RESEARCH.hick[0]} label={RESEARCH.hick[1]} />
      </div>
    );
  }

  const tr = h.trials[h.i];
  const isTrial = h.ph === "trial";
  return (
    <>
      <div className="ap-row ap-between">
        <Eyebrow ink>Round {h.i + 1} of 12</Eyebrow>
        <Btn onClick={reset}>Reset</Btn>
      </div>
      <div className="ap-hick-stage" aria-live="polite">
        {isTrial ? (
          <div className="ap-d ap-hick-word">{tr.target}</div>
        ) : (
          <div className="ap-mono ap-hick-ready">
            <span aria-hidden="true">+</span>
            <span className="vh">Get ready</span>
          </div>
        )}
      </div>
      <div className="ap-grid ap-min130 ap-gap10">
        {HICK_WORDS.slice(0, tr.n).map((w) => (
          <button
            key={w}
            type="button"
            className="ap-opt ap-hick-opt"
            aria-disabled={!isTrial}
            onClick={() => pick(w)}
          >
            {w}
          </button>
        ))}
      </div>
    </>
  );
}
