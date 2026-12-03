import { useState } from "react";
import { Link } from "../../../../components/Link";
import { ACH, H } from "../../../../data/fire/lab/content";
import { LabHero, Meter, Note } from "../components/ui";
import { LEVELS, dayNum, lab, level } from "../labUtils";
import { useLab } from "../state/LabContext";

export function Notebook() {
  const { state, setHideAchievements, reset } = useLab();
  const [today] = useState(dayNum);
  const [confirming, setConfirming] = useState(false);
  const unlocked = ACH.filter(([id]) => state.ach[id]).length;
  const spotTotal = Object.values(state.spot).reduce((sum, value) => sum + value, 0);

  const review = (id) => {
    const recall = state.recall[id];
    if (!state.seen[id]) return "–";
    if (!recall || recall.due <= today) return <Link to={lab("drill")}>Due now</Link>;
    return `In ${recall.due - today} d`;
  };

  return (
    <>
      <LabHero crumb="Lab Notebook" title="What you know so far">
        <p className="lede">Saved only in this browser. Nothing is sent anywhere.</p>
      </LabHero>
      <div className="wrap hl-page-body">
        <div className="hl-scroll">
          <table className="hl-table">
            <thead>
              <tr>
                <th scope="col">Heuristic</th>
                <th scope="col">Strength</th>
                <th scope="col">Quick check</th>
                <th scope="col">Experiment</th>
                <th scope="col">Review</th>
              </tr>
            </thead>
            <tbody>
              {H.map((item) => {
                if (!item.pub) {
                  return (
                    <tr key={item.id}>
                      <td>
                        {item.id} {item.name}
                      </td>
                      <td colSpan={4}>
                        <span className="hl-soon">Lesson coming soon</span>
                      </td>
                    </tr>
                  );
                }
                const value = level(state, item.id);
                return (
                  <tr key={item.id}>
                    <th scope="row">
                      <Link to={lab(item.id)}>
                        {item.id} {item.name}
                      </Link>
                    </th>
                    <td>
                      <span className="hl-row nowrap">
                        <Meter value={value} />
                        <span className="hl-nowrap">{LEVELS[value]}</span>
                      </span>
                    </td>
                    <td>{state.quiz[item.id] ? `${state.quiz[item.id]} of 3` : "–"}</td>
                    <td>{state.exp[item.id] ? "Done ✓" : "–"}</td>
                    <td className="hl-nowrap">{review(item.id)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="hl-grid hl-gap-above">
          <div className="hl-card">
            <span className="hl-placard">Spot the Violation</span>
            <b className="hl-big">{Object.keys(state.spot).length ? spotTotal : "–"}</b>
            <span className="hl-soft">Best points across both rounds</span>
          </div>
          <div className="hl-card">
            <span className="hl-placard">Usability Showdown</span>
            <b className="hl-big">{state.show.done ? state.show.best : "–"}</b>
            <span className="hl-soft">Best of 12</span>
          </div>
          <div className="hl-card">
            <span className="hl-placard">Recall Drill</span>
            <b className="hl-big">{state.drill.sessions}</b>
            <span className="hl-soft">Drills completed · best {state.drill.best} of 10</span>
          </div>
        </div>

        <div className="hl-sec-h hl-gap-above-lg">
          <h2>Achievements</h2>
          <label className="hl-check">
            <input
              type="checkbox"
              checked={state.hideAch}
              onChange={(event) => setHideAchievements(event.target.checked)}
            />
            Hide achievements
          </label>
        </div>
        {state.hideAch ? (
          <p className="hl-soft">Hidden. Your progress is still saved.</p>
        ) : (
          <>
            <p className="hl-caption hl-gap-below">
              {unlocked} of {ACH.length} · optional, just for fun
            </p>
            <ul className="hl-ach">
              {ACH.map(([id, name, text]) => (
                <li key={id} className={state.ach[id] ? "" : "locked"}>
                  <b>
                    {state.ach[id] ? "✓ " : ""}
                    {name}
                  </b>
                  {!state.ach[id] && <span className="vh"> (locked)</span>}
                  <br />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="hl-sec-h hl-gap-above-lg" id="hl-reset">
          <h2>Reset my progress</h2>
        </div>
        {confirming ? (
          <Note title="Erase all progress, scores and achievements in this browser?">
            <span className="hl-row hl-gap-above-sm">
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setConfirming(false);
                  requestAnimationFrame(() => document.getElementById("hl-reset-btn")?.focus());
                }}
              >
                Keep my progress
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  reset();
                  setConfirming(false);
                }}
              >
                Yes, erase it
              </button>
            </span>
          </Note>
        ) : (
          <button
            id="hl-reset-btn"
            type="button"
            className="btn ghost"
            onClick={() => {
              setConfirming(true);
              requestAnimationFrame(() =>
                document.querySelector("#hl-reset + .hl-note .btn")?.focus(),
              );
            }}
          >
            Reset my progress…
          </button>
        )}
        <p className="hl-caption hl-gap-above">
          This resets the Heuristics Lab only. Your Fire fragments and badges are kept.
        </p>
      </div>
    </>
  );
}
