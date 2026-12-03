import { useRef, useState } from "react";
import { Link } from "../../../../components/Link";
import { SHOW } from "../../../../data/fire/lab/content";
import { HeuristicChip, LabHero, Note, Stage } from "../components/ui";
import { lab } from "../labUtils";
import { ShowdownSpecimen } from "../specimens/ShowdownSpecimen";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

// In a "depends" round, B (the progressive-disclosure design) also earns the point.
const scores = (round, pick) => pick === round.best || (round.best === "depends" && pick === "b");

export function Showdown() {
  const { say, finishShowdown } = useLab();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [pick, setPick] = useState(null);
  const [why, setWhy] = useState(null);
  const boxRef = useRef(null);

  const round = SHOW[index];
  const over = index >= SHOW.length;

  const choose = (choice) => {
    setPick(choice);
    if (scores(round, choice)) setScore(score + 1);
    focusIn(boxRef, "[data-reason]");
  };
  const explain = (reasonIndex) => {
    setWhy(reasonIndex);
    if (reasonIndex === round.ra) setScore(score + 1);
    focusIn(boxRef, "[data-next]");
  };
  const next = () => {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setPick(null);
    setWhy(null);
    if (nextIndex >= SHOW.length) {
      finishShowdown(score);
      say(`Showdown complete. ${score} points.`);
    }
    boxRef.current?.scrollIntoView({ block: "start" });
  };

  const optionClass = (key) => {
    if (!pick) return "";
    if (key === "depends")
      return round.best === "depends" ? "right" : pick === "depends" ? "wrong" : "";
    if (scores(round, key)) return "right";
    return pick === key ? "wrong" : "";
  };
  const option = (key) => (
    <div className="hl-stack">
      <button
        type="button"
        className={`choice ${optionClass(key)}`}
        aria-pressed={pick === key}
        disabled={Boolean(pick)}
        onClick={() => choose(key)}
      >
        <span className="num">{key.toUpperCase()}</span>
        {round[key].t}
      </button>
      <ShowdownSpecimen design={round[key].d} />
    </div>
  );

  return (
    <>
      <LabHero
        crumb={
          <>
            <Link to={lab("play")}>Play</Link> / Usability Showdown
          </>
        }
        title="Usability Showdown"
      >
        <p className="lede">
          Two designs, one context. Pick the more usable one, then the reason. Context changes the
          answer.
        </p>
      </LabHero>
      <div className="wrap hl-game-wrap" ref={boxRef}>
        {over ? (
          <div className="hl-card hl-stack hl-narrow">
            <span className="hl-placard">Showdown complete</span>
            <div className="hl-score">
              <b>{score}</b>
              <span>of {SHOW.length * 2} points</span>
            </div>
            <p className="hl-soft">
              Rounds 1 and 2 had the same two designs and opposite answers. Usability depends on how
              often something happens, how serious it is, and who’s doing it.
            </p>
            <div className="hl-row">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setIndex(0);
                  setScore(0);
                }}
              >
                Play again
              </button>
              <Link to={lab("play")} className="btn ghost">
                All games
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="hl-row apart">
              <span className="hl-placard">
                Round {index + 1} of {SHOW.length}
              </span>
              <span className="hl-placard">{score} points</span>
            </div>
            <Stage title="Context">
              <p className="hl-context">{round.ctx}</p>
              <div className="hl-two">
                {option("a")}
                {option("b")}
              </div>
              <button
                type="button"
                className={`choice hl-depends ${optionClass("depends")}`}
                aria-pressed={pick === "depends"}
                disabled={Boolean(pick)}
                onClick={() => choose("depends")}
              >
                It depends on the context
              </button>
            </Stage>
            {pick && (
              <div className="hl-stack hl-narrow hl-after-stage">
                <b>What’s the main reason?</b>
                <div className="hl-opts">
                  {round.r.map((reason, j) => {
                    let state = "";
                    if (why !== null && j === round.ra) state = "right";
                    else if (why === j) state = "wrong";
                    return (
                      <button
                        key={reason}
                        type="button"
                        data-reason
                        className={`choice ${state}`}
                        disabled={why !== null}
                        onClick={() => explain(j)}
                      >
                        {reason}
                      </button>
                    );
                  })}
                </div>
                {why !== null && (
                  <>
                    <Note
                      ok
                      title={
                        round.best === "depends"
                          ? "Best answer: it depends. B suits most people."
                          : `Better fit here: ${round.best.toUpperCase()}`
                      }
                    >
                      {round.fb}
                    </Note>
                    <p className="hl-row">
                      {round.h.map((id) => (
                        <HeuristicChip key={id} id={id} />
                      ))}
                    </p>
                    <button type="button" data-next className="btn hl-start" onClick={next}>
                      {index === SHOW.length - 1 ? "See results" : "Next round"}
                    </button>
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
