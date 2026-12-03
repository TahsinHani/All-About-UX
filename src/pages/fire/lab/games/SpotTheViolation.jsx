import { useRef, useState } from "react";
import { Link } from "../../../../components/Link";
import { H, SPOT } from "../../../../data/fire/lab/content";
import { LabHero, Note, Stage } from "../components/ui";
import { heuristic, lab } from "../labUtils";
import { Zone } from "../specimens/parts";
import { SpotSpecimen } from "../specimens/SpotSpecimen";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

export function SpotTheViolation() {
  const [round, setRound] = useState(0);
  const [play, setPlay] = useState(0); // bumps to restart the same round
  return (
    <>
      <LabHero
        crumb={
          <>
            <Link to={lab("play")}>Play</Link> / Spot the Violation
          </>
        }
        title="Spot the Violation"
      >
        <p className="lede">
          Tap any part of the screen to inspect it. Name the heuristic it breaks and why, or say
          it’s fine. Not everything odd is a violation.
        </p>
      </LabHero>
      <div className="wrap hl-game-wrap">
        <div className="hl-seg" role="group" aria-label="Round">
          {SPOT.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === round}
              onClick={() => {
                setRound(i);
                setPlay((n) => n + 1);
              }}
            >
              Round {i + 1}: {item.title}
            </button>
          ))}
        </div>
        <SpotRound
          key={`${round}-${play}`}
          round={SPOT[round]}
          isLast={round === SPOT.length - 1}
          onReplay={() => setPlay((n) => n + 1)}
          onNext={() => {
            setRound((round + 1) % SPOT.length);
            setPlay((n) => n + 1);
          }}
        />
      </div>
    </>
  );
}

function SpotRound({ round, isLast, onReplay, onNext }) {
  const { say, unlock, finishSpotRound } = useLab();
  const violations = round.zones.filter((zone) => zone.h);
  const maxScore = violations.length * 3;
  const [found, setFound] = useState([]); // violation zone ids, in the order found
  const [decoysFlagged, setDecoysFlagged] = useState([]);
  const [selected, setSelected] = useState(null);
  const [phase, setPhase] = useState("idle"); // idle → pick → why → result
  const [note, setNote] = useState(null); // { ok, title, text }
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const panelRef = useRef(null);
  const [selectedLabel, setSelectedLabel] = useState("");

  const zone = round.zones.find((item) => item.z === selected);
  const focusPanel = () => focusIn(panelRef, ".choice, .btn");

  const inspect = (zoneId, label) => {
    if (over) return;
    const target = round.zones.find((item) => item.z === zoneId);
    if (found.includes(zoneId)) {
      setNote({ ok: true, title: "Already found.", text: target.why });
      setPhase("idle");
      setSelected(null);
      return;
    }
    setSelected(zoneId);
    setSelectedLabel(label);
    setPhase("pick");
    setNote(null);
    focusPanel();
  };

  const pick = (choice) => {
    if (zone.decoy) {
      if (choice === "fine") {
        setNote({ ok: true, title: "Good call: that’s fine.", text: zone.decoy });
        say(`Good call: that’s fine. ${zone.decoy}`);
      } else {
        if (!decoysFlagged.includes(zone.z)) {
          setDecoysFlagged([...decoysFlagged, zone.z]);
          setScore((value) => Math.max(0, value - 1));
        }
        const text = `${zone.decoy} Not everything unusual is a violation.`;
        setNote({ ok: false, title: "That’s a decoy. −1", text });
        say(`That’s a decoy. ${text}`);
      }
      setPhase("result");
      focusPanel();
      return;
    }
    if (choice === "fine") {
      setNote({
        ok: false,
        title: "Look again.",
        text: "Something here causes trouble for people.",
      });
      setPhase("result");
      setSelected(null);
      focusPanel();
      return;
    }
    const right = choice === zone.h;
    setFound([...found, zone.z]);
    setScore((value) => value + (right ? 2 : 1));
    unlock("first-find");
    setNote(
      right
        ? { ok: true, title: `Right: ${zone.h} ${heuristic(zone.h).name}. +2` }
        : {
            ok: false,
            title: `Found a problem (+1), but it’s mainly ${zone.h} ${heuristic(zone.h).name}.`,
            text: `“${heuristic(zone.h).handle}”`,
          },
    );
    setPhase("why");
    focusPanel();
  };

  const explain = (reasonIndex) => {
    const right = reasonIndex === zone.ra;
    if (right) setScore((value) => value + 1);
    setNote({
      ok: right,
      title: right ? "Exactly. +1" : "Not quite.",
      text: zone.why,
      all: found.length === violations.length,
    });
    setPhase("result");
    say(right ? "Exactly." : `Not quite. ${zone.why}`);
    focusPanel();
  };

  const finish = () => {
    setOver(true);
    finishSpotRound(round.id, score, !decoysFlagged.length && found.length > 0);
    say(`Round complete. ${score} of ${maxScore} points.`);
    focusPanel();
  };

  const header = (
    <div className="hl-score apart">
      <span>
        <b>{score}</b> points
      </span>
      <span className="hl-placard">
        Found {found.length} of {violations.length}
      </span>
    </div>
  );

  let panel;
  if (over) {
    const missed = violations.filter((item) => !found.includes(item.z));
    panel = (
      <div className="hl-stack">
        <span className="hl-placard">Round complete</span>
        <div className="hl-score">
          <b>{score}</b>
          <span>of {maxScore} points</span>
        </div>
        <p className="hl-soft">
          Found {found.length} of {violations.length} problems
          {decoysFlagged.length
            ? `, flagged ${decoysFlagged.length} decoy${decoysFlagged.length > 1 ? "s" : ""}`
            : ", no decoys flagged"}
          .
        </p>
        {missed.length ? (
          <>
            <b>You missed</b>
            <ol className="hl-pinlist">
              {missed.map((item) => (
                <li key={item.z}>
                  <span>
                    <b>
                      {item.h} {heuristic(item.h).name}
                    </b>
                    <br />
                    <span className="hl-soft">{item.why}</span>
                  </span>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <Note ok title="You found every problem." />
        )}
        <div className="hl-row">
          <button type="button" className="btn ghost" onClick={onReplay}>
            Replay round
          </button>
          <button type="button" className="btn" onClick={onNext}>
            {isLast ? "Back to round 1" : "Next round"}
          </button>
        </div>
      </div>
    );
  } else if (phase === "idle") {
    panel = (
      <>
        {header}
        {note ? (
          <Note ok={note.ok} title={note.title}>
            {note.text}
          </Note>
        ) : (
          <p className="hl-soft">
            {round.task} There are {violations.length} problems hidden in this screen.
          </p>
        )}
        <button type="button" className="btn ghost hl-start" onClick={finish}>
          Finish round
        </button>
      </>
    );
  } else if (phase === "pick") {
    panel = (
      <>
        {header}
        <p>
          <span className="hl-placard">Inspecting</span>
          <br />
          <b>{selectedLabel}</b>. Which heuristic does it break?
        </p>
        <div className="hl-hgrid">
          {H.map((item) => (
            <button key={item.id} type="button" className="choice" onClick={() => pick(item.id)}>
              <span className="num">{item.id}</span>
              {item.name}
            </button>
          ))}
          <button type="button" className="choice span" onClick={() => pick("fine")}>
            Nothing wrong here
          </button>
        </div>
      </>
    );
  } else if (phase === "why") {
    panel = (
      <>
        {header}
        <Note ok={note.ok} title={note.title}>
          {note.text}
        </Note>
        <b>Why does it cause trouble?</b>
        <div className="hl-opts">
          {zone.r.map((reason, i) => (
            <button key={reason} type="button" className="choice" onClick={() => explain(i)}>
              {reason}
            </button>
          ))}
        </div>
      </>
    );
  } else {
    panel = (
      <>
        {header}
        <Note ok={note.ok} title={note.title}>
          {note.text}
        </Note>
        {note.all && (
          <p className="hl-soft">That’s every problem. Press Keep inspecting, then Finish round.</p>
        )}
        <button
          type="button"
          className="btn ghost hl-start"
          onClick={() => {
            setPhase("idle");
            setSelected(null);
            setNote(null);
          }}
        >
          Keep inspecting
        </button>
      </>
    );
  }

  return (
    <div className="hl-game">
      <Stage title={round.title} action={<span className="hl-caption">Fictional product</span>}>
        <span className="hl-cue">{round.task}</span>
        <SpotSpecimen
          id={round.id}
          zone={(zoneId, label, content) => {
            const order = found.indexOf(zoneId);
            return (
              <Zone
                key={zoneId}
                status={order >= 0 ? "found" : decoysFlagged.includes(zoneId) ? "nope" : ""}
                pin={order >= 0 ? order + 1 : undefined}
                pressed={!over && selected === zoneId}
                onPick={() => inspect(zoneId, label)}
              >
                <span className="vh">{label}: </span>
                {content}
              </Zone>
            );
          }}
        />
      </Stage>
      <div className="hl-side hl-stack" ref={panelRef} tabIndex={-1}>
        {panel}
      </div>
    </div>
  );
}
