import { useRef, useState } from "react";
import { Link } from "../../../../components/Link";
import { MYST } from "../../../../data/fire/lab/content";
import { Note, Stage } from "../components/ui";
import { dayNum, heuristic, lab } from "../labUtils";
import { MysterySpecimen } from "../specimens/MysterySpecimen";
import { Zone } from "../specimens/parts";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

/** The Lab home's daily mystery: find the part that causes trouble, then name the heuristic. */
export function Mystery() {
  const [today] = useState(() => dayNum() % MYST.length);
  const [index, setIndex] = useState(today);
  return (
    <MysteryRound
      key={index}
      index={index}
      isToday={index === today}
      onNext={() => setIndex((index + 1) % MYST.length)}
    />
  );
}

function MysteryRound({ index, isToday, onNext }) {
  const mystery = MYST[index];
  const { say, solveMystery } = useLab();
  const [phase, setPhase] = useState("find"); // find → name → done
  const [checked, setChecked] = useState([]); // zones that turned out fine
  const [tried, setTried] = useState([]); // wrong heuristics picked
  const [message, setMessage] = useState(null);
  const panelRef = useRef(null);
  const culprit = mystery.parts.find((part) => part.bad).z;

  const inspect = (zoneId) => {
    if (phase !== "find") return;
    const part = mystery.parts.find((item) => item.z === zoneId);
    if (part.bad) {
      setPhase("name");
      setMessage(null);
      say("Found it. Now name the heuristic.");
      focusIn(panelRef, ".choice");
    } else {
      setChecked((prev) => (prev.includes(zoneId) ? prev : [...prev, zoneId]));
      setMessage({ title: "Not quite: this part does its job.", text: `${part.ok} Keep looking.` });
      say(`Not quite. ${part.ok}`);
    }
  };

  const name = (id) => {
    if (id === mystery.h) {
      setPhase("done");
      setMessage(null);
      solveMystery();
      say(`Correct. ${mystery.reveal}`);
    } else {
      setTried((prev) => [...prev, id]);
      setMessage({
        title: `Not quite. ${id} is “${heuristic(id).handle}”.`,
        text: "Think about what the person needs at this exact moment.",
      });
      focusIn(panelRef, ".choice:not([disabled])");
    }
  };

  const answer = heuristic(mystery.h);
  return (
    <Stage
      title={`${isToday ? "Today’s mystery" : "Mystery"} · ${index + 1} of ${MYST.length}`}
      action={
        <button type="button" className="btn ghost sm" onClick={onNext}>
          Try another
        </button>
      }
    >
      <span className="hl-cue">{mystery.cue}</span>
      <MysterySpecimen
        id={mystery.id}
        zone={(zoneId, label, content) => (
          <Zone
            key={zoneId}
            status={
              phase !== "find" && zoneId === culprit
                ? "found"
                : checked.includes(zoneId)
                  ? "nope"
                  : ""
            }
            onPick={() => inspect(zoneId)}
          >
            <span className="vh">{label}: </span>
            {content}
          </Zone>
        )}
      />
      <div className="hl-stack hl-mystery-panel" ref={panelRef}>
        {message && <Note title={message.title}>{message.text}</Note>}
        {phase === "find" && (
          <p className="hl-soft">Tap the part of the screen that causes trouble.</p>
        )}
        {phase === "name" && (
          <>
            <p>
              <b>Found it.</b> Which heuristic does it break?
            </p>
            <div className="hl-opts">
              {mystery.options.map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`choice ${tried.includes(id) ? "wrong" : ""}`}
                  disabled={tried.includes(id)}
                  onClick={() => name(id)}
                >
                  <span className="num">{id}</span>
                  {heuristic(id).name}
                </button>
              ))}
            </div>
          </>
        )}
        {phase === "done" && (
          <>
            <Note ok title={`${answer.id} ${answer.name}: “${answer.handle}”`}>
              {mystery.reveal}
            </Note>
            <div className="hl-row">
              <Link to={lab(answer.id)} className="btn">
                Learn this one
              </Link>
              <button type="button" className="btn ghost" onClick={onNext}>
                Next mystery
              </button>
            </div>
          </>
        )}
      </div>
    </Stage>
  );
}
