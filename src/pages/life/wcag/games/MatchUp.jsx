import { PRINCIPLES } from "../../../../data/life/wcag/content";
import { MATCH_UP } from "../../../../data/life/wcag/games";
import { HowTo, Lvl, PageHead, Steps, Tag, WLink } from "../components/ui";
import { learningStore, say, useFocusNext, useKept } from "../state/wcagStore";
import { BY_ID } from "../wcagData";
import { newMatchUp } from "./sessions";

const COUNT = MATCH_UP.length;

export function MatchUp() {
  const [m, setM] = useKept("match-up", newMatchUp);
  const focusNext = useFocusNext();

  let body;
  if (m.i >= COUNT) {
    const r = m.res.filter(Boolean).length;
    body = (
      <>
        <Steps results={m.res} current={99} count={COUNT} />
        <div className="wp-qcard end">
          <h2 id="wp-mat-end" tabIndex={-1}>
            {r} of {COUNT} matched
          </h2>
          <table className="wp-table wp-stack wp-end-table wp-max760">
            <thead>
              <tr>
                <th scope="col">Problem</th>
                <th scope="col">Criterion</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {MATCH_UP.map((q, k) => (
                <tr key={q.problem}>
                  <td data-l="Problem">{q.problem}</td>
                  <td data-l="Criterion">
                    <span className="wp-mono">{q.answer}</span> {BY_ID[q.answer].t}
                  </td>
                  <td data-l="Result">
                    {m.res[k] ? <Tag kind="pass">Right</Tag> : <Tag kind="fail">Missed</Tag>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="wp-btns center">
            <button
              className="wp-btn"
              type="button"
              onClick={() => {
                setM(newMatchUp());
                focusNext("[data-sc]");
              }}
            >
              Play again
            </button>
            <WLink className="wp-btn sec" to="detective">
              Try Accessibility Detective
            </WLink>
          </div>
        </div>
      </>
    );
  } else {
    const q = MATCH_UP[m.i];
    const c = BY_ID[q.answer];
    const pickedSc = m.phase !== "sc";
    const done = m.phase === "done";
    const pickSc = (id) => {
      if (pickedSc) return;
      setM({ ...m, pick: id, phase: "pr" });
      say(
        id === q.answer
          ? "Right criterion. Now the principle."
          : `Not quite, it’s ${q.answer}. Now the principle.`,
      );
      focusNext("[data-pr]");
    };
    const pickPr = (d) => {
      if (m.phase !== "pr") return;
      const ok = m.pick === q.answer;
      const res = [...m.res];
      res[m.i] = ok;
      learningStore.grade(q.answer, ok);
      setM({ ...m, pickP: d, phase: "done", res });
      say(
        `${ok ? "Criterion right" : "Criterion missed"}, ${d === c.p ? "principle right" : "principle missed"}. ${q.why}`,
      );
      focusNext("#wp-mat-fb");
    };
    body = (
      <>
        <Steps results={m.res} current={m.i} count={COUNT} />
        <div className="wp-qcard">
          <p className="wp-b">
            Problem {m.i + 1} of {COUNT}
          </p>
          <h2 id="wp-mat-q" className="wp-q-problem">
            {q.problem}
          </h2>
          <h3 className="wp-mt18">Which success criterion does it fail?</h3>
          <div className="wp-opts" role="group" aria-labelledby="wp-mat-q">
            {q.options.map((id) => (
              <button
                key={id}
                type="button"
                className={`wp-opt ${pickedSc ? (id === q.answer ? "right" : id === m.pick ? "wrong" : "") : ""}`}
                data-sc={id}
                aria-disabled={pickedSc || undefined}
                onClick={() => pickSc(id)}
              >
                <span className="id">{id}</span>
                <span>{BY_ID[id].t}</span>
              </button>
            ))}
          </div>
          {pickedSc && (
            <>
              <h3 className="wp-mt18">Which principle?</h3>
              <div className="wp-opts p4">
                {Object.entries(PRINCIPLES).map(([d, [, t]]) => (
                  <button
                    key={d}
                    type="button"
                    className={`wp-opt ${done ? (d === c.p ? "right" : d === m.pickP ? "wrong" : "") : ""}`}
                    data-pr={d}
                    aria-disabled={done || undefined}
                    onClick={() => pickPr(d)}
                  >
                    <span className="id">{t[0]}</span>
                    {t}
                  </button>
                ))}
              </div>
            </>
          )}
          {done && (
            <>
              <div className="wp-fb-panel" id="wp-mat-fb" tabIndex={-1}>
                <p>
                  {m.pick === q.answer ? (
                    <Tag kind="pass">Criterion right</Tag>
                  ) : (
                    <Tag kind="fail">Criterion: {q.answer}</Tag>
                  )}{" "}
                  {m.pickP === c.p ? (
                    <Tag kind="pass">Principle right</Tag>
                  ) : (
                    <Tag kind="fail">Principle: {PRINCIPLES[c.p][1]}</Tag>
                  )}
                </p>
                <p>
                  <b>
                    {q.answer} {c.t}
                  </b>{" "}
                  · <Lvl level={c.l} /> · {PRINCIPLES[c.p][1]}. {q.why}
                </p>
              </div>
              <button
                className="wp-btn wp-mt14"
                type="button"
                onClick={() => {
                  setM({ ...m, i: m.i + 1, phase: "sc", pick: null, pickP: null });
                  focusNext(m.i + 1 < COUNT ? "[data-sc]" : "#wp-mat-end");
                }}
              >
                {m.i === COUNT - 1 ? "See results" : "Next problem"}
              </button>
            </>
          )}
        </div>
      </>
    );
  }

  return (
    <div className="wrap">
      <PageHead title="WCAG Match-Up" crumbs="WCAG Match-Up">
        <p className="wp-lead">
          Read a real problem. Pick the success criterion it fails, then its principle.
        </p>
      </PageHead>
      <HowTo id="wp-ht-mat">
        <li>Read the problem.</li>
        <li>Choose the success criterion it fails.</li>
        <li>Then choose its principle, and read why.</li>
      </HowTo>
      {body}
    </div>
  );
}
