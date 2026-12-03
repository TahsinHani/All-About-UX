// 08 · Aesthetic and Minimalist Design: find your train on a cluttered vs a clean board.
import { useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { secs, shuffle } from "../labUtils";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

const DESTINATIONS = [
  "York",
  "Manchester Piccadilly",
  "Sheffield",
  "Newcastle",
  "Liverpool Lime Street",
  "Hull",
  "Edinburgh",
  "Birmingham New Street",
  "Scarborough",
  "Doncaster",
  "Harrogate",
];
const STOPS = [
  "Wakefield",
  "Selby",
  "Dewsbury",
  "Castleford",
  "Howden",
  "Batley",
  "Brough",
  "Pontefract",
];
const OPERATORS = ["Northline", "CrossCountry Rail", "TransPennine Way"];
const MODES = [
  ["busy", "A · Cluttered screen"],
  ["clean", "B · Clean screen"],
];
const pad = (n) => String(n).padStart(2, "0");
const clock = (minutes) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

/** A fresh, shuffled board with Leeds somewhere in the middle. */
/** One tappable row on the board. */
function BoardRow({ className, missed, onPick, children }) {
  return (
    <button
      type="button"
      data-row
      className={`hl-z ${className} ${missed ? "nope" : ""}`}
      onClick={onPick}
    >
      {children}
    </button>
  );
}

function buildBoard(count) {
  const names = shuffle(DESTINATIONS).slice(0, count - 1);
  names.splice(2 + Math.floor(Math.random() * (count - 3)), 0, "Leeds");
  let minutes = 14 * 60 + 1;
  return names.map((destination) => {
    minutes += 2 + Math.floor(Math.random() * 5);
    return {
      destination,
      time: clock(minutes),
      platform: 1 + Math.floor(Math.random() * 12),
      via: shuffle(STOPS).slice(0, 3).join(", "),
      operator: OPERATORS[Math.floor(Math.random() * OPERATORS.length)],
      status: Math.random() < 0.25 ? `Exp ${clock(minutes + 4)}` : "On time",
    };
  });
}

export function TrainsExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("busy");
  const [rows, setRows] = useState([]);
  const [live, setLive] = useState(false);
  const [missed, setMissed] = useState([]); // indexes tapped by mistake
  const [message, setMessage] = useState(null);
  const [results, setResults] = useState({}); // mode → { time, wrong }
  const shownAt = useRef(0);
  const boardRef = useRef(null);

  const start = (nextMode) => {
    setMode(nextMode);
    setLive(false);
    setMessage(null);
  };

  const showBoard = () => {
    setRows(buildBoard(mode === "busy" ? 10 : 6));
    setMissed([]);
    setMessage(null);
    setLive(true);
    shownAt.current = performance.now();
    focusIn(boardRef, "[data-row]");
  };

  // event.timeStamp shares performance.now()’s clock, so it times the tap itself.
  const pick = (row, index, tappedAt) => {
    if (!live) return;
    if (row.destination !== "Leeds") {
      setMissed((prev) => [...prev, index]);
      say(`That’s the ${row.destination} train.`);
      return;
    }
    const run = { time: tappedAt - shownAt.current, wrong: missed.length };
    const next = { ...results, [mode]: run };
    setResults(next);
    setLive(false);
    const title = `Found it in ${secs(run.time)}.`;
    const text = `The ${row.time} to Leeds, platform ${row.platform}.`;
    setMessage({ ok: true, title, text });
    say(`${title} ${text}`);
    if (Object.keys(next).length === MODES.length) finishExperiment(hid);
  };

  const count = Object.keys(results).length;
  let board;
  if (!live) {
    board = (
      <div className="hl-m hl-m-board hl-board-intro">
        <b>
          Your train: <span className="hl-board-yellow">Leeds</span>
        </b>
        <small>Tap its row on the board as soon as you find it.</small>
        <button type="button" className="hl-m-b hl-board-go" onClick={showBoard}>
          Show the board
        </button>
      </div>
    );
  } else if (mode === "clean") {
    board = (
      <div className="hl-m hl-m-board" ref={boardRef}>
        <div className="hl-m-pad hl-m-stack tighter">
          <small className="hl-board-soft">Departures</small>
          {rows.map((row, index) => (
            <BoardRow
              key={`${row.destination}-${index}`}
              missed={missed.includes(index)}
              onPick={(event) => pick(row, index, event.timeStamp)}
              className="hl-board-row"
            >
              <>
                <b className="hl-board-time">{row.time}</b>
                <b className="hl-board-dest">{row.destination}</b>
                <span className="hl-nowrap">
                  Plat <b style={{ fontSize: 20 }}>{row.platform}</b>
                </span>
              </>
            </BoardRow>
          ))}
          <small className="hl-board-soft">More departures ›</small>
        </div>
      </div>
    );
  } else {
    board = (
      <div className="hl-m hl-m-board busy" ref={boardRef}>
        <div className="hl-board-busy">
          <div className="hl-board-ads">
            <span style={{ background: "#e8336d" }}>2 for 1 coffee at Platform Café</span>
            <span style={{ background: "#26b5a6" }}>
              Get the RailGo app and win a weekend in Paris
            </span>
          </div>
          <span className="hl-board-ticker">
            ⚠ Engineering works 23–24 Dec · Lift on platform 4 out of order · Mind the gap · 7 °C
          </span>
          <span className="hl-board-grid head">
            <span>Time</span>
            <span>Dest</span>
            <span>Calling at</span>
            <span>Operator</span>
            <span>Plt</span>
            <span>Exp</span>
          </span>
          {rows.map((row, index) => (
            <BoardRow
              key={`${row.destination}-${index}`}
              missed={missed.includes(index)}
              onPick={(event) => pick(row, index, event.timeStamp)}
              className="hl-board-grid"
            >
              {[row.time, row.destination, row.via, row.operator, row.platform, row.status].map(
                (cell, k) => (
                  <span key={k}>{cell}</span>
                ),
              )}
            </BoardRow>
          ))}
          <span className="hl-board-wifi">
            Free Wi-Fi: connect to STATION_GUEST · Lost property at the ticket office · Taxis from
            the east exit
          </span>
        </div>
      </div>
    );
  }

  return (
    <ExperimentFrame
      number="08"
      name="Departure board"
      onReset={() => {
        setResults({});
        start("busy");
      }}
      switcher={
        <ModeSwitch modes={MODES} mode={mode} done={results} disabled={live} onChange={start} />
      }
      screen={board}
    >
      <p className="hl-soft">
        {live
          ? "Find the train to Leeds and tap it."
          : "The timer starts when the board appears. The rows are shuffled every time."}
      </p>
      {message && (
        <Note ok={message.ok} title={message.title}>
          {message.text}
        </Note>
      )}
      {count > 0 && (
        <ResultsTable
          heads={["Screen", "Time to find", "Wrong taps"]}
          rows={MODES.filter(([id]) => results[id]).map(([id, name]) => [
            name,
            secs(results[id].time),
            results[id].wrong,
          ])}
        />
      )}
      {count === 2 ? (
        <Note ok title="What just happened">
          Cluttered: {secs(results.busy.time)}. Clean: {secs(results.clean.time)}. Same trains, same
          question. On the cluttered screen your eyes had to get past adverts, notices and four
          columns you didn’t need. On the clean one, destination, time and platform were all there
          was.
        </Note>
      ) : (
        count === 1 && !live && <p className="hl-caption">Now try the other screen.</p>
      )}
    </ExperimentFrame>
  );
}
