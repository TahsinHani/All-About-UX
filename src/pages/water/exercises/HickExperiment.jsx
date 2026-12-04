import { useEffect, useRef, useState } from "react";
import { useProgress } from "../../../app/progress/useProgress";

const FRUITS = [
  "Apple",
  "Apricot",
  "Banana",
  "Cherry",
  "Date",
  "Fig",
  "Grape",
  "Kiwi",
  "Lemon",
  "Lime",
  "Mango",
  "Melon",
  "Orange",
  "Peach",
  "Pear",
  "Plum",
];
const ROUNDS = [2, 4, 8, 16];
const TRIALS_PER_ROUND = 3;

const sample = (list, count) => [...list].sort(() => Math.random() - 0.5).slice(0, count);
const average = (list) => Math.round(list.reduce((sum, value) => sum + value, 0) / list.length);

export function HickExperiment() {
  const [times, setTimes] = useState(() => ROUNDS.map(() => []));
  const [trial, setTrial] = useState(null); // { options, target, startedAt }
  const [nextTarget, setNextTarget] = useState(null);
  const [errors, setErrors] = useState(0);
  const gridRef = useRef(null);
  const showRef = useRef(null);
  const { complete } = useProgress();

  const round = times.findIndex((list) => list.length < TRIALS_PER_ROUND);
  const finished = round === -1;
  const choices = finished ? 0 : ROUNDS[round];

  useEffect(() => {
    if (finished) complete("water.hick");
  }, [finished, complete]);

  // Choose what to look for before the choices appear, so reading the name isn't timed.
  const prepare = () => {
    const options = sample(FRUITS, choices).sort();
    setNextTarget({ options, target: options[Math.floor(Math.random() * options.length)] });
  };

  const show = () => {
    setTrial({ ...nextTarget, startedAt: performance.now() });
    setNextTarget(null);
    requestAnimationFrame(() => gridRef.current?.querySelector("button")?.focus());
  };

  // event.timeStamp shares performance.now()'s clock, so it measures the click itself.
  const choose = (fruit, clickedAt) => {
    if (fruit !== trial.target) {
      setErrors((count) => count + 1);
      return;
    }
    const ms = Math.round(clickedAt - trial.startedAt);
    setTimes((prev) => prev.map((list, index) => (index === round ? [...list, ms] : list)));
    setTrial(null);
    requestAnimationFrame(() => showRef.current?.focus());
  };

  const reset = () => {
    setTimes(ROUNDS.map(() => []));
    setTrial(null);
    setNextTarget(null);
    setErrors(0);
  };

  const averages = times.map((list) => (list.length ? average(list) : null));
  const slowest = Math.max(1, ...averages.filter(Boolean));

  return (
    <div className="hick">
      <div className="panel hick-stage">
        {finished ? (
          <>
            <h4>All four rounds done.</h4>
            <p className="small">
              Choices went up eightfold, from 2 to 16. Look at how much your time grew — usually far
              less than eightfold, because sorted options let you skip most of them.
            </p>
            <button className="btn ghost" onClick={reset}>
              Run it again
            </button>
          </>
        ) : trial ? (
          <>
            <p className="hick-ask">
              Find: <b>{trial.target}</b>
            </p>
            <div
              ref={gridRef}
              className="hick-grid"
              role="group"
              aria-label={`${choices} choices, in alphabetical order`}
            >
              {trial.options.map((fruit) => (
                <button
                  key={fruit}
                  className="choice"
                  onClick={(event) => choose(fruit, event.timeStamp)}
                >
                  {fruit}
                </button>
              ))}
            </div>
          </>
        ) : nextTarget ? (
          <>
            <p className="hick-ask">
              Next, find: <b>{nextTarget.target}</b>
            </p>
            <p className="small muted">
              The {choices} choices will appear in alphabetical order. The clock starts when you
              press the button.
            </p>
            <button ref={showRef} className="btn" onClick={show}>
              Show the choices
            </button>
          </>
        ) : (
          <>
            <p className="kicker">
              Round {round + 1} of {ROUNDS.length} · {choices} choices
            </p>
            <p className="small">
              Trial {times[round].length + 1} of {TRIALS_PER_ROUND}. You’ll see which fruit to find
              first, then the choices.
            </p>
            <button ref={showRef} className="btn" onClick={prepare}>
              Ready
            </button>
          </>
        )}
      </div>

      <div className="hick-results">
        <table className="hick-table">
          <caption className="small muted">Your average time to choose</caption>
          <thead>
            <tr>
              <th scope="col">Choices</th>
              <th scope="col">log₂(n + 1)</th>
              <th scope="col">Your average</th>
            </tr>
          </thead>
          <tbody>
            {ROUNDS.map((count, index) => (
              <tr key={count} className={index === round ? "now" : ""}>
                <th scope="row">{count}</th>
                <td>{Math.log2(count + 1).toFixed(2)}</td>
                <td>
                  <span className="hick-bar" aria-hidden="true">
                    <span
                      style={{
                        width: `${averages[index] ? (averages[index] / slowest) * 100 : 0}%`,
                      }}
                    />
                  </span>
                  {averages[index] ? `${averages[index]} ms` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="small muted">{errors} wrong picks</p>
        <p className="evidence">
          Hick’s Law predicts that time grows with log₂(n + 1) when choices are familiar and
          predictable. Here you also had to search and read, which adds time — real menus behave the
          same way. Grouping and ordering are what keep long lists fast.
        </p>
      </div>
    </div>
  );
}
