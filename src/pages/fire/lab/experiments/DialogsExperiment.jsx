// 04 · Consistency and Standards: eight save dialogs, all different vs all the same.
import { useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { plural, secs } from "../labUtils";
import { useLab } from "../state/LabContext";
import { focusIn, useTimers } from "../useTimers";

// save/discard labels, which side Save sits on, and which button looks primary.
const MIXED = [
  {
    q: "Save changes to “Budget 2026”?",
    save: "Save",
    discard: "Don’t save",
    side: "r",
    primary: "save",
  },
  {
    q: "Keep your edits to “Trip notes”?",
    save: "Keep",
    discard: "Discard",
    side: "l",
    primary: "save",
  },
  {
    q: "Apply changes to “Logo draft”?",
    save: "Apply",
    discard: "Revert",
    side: "r",
    primary: "discard",
  },
  {
    q: "Keep your changes to “Invoice 118”?",
    save: "Yes",
    discard: "No",
    side: "l",
    primary: "discard",
  },
  {
    q: "Save “Reading list” before closing?",
    save: "Save",
    discard: "Discard changes",
    side: "l",
    primary: "save",
  },
  {
    q: "Store your work on “Q4 plan”?",
    save: "OK",
    discard: "Close without saving",
    side: "r",
    primary: "discard",
  },
  {
    q: "Hang on to edits in “Holiday photos”?",
    save: "Keep edits",
    discard: "Throw away",
    side: "l",
    primary: "discard",
  },
  {
    q: "Save changes to “Recipe ideas”?",
    save: "Save",
    discard: "Don’t save",
    side: "r",
    primary: "save",
  },
];
const DOCS = [
  "Budget 2026",
  "Trip notes",
  "Logo draft",
  "Invoice 118",
  "Reading list",
  "Q4 plan",
  "Holiday photos",
  "Recipe ideas",
];
const MODES = [
  ["mixed", "A · Every dialog different"],
  ["same", "B · One consistent pattern"],
];
const ROUNDS = 8;

const dialogFor = (mode, index) =>
  mode === "mixed"
    ? MIXED[index]
    : {
        q: `Save changes to “${DOCS[index]}”?`,
        save: "Save",
        discard: "Don’t save",
        side: "r",
        primary: "save",
      };

export function DialogsExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("mixed");
  const [index, setIndex] = useState(-1); // -1: not started
  const [live, setLive] = useState(false);
  const [flash, setFlash] = useState("");
  const [lost, setLost] = useState(0);
  const [results, setResults] = useState({}); // mode → { avg, lost }
  const times = useRef([]);
  const shownAt = useRef(0);
  const screenRef = useRef(null);
  const { later, clear } = useTimers();

  const stop = (nextMode) => {
    clear();
    setMode(nextMode);
    setIndex(-1);
    setLive(false);
  };

  // A short, slightly random pause before each dialog, so you can't anticipate it.
  const showNext = () => {
    setLive(false);
    later(
      () => {
        shownAt.current = performance.now();
        setLive(true);
        focusIn(screenRef, "[role=dialog]");
      },
      550 + Math.random() * 500,
    );
  };

  const begin = () => {
    clear();
    times.current = [];
    setLost(0);
    setFlash("");
    setIndex(0);
    showNext();
  };

  const choose = (saved) => {
    times.current.push(performance.now() - shownAt.current);
    const nextLost = lost + (saved ? 0 : 1);
    setLost(nextLost);
    const text = saved ? "✓ Saved" : "✗ Changes thrown away";
    setFlash(text);
    say(text);
    if (index + 1 >= ROUNDS) {
      const avg = times.current.reduce((sum, ms) => sum + ms, 0) / times.current.length;
      const next = { ...results, [mode]: { avg, lost: nextLost } };
      setResults(next);
      setLive(false);
      setIndex(-1);
      say(`Done. Average ${secs(avg)}, ${nextLost} lost.`);
      if (Object.keys(next).length === MODES.length) finishExperiment(hid);
      return;
    }
    setIndex(index + 1);
    showNext();
  };

  const running = index >= 0;
  const count = Object.keys(results).length;
  const dialog = running && live ? dialogFor(mode, index) : null;
  const button = (kind) => (
    <button
      type="button"
      className={`hl-m-b ${dialog.primary === kind ? "" : "o"}`}
      onClick={() => choose(kind === "save")}
    >
      {kind === "save" ? dialog.save : dialog.discard}
    </button>
  );

  return (
    <ExperimentFrame
      number="04"
      name="Save dialogs"
      onReset={() => {
        setResults({});
        stop("mixed");
      }}
      switcher={
        <ModeSwitch modes={MODES} mode={mode} done={results} disabled={running} onChange={stop} />
      }
      screen={
        <div className="hl-m hl-m-backdrop hl-m-stage" ref={screenRef}>
          {!running ? (
            <div className="hl-m-center">
              <b className="hl-m-strong">
                8 dialogs. Each time, press the button that saves your work.
              </b>
              <small>Be quick, but don’t lose anything.</small>
              <button type="button" className="hl-m-b" onClick={begin}>
                Start
              </button>
            </div>
          ) : !dialog ? (
            <b className={flash.startsWith("✗") ? "hl-m-bad" : "hl-m-good"}>
              {flash || "Get ready…"}
            </b>
          ) : (
            <div
              className="hl-m-dialog hl-m-pad hl-m-stack tight"
              role="dialog"
              aria-label={dialog.q}
              tabIndex={-1}
            >
              <b className="hl-m-strong">{dialog.q}</b>
              <small>You have unsaved changes.</small>
              <div className="hl-m-row end">
                {dialog.side === "r" ? (
                  <>
                    {button("discard")}
                    {button("save")}
                  </>
                ) : (
                  <>
                    {button("save")}
                    {button("discard")}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      }
    >
      <p className="hl-soft">
        {running
          ? `Dialog ${Math.min(index + 1, ROUNDS)} of ${ROUNDS} · work lost: ${lost}`
          : "Your average time and any lost work are recorded."}
      </p>
      {count > 0 && (
        <ResultsTable
          heads={["Dialogs", "Average time", "Work lost"]}
          rows={MODES.filter(([id]) => results[id]).map(([id, name]) => [
            name,
            secs(results[id].avg),
            `${results[id].lost} of ${ROUNDS}`,
          ])}
        />
      )}
      {count === 2 ? (
        <Note ok title="What just happened">
          In A you averaged {secs(results.mixed.avg)} and lost {plural(results.mixed.lost, "file")};
          in B, {secs(results.same.avg)} and {results.same.lost}. In A you had to read every dialog,
          because the place, word and colour of Save kept changing. In B your hand learned where to
          go after two or three dialogs. Consistency lets habits work for you.
        </Note>
      ) : (
        count === 1 && <p className="hl-caption">Now play the other version.</p>
      )}
    </ExperimentFrame>
  );
}
