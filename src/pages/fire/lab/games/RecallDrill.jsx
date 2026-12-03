import { useRef, useState } from "react";
import { Link } from "../../../../components/Link";
import { L } from "../../../../data/fire/lab/content";
import { LabHero, ResultsTable } from "../components/ui";
import { LESSONS, dayNum, dueList, heuristic, lab, shuffle } from "../labUtils";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

// Each card asks for a heuristic from one of three prompts, chosen at random.
const PROMPTS = [
  (id) => ({ kind: "Handle", prompt: `“${heuristic(id).handle}”` }),
  (id) => ({ kind: "Real-world example", prompt: heuristic(id).analogy }),
  (id) => ({ kind: "Definition", prompt: L[id].def }),
];

/** Due heuristics first, the rest shuffled. */
function buildDeck(due) {
  return shuffle(LESSONS)
    .sort((a, b) => Number(due.includes(b)) - Number(due.includes(a)))
    .map((id) => ({ id, ...PROMPTS[Math.floor(Math.random() * PROMPTS.length)](id) }));
}

export function RecallDrill() {
  const { state, say, finishDrill } = useLab();
  const [today] = useState(dayNum);
  const [due] = useState(() => dueList(state, today));
  const [deck, setDeck] = useState([]);
  const [index, setIndex] = useState(-1); // -1: not started
  const [shown, setShown] = useState(false);
  const [results, setResults] = useState([]); // [{ id, ok }]
  const boxRef = useRef(null);

  const right = results.filter((result) => result.ok).length;

  const start = () => {
    setDeck(buildDeck(due));
    setIndex(0);
    setShown(false);
    setResults([]);
    focusIn(boxRef, ".btn");
  };
  const mark = (ok) => {
    const next = [...results, { id: deck[index].id, ok }];
    setResults(next);
    setShown(false);
    setIndex(index + 1);
    if (index + 1 >= deck.length) {
      const score = next.filter((result) => result.ok).length;
      finishDrill(next, score);
      say(`Drill complete. ${score} of ${deck.length}.`);
    }
    focusIn(boxRef, ".btn");
  };

  let body;
  if (index < 0) {
    body = (
      <div className="hl-flip">
        <span className="hl-placard">10 cards · one per heuristic</span>
        <p className="hl-prompt">Ready to name them from memory?</p>
        <p className="hl-soft">
          {due.length
            ? `Due for review: ${due.join(", ")}`
            : "Nothing is due, but practice never hurts."}
        </p>
        <button type="button" className="btn" onClick={start}>
          Start drill
        </button>
      </div>
    );
  } else if (index >= deck.length) {
    const comesBack = (id) => {
      const gap = (state.recall[id]?.due ?? today + 1) - today;
      return gap === 1 ? "Tomorrow" : `In ${gap} days`;
    };
    body = (
      <div className="hl-flip">
        <span className="hl-placard">Drill complete</span>
        <p className="hl-prompt">
          {right} of {deck.length} from memory
        </p>
        <ResultsTable
          heads={["Heuristic", "Result", "Comes back"]}
          rows={LESSONS.map((id) => [
            `${id} ${heuristic(id).name}`,
            results.find((result) => result.id === id)?.ok ? "Named it" : "Missed",
            comesBack(id),
          ])}
        />
        <p className="hl-caption">
          A heuristic becomes Strong after a fully correct drill on two different days.
        </p>
        <div className="hl-row center">
          <button type="button" className="btn ghost" onClick={start}>
            Drill again
          </button>
          <Link to={lab("notebook")} className="btn">
            Open notebook
          </Link>
        </div>
      </div>
    );
  } else {
    const card = deck[index];
    const item = heuristic(card.id);
    body = (
      <>
        <div className="hl-row apart">
          <span className="hl-placard">
            Card {index + 1} of {deck.length}
          </span>
          <span className="hl-placard">{right} right</span>
        </div>
        <div className="hl-flip">
          <span className="hl-placard">{card.kind}</span>
          <p className="hl-prompt">{card.prompt}</p>
          {shown ? (
            <>
              <div className="hl-stack center" aria-live="polite">
                <span className="hl-num">{item.id}</span>
                <b className="hl-answer">{item.name}</b>
              </div>
              <p className="hl-soft">Did you name it before you looked?</p>
              <div className="hl-row center">
                <button type="button" className="btn ghost" onClick={() => mark(false)}>
                  I missed it
                </button>
                <button type="button" className="btn" onClick={() => mark(true)}>
                  I got it
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="hl-soft">Say the name to yourself.</p>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setShown(true);
                  focusIn(boxRef, ".btn");
                }}
              >
                Show answer
              </button>
            </>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <LabHero
        crumb={
          <>
            <Link to={lab("play")}>Play</Link> / Recall Drill
          </>
        }
        title="Recall Drill"
      >
        <p className="lede">
          Name the heuristic from memory before you reveal it. Be honest: missed ones come back
          tomorrow, correct ones in 1, 3, then 7 days.
        </p>
      </LabHero>
      <div className="wrap hl-game-wrap hl-drill" ref={boxRef}>
        {body}
      </div>
    </>
  );
}
