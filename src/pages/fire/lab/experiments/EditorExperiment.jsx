// 03 · User Control and Freedom: a poster editor without, then with, undo and history.
import { useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note } from "../components/ui";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

// [background, text colour, name]
const COLOURS = [
  ["#f4efe4", "#17150f", "Cream"],
  ["#2747d6", "#ffffff", "Blue"],
  ["#ffd23f", "#17150f", "Yellow"],
  ["#17150f", "#f2eee6", "Black"],
];
const MODES = [
  ["none", "A · No way back"],
  ["undo", "B · Undo and history"],
];
const START = { title: "Summer Fair", colour: 0, big: false, sticker: false, photo: true };
const CLEARED = { title: "", colour: 0, big: false, sticker: false, photo: false };
const freshHistory = () => [{ poster: START, label: "Original" }];

function Poster({ poster }) {
  const [background, colour] = COLOURS[poster.colour];
  const empty = !poster.title && !poster.photo && !poster.sticker;
  return (
    <div
      className={`hl-poster ${empty ? "empty" : ""}`}
      style={empty ? undefined : { background, color: colour }}
    >
      {poster.sticker && <span className="hl-poster-sticker">Free entry</span>}
      {poster.photo ? <span className="hl-poster-photo" aria-hidden="true" /> : <span />}
      <span className="hl-poster-title" style={{ fontSize: poster.big ? 40 : 28 }}>
        {poster.title || (empty ? "Empty canvas" : "")}
      </span>
      <small>{poster.title ? "Sat 14 June · Riverside Park" : ""}</small>
    </div>
  );
}

export function EditorExperiment({ hid }) {
  const { unlock, finishExperiment } = useLab();
  const [mode, setMode] = useState("none");
  const [poster, setPoster] = useState(START);
  const [history, setHistory] = useState(freshHistory);
  const [at, setAt] = useState(0);
  const [edits, setEdits] = useState(0);
  const [cleared, setCleared] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState(null); // { ok, title, text, undo }
  const [done, setDone] = useState({ none: false, undo: false });
  const toolsRef = useRef(null);

  const start = (nextMode) => {
    setMode(nextMode);
    setPoster(START);
    setHistory(freshHistory());
    setAt(0);
    setEdits(0);
    setCleared(false);
    setEditing(false);
    setMessage(null);
  };

  const commit = (next, label) => {
    setPoster(next);
    if (mode === "undo") {
      const kept = history.slice(0, at + 1);
      setHistory([...kept, { poster: next, label }]);
      setAt(kept.length);
    }
    setEdits((count) => count + 1);
  };

  // Getting the poster back after clearing it is the point of version B.
  const restore = (index) => {
    const restored = history[index].poster;
    setAt(index);
    setPoster(restored);
    if (cleared && (restored.title || restored.photo)) {
      setCleared(false);
      setDone((prev) => ({ ...prev, undo: true }));
      setMessage({
        ok: true,
        title: "Back in one tap.",
        text: "Same slip as version A, but this time it cost you nothing. That safety is what makes people willing to explore.",
      });
      unlock("undo");
      if (done.none) finishExperiment(hid);
    }
  };

  const act = (action) => {
    setMessage(null);
    const next = COLOURS[(poster.colour + 1) % COLOURS.length];
    if (action === "colour")
      commit({ ...poster, colour: (poster.colour + 1) % COLOURS.length }, `Colour: ${next[2]}`);
    if (action === "big")
      commit({ ...poster, big: !poster.big }, poster.big ? "Smaller title" : "Bigger title");
    if (action === "sticker")
      commit(
        { ...poster, sticker: !poster.sticker },
        poster.sticker ? "Removed sticker" : "Added sticker",
      );
    if (action === "photo")
      commit({ ...poster, photo: !poster.photo }, poster.photo ? "Removed photo" : "Added photo");
    if (action === "clear") {
      commit(CLEARED, "Cleared canvas");
      setCleared(true);
      if (mode === "none") {
        setDone((prev) => ({ ...prev, none: true }));
        setMessage({
          ok: false,
          title: "Your poster is gone.",
          text: "There’s no undo and no history. You’d have to rebuild it from memory. Switch to version B to compare.",
        });
      } else {
        setMessage({ ok: false, title: "Canvas cleared.", undo: true });
      }
    }
  };

  const saveTitle = () => {
    const title = draft.slice(0, 40);
    setEditing(false);
    setMessage(null);
    commit({ ...poster, title }, `Title: ${title}`);
  };

  const visibleFrom = Math.max(0, history.length - 6);
  const hint =
    edits < 3 && !cleared
      ? `Make ${3 - edits} more change${3 - edits === 1 ? "" : "s"}, then press Clear canvas.`
      : cleared
        ? "Now try to get your poster back."
        : "Now press Clear canvas.";

  return (
    <ExperimentFrame
      number="03"
      name="Poster editor"
      onReset={() => {
        setDone({ none: false, undo: false });
        start("none");
      }}
      switcher={
        <ModeSwitch
          modes={MODES}
          mode={mode}
          done={{ none: done.none || undefined, undo: done.undo || undefined }}
          label="Editor version"
          onChange={start}
        />
      }
      screen={<Poster poster={poster} />}
    >
      <div className="hl-m" ref={toolsRef}>
        <div className="hl-m-pad hl-m-stack tight">
          {mode === "undo" && (
            <div className="hl-m-row">
              <button
                type="button"
                className="hl-m-b o"
                disabled={at === 0}
                onClick={() => restore(at - 1)}
              >
                ↶ Undo
              </button>
              <button
                type="button"
                className="hl-m-b o"
                disabled={at >= history.length - 1}
                onClick={() => {
                  setAt(at + 1);
                  setPoster(history[at + 1].poster);
                }}
              >
                ↷ Redo
              </button>
            </div>
          )}
          {editing && (
            <div className="hl-m-row">
              <label htmlFor="hl-poster-title" className="vh">
                Poster title
              </label>
              <input
                id="hl-poster-title"
                className="hl-m-field grow"
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
              <button type="button" className="hl-m-b" onClick={saveTitle}>
                Save
              </button>
              <button
                type="button"
                className="hl-m-b o"
                onClick={() => {
                  setEditing(false);
                  setMessage({
                    ok: true,
                    title: "Cancelled.",
                    text: "Your title is unchanged. Cancel is a small exit, but it counts.",
                  });
                }}
              >
                Cancel
              </button>
            </div>
          )}
          <div className="hl-m-row">
            <button type="button" className="hl-m-b o" onClick={() => act("colour")}>
              Colour: {COLOURS[poster.colour][2]}
            </button>
            <button type="button" className="hl-m-b o" onClick={() => act("big")}>
              {poster.big ? "Smaller" : "Bigger"} title
            </button>
            <button type="button" className="hl-m-b o" onClick={() => act("sticker")}>
              {poster.sticker ? "Remove" : "Add"} sticker
            </button>
            <button type="button" className="hl-m-b o" onClick={() => act("photo")}>
              {poster.photo ? "Remove" : "Add"} photo
            </button>
            <button
              type="button"
              className="hl-m-b o"
              onClick={() => {
                setDraft(poster.title);
                setEditing(true);
                focusIn(toolsRef, "#hl-poster-title");
              }}
            >
              Edit title
            </button>
            <button type="button" className="hl-m-b o" onClick={() => act("clear")}>
              Clear canvas
            </button>
          </div>
          {mode === "undo" && history.length > 1 && (
            <div>
              <small>
                <b>History</b>
              </small>
              <ol className="hl-history">
                {history.slice(visibleFrom).map((entry, k) => {
                  const index = visibleFrom + k;
                  return (
                    <li key={index} className={index === at ? "current" : ""}>
                      <span>
                        {index + 1}. {entry.label}
                      </span>
                      {index === at ? (
                        <small>current</small>
                      ) : (
                        <button
                          type="button"
                          className="hl-m-b l sm"
                          onClick={() => restore(index)}
                        >
                          Restore
                        </button>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </div>
      {message && (
        <Note ok={message.ok} title={message.title}>
          {message.text}
          {message.undo && (
            <button type="button" className="btn sm" onClick={() => restore(at - 1)}>
              Undo
            </button>
          )}
        </Note>
      )}
      <p className="hl-caption">{hint}</p>
    </ExperimentFrame>
  );
}
