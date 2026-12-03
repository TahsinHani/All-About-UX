import { DECISION_TRAP, FORCES } from "../../../../data/air/playground/content";
import { BackLink, Btn, Eyebrow, PLink } from "../components/ui";
import { playgroundStore, useKept } from "../state/playgroundStore";

const fresh = () => ({ i: 0, ph: "choose", pick: null, tags: {}, score: 0 });
const forceName = (f) => FORCES.find((x) => x[0] === f)[1];

export function DecisionTrap() {
  const [d, setD] = useKept("decision-trap", fresh);
  let body;

  if (d.ph === "done")
    body = (
      <div className="ap-card">
        <div className="ap-d ap-f44">{d.score} of 7 forces spotted</div>
        <p className="ap-m0">
          You met anchoring, social proof, a default, loss aversion, framing and choice overload.
          Each has an exhibit, and a fair alternative on the Ethics page.
        </p>
        <div className="ap-row ap-gap10">
          <Btn primary onClick={() => setD(fresh())}>
            Play again
          </Btn>
          <PLink className="ap-btn ap-inline" to="ethics">
            Read the Ethics page
          </PLink>
        </div>
      </div>
    );
  else {
    const sc = DECISION_TRAP[d.i];
    const chose = d.pick !== null;
    const reveal = () => {
      const hit = sc.f.filter((f) => d.tags[f]).length;
      const extra = Object.keys(d.tags).filter((f) => d.tags[f] && !sc.f.includes(f)).length;
      setD({ ...d, lastHit: hit, extra, score: d.score + hit, ph: "reveal" });
      if (hit) playgroundStore.addIP(hit * 5);
    };
    const next = () => {
      if (d.i + 1 >= DECISION_TRAP.length) {
        setD({ ...d, ph: "done" });
        playgroundStore.decisionTrapDone();
      } else setD({ ...d, i: d.i + 1, ph: "choose", pick: null, tags: {} });
    };
    body = (
      <>
        <div className="ap-row ap-between">
          <Eyebrow ink>
            Decision {d.i + 1} of 4 ·{" "}
            {d.ph === "choose" ? "choose" : d.ph === "tag" ? "spot the forces" : "reveal"}
          </Eyebrow>
          <Eyebrow>Forces spotted {d.score}</Eyebrow>
        </div>
        <div className="ap-bench">
          <div className="ap-app ap-stack">
            <div className="ap-pl">{sc.app} · fictional</div>
            <div className="ap-d ap-f24 ap-app-title">{sc.title}</div>
            {sc.note && (
              <div className="ap-row ap-gap10 ap-app-note">
                <span aria-hidden="true" className="ap-tick">
                  ✓
                </span>
                {sc.note}
              </div>
            )}
            <div className={`ap-grid ap-gap10 ${sc.opts.length > 3 ? "ap-min120" : "ap-min200"}`}>
              {sc.opts.map((o, i) => (
                <button
                  key={o[0]}
                  type="button"
                  className={`ap-opt ap-app-opt ${o[2] || ""} ${chose && d.pick === i ? "picked" : ""}`}
                  disabled={chose}
                  onClick={() => {
                    if (!chose) setD({ ...d, pick: i, ph: "tag" });
                  }}
                >
                  <span className="ap-b">{o[0]}</span>
                  {o[1] && <span className="ap-f13">{o[1]}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
        {d.ph === "tag" && (
          <div className="ap-card">
            <p className="ap-m0 ap-f17 ap-b">
              Which forces may have been acting on that choice? Tick all you think apply.
            </p>
            <div className="ap-row ap-gap8">
              {FORCES.map(([f, name]) => (
                <button
                  key={f}
                  type="button"
                  className="ap-chip"
                  aria-pressed={!!d.tags[f]}
                  onClick={() => setD({ ...d, tags: { ...d.tags, [f]: !d.tags[f] } })}
                >
                  {name}
                </button>
              ))}
            </div>
            <div>
              <Btn primary onClick={reveal}>
                Reveal
              </Btn>
            </div>
          </div>
        )}
        {d.ph === "reveal" && (
          <div className="ap-card" role="status">
            <Eyebrow ink>
              At work here: {sc.f.map(forceName).join(" + ")} · you spotted {d.lastHit} of{" "}
              {sc.f.length}
              {d.extra ? ` · ${d.extra} extra tick${d.extra > 1 ? "s" : ""}` : ""}
            </Eyebrow>
            <p className="ap-m0">{sc.why}</p>
            <p className="ap-m0 ap-f14 ap-muted">
              Being influenced is normal. The skill is noticing it, and designing so the user stays
              in control.
            </p>
            <div>
              <Btn primary onClick={next}>
                {d.i + 1 >= DECISION_TRAP.length ? "See summary" : "Next decision"}
              </Btn>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="ap-stack ap-gap20 ap-max880">
      <BackLink to="games">Games</BackLink>
      <h1 className="ap-d ap-h1">The Decision Trap</h1>
      {body}
    </div>
  );
}
