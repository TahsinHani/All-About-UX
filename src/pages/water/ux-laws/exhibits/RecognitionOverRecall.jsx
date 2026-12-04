// No. 12 Recognition over Recall: memorise eight icons, name them from memory, then pick them
// out of a grid of sixteen.
import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icons";
import { CompareVersions, ExperimentFrame, Feedback, InformalNote, Meter } from "../components/ui";
import { shuffle } from "../uxLawsData";

const SHOWN = [
  { id: "Home", icon: "house", words: ["home", "house"] },
  { id: "Search", icon: "search", words: ["search", "magnifier", "magnifying", "find", "lens"] },
  { id: "Bell", icon: "bell", words: ["bell", "notification", "notifications", "alert", "alerts"] },
  { id: "Settings", icon: "settings", words: ["settings", "gear", "cog", "preferences"] },
  { id: "Mail", icon: "mail", words: ["mail", "email", "envelope", "message", "inbox", "letter"] },
  { id: "Trash", icon: "trash", words: ["trash", "bin", "delete", "garbage", "rubbish"] },
  { id: "Calendar", icon: "calendar", words: ["calendar", "date", "schedule"] },
  { id: "Camera", icon: "camera", words: ["camera", "photo", "photos", "picture"] },
];
const DECOYS = [
  { id: "Heart", icon: "heart" },
  { id: "Star", icon: "star" },
  { id: "Map", icon: "map" },
  { id: "Phone", icon: "phone" },
  { id: "Lock", icon: "lock" },
  { id: "Cloud", icon: "cloud" },
  { id: "Music", icon: "music" },
  { id: "User", icon: "user" },
];
const SECONDS = 6;

function IconsExperiment({ onComplete }) {
  const [phase, setPhase] = useState("idle"); // idle → show → recall → recognise → result
  const [left, setLeft] = useState(SECONDS);
  const [shown, setShown] = useState(SHOWN);
  const [grid, setGrid] = useState(() => shuffle([...SHOWN, ...DECOYS]));
  const [typed, setTyped] = useState("");
  const [recalled, setRecalled] = useState([]);
  const [picked, setPicked] = useState([]);
  const timer = useRef(undefined);
  const input = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);
  useEffect(() => {
    if (phase === "recall") input.current?.focus();
  }, [phase]);

  const start = () => {
    setShown(shuffle(SHOWN));
    setRecalled([]);
    setPicked([]);
    setTyped("");
    setPhase("show");
    setLeft(SECONDS);
    clearInterval(timer.current);
    timer.current = setInterval(
      () =>
        setLeft((seconds) => {
          if (seconds <= 1) {
            clearInterval(timer.current);
            setPhase("recall");
            return 0;
          }
          return seconds - 1;
        }),
      1000,
    );
  };
  const addNames = (event) => {
    event.preventDefault();
    const words = typed
      .toLowerCase()
      .split(/[,\s]+/)
      .filter(Boolean);
    const found = SHOWN.filter((item) => words.some((word) => item.words.includes(word))).map(
      (item) => item.id,
    );
    setRecalled((list) => Array.from(new Set([...list, ...found])));
    setTyped("");
  };
  const reset = () => {
    clearInterval(timer.current);
    setPhase("idle");
    setRecalled([]);
    setPicked([]);
  };
  const toggle = (id) =>
    setPicked((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  const hits = picked.filter((id) => SHOWN.some((item) => item.id === id)).length;
  const falseAlarms = picked.length - hits;

  return (
    <ExperimentFrame
      title="remember the icons"
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">Icons remembered (of 8)</span>
          <Meter
            label="Recall — from memory"
            value={recalled.length}
            max={8}
            display={phase === "idle" || phase === "show" ? "—" : `${recalled.length} / 8`}
          />
          <Meter
            label="Recognition — pick from a grid"
            value={phase === "result" ? hits : 0}
            max={8}
            display={phase === "result" ? `${hits} / 8` : "—"}
            tone="signal"
          />
          {phase === "result" ? (
            <Feedback
              tone="correct"
              kicker="What you just felt"
              title={
                hits > recalled.length
                  ? "Seeing them doubled what you could find"
                  : "Recognition was at least as easy"
              }
            >
              From memory you named {recalled.length}; with the icons in front of you, you found{" "}
              {hits}
              {falseAlarms ? ` (and picked ${falseAlarms} you never saw)` : ""}. A visible menu
              turns a recall test into a recognition test — that’s why good interfaces show options
              instead of asking people to remember them.
            </Feedback>
          ) : (
            <p className="text-[15px] text-ink-soft">
              Eight icons for {SECONDS} seconds. First name as many as you can from memory, then
              pick them out of a grid.
            </p>
          )}
          <InformalNote />
        </>
      }
    >
      {phase === "idle" && (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[15em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            Eight icons. {SECONDS} seconds. Then two ways to remember them.
          </strong>
          <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={start}>
            Show the icons
          </button>
        </div>
      )}
      {phase === "show" && (
        <div className="flex flex-col gap-3" aria-live="polite">
          <span className="lm-placard">Memorise · {left}s</span>
          <div className="grid grid-cols-4 gap-2">
            {shown.map(({ id, icon }) => (
              <div key={id} className="lm-icon-tile">
                <Icon name={icon} size={30} />
                <span className="text-[13px]">{id}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {phase === "recall" && (
        <div className="flex flex-col gap-3">
          <strong className="font-display text-2xl">
            Step 1 · Recall. Name every icon you remember.
          </strong>
          <form onSubmit={addNames} className="flex gap-2">
            <label htmlFor="lm-rr-input" className="vh">
              Icon name
            </label>
            <input
              id="lm-rr-input"
              ref={input}
              className="lm-field"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder="e.g. bell, then Enter"
              autoComplete="off"
              autoCapitalize="none"
            />
            <button type="submit" className="lm-btn lm-btn-ink">
              Add
            </button>
          </form>
          <div className="flex min-h-[40px] flex-wrap gap-2" aria-live="polite">
            {recalled.map((id) => (
              <span key={id} className="lm-badge">
                {id}
              </span>
            ))}
            {recalled.length === 0 && (
              <span className="text-[14px] text-ink-muted">
                Matched names appear here. Synonyms count (“gear” for settings).
              </span>
            )}
          </div>
          <button
            type="button"
            className="lm-btn lm-btn-primary self-start"
            onClick={() => {
              setGrid(shuffle([...SHOWN, ...DECOYS]));
              setPhase("recognise");
            }}
          >
            That’s all I remember
          </button>
        </div>
      )}
      {phase === "recognise" && (
        <div className="flex flex-col gap-3">
          <strong className="font-display text-2xl">
            Step 2 · Recognition. Tap the ones you saw.
          </strong>
          <div className="grid grid-cols-4 gap-2" role="group" aria-label="Icons">
            {grid.map(({ id, icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={picked.includes(id)}
                aria-label={id}
                onClick={() => toggle(id)}
                className="lm-icon-tile lm-icon-pick"
              >
                <Icon name={icon} size={28} />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="lm-btn lm-btn-primary self-start"
            disabled={!picked.length}
            onClick={() => {
              setPhase("result");
              onComplete();
            }}
          >
            Done — {picked.length} picked
          </button>
        </div>
      )}
      {phase === "result" && (
        <button type="button" className="lm-btn lm-btn-primary self-start" onClick={start}>
          Try again
        </button>
      )}
    </ExperimentFrame>
  );
}

/** Exporting a document: by typed command, or from a visible menu. */
function ExportDemo({ menu }) {
  const [command, setCommand] = useState("");
  const [message, setMessage] = useState("");
  if (menu) {
    return (
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Export as…</span>
        <div className="flex flex-wrap gap-2">
          {["PDF", "Word", "Markdown", "Plain text"].map((format) => (
            <button
              key={format}
              type="button"
              className="lm-btn lm-btn-s"
              onClick={() => setMessage(`Exported as ${format}.`)}
            >
              {format}
            </button>
          ))}
        </div>
        <p role="status" className="min-h-[22px] text-[14px] font-semibold">
          {message}
        </p>
      </div>
    );
  }
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        setMessage(
          command.trim() === "/export --format=pdf"
            ? "Exported as PDF."
            : `Unknown command “${command}”. Type /help for a list of commands.`,
        );
      }}
    >
      <label htmlFor="lm-rr-cmd" className="text-[14px] font-semibold">
        Command
      </label>
      <div className="flex gap-2">
        <input
          id="lm-rr-cmd"
          className="lm-field font-mono"
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          placeholder="Type a command"
          autoCapitalize="none"
        />
        <button className="lm-btn lm-btn-ink lm-btn-s" type="submit">
          Run
        </button>
      </div>
      <p role="status" className="min-h-[22px] text-[14px] font-semibold">
        {message}
      </p>
      <span className="lm-caption">Task: export this document as a PDF.</span>
    </form>
  );
}

export function RecognitionOverRecall({ part, onComplete }) {
  if (part === "experiment") return <IconsExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="Exporting a document"
      badLabel="Remember the command"
      goodLabel="Pick from a menu"
      bad={<ExportDemo />}
      good={<ExportDemo menu />}
      badText="To export you need to remember “/export --format=pdf” exactly. Powerful for experts — a wall for everyone else."
      goodText="The options are on screen. Nobody has to remember anything; they just recognise “PDF”. (Keep the command too, for experts — that’s flexibility.)"
    />
  );
}
