// 02 · Match Between the System and the Real World: one oven, engineer's labels vs everyday words.
import { useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { useLab } from "../state/LabContext";

// [id, engineer's label, everyday label, engineer's display, everyday display, what happens]
const BUTTONS = [
  [
    "grill",
    "Mode 1 · E1 element",
    "Grill",
    "E1 ON · 100% · 523 K",
    "Grilling · 250 °C",
    "The top element is now glowing at full power.",
  ],
  [
    "warm",
    "HLD-353 protocol",
    "Keep warm",
    "HLD ACTIVE · 353 K",
    "Keeping warm · 80 °C",
    "Low, gentle heat that keeps food warm without cooking it further.",
  ],
  [
    "clean",
    "PYR cycle",
    "Self-clean",
    "PYR ACTIVE · DOOR LOCK · 773 K",
    "Self-cleaning · door locked",
    "The door locks and the oven heads for 500 °C to burn off grease. Dinner is ruined.",
  ],
  [
    "defrost",
    "Mode 5 · fan, E0",
    "Defrost",
    "FAN ON · E0 · 293 K",
    "Defrosting · no heat",
    "The fan moves room-temperature air around the bread.",
  ],
  [
    "bake",
    "Mode 3 · E2+E3 conv.",
    "Fan bake",
    "E2+E3 ON · FAN · 453 K",
    "Fan baking · 180 °C",
    "The fan oven is heating to 180 °C.",
  ],
  ["light", "AUX relay 2", "Light", "AUX2 = 1", "Light on", "The oven light comes on."],
];
const JOBS = [
  ["warm", "Keep dinner warm until everyone gets home."],
  ["defrost", "Defrost a frozen loaf of bread."],
  ["light", "Turn the light on to check the cake."],
];
const MODES = [
  ["eng", "A · Engineer’s labels"],
  ["plain", "B · Everyday labels"],
];

export function OvenExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("eng");
  const [job, setJob] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [last, setLast] = useState(null);
  const [message, setMessage] = useState(null); // { ok, title, text }
  const [results, setResults] = useState({}); // mode → wrong presses

  const start = (nextMode) => {
    setMode(nextMode);
    setJob(0);
    setWrong(0);
    setLast(null);
    setMessage(null);
  };

  const press = (button) => {
    const [id, , , , , effect] = button;
    setLast(id);
    if (id === JOBS[job][0]) {
      const nextJob = job + 1;
      setJob(nextJob);
      setMessage({ ok: true, title: "That did it.", text: effect });
      say(`That did it. ${effect}`);
      if (nextJob === JOBS.length) {
        const next = { ...results, [mode]: wrong };
        setResults(next);
        if (Object.keys(next).length === MODES.length) finishExperiment(hid);
      }
    } else {
      setWrong((count) => count + 1);
      setMessage({ ok: false, title: "Not that one.", text: `${effect} Try another button.` });
      say(`Not that one. ${effect} Try another button.`);
    }
  };

  const current = BUTTONS.find(([id]) => id === last);
  const display = current
    ? current[mode === "eng" ? 3 : 4]
    : mode === "eng"
      ? "STATE IDLE · 293 K"
      : "Ready · 20 °C";
  const count = Object.keys(results).length;
  const finished = job >= JOBS.length;

  return (
    <ExperimentFrame
      number="02"
      name="Smart oven"
      onReset={() => {
        setResults({});
        start("eng");
      }}
      switcher={<ModeSwitch modes={MODES} mode={mode} done={results} onChange={start} />}
      screen={
        <div className="hl-m">
          <div className="hl-m-display tall">{display}</div>
          <div className="hl-m-pad hl-m-pair">
            {BUTTONS.map((button) => (
              <button
                key={button[0]}
                type="button"
                className="hl-m-b o hl-oven-b"
                disabled={finished}
                onClick={() => press(button)}
              >
                {mode === "eng" ? button[1] : button[2]}
              </button>
            ))}
          </div>
        </div>
      }
    >
      {finished ? (
        <p>
          <b>All three jobs done.</b> {count < 2 && "Now switch to the other version."}
        </p>
      ) : (
        <div className="hl-card hl-job">
          <span className="hl-placard">
            Job {job + 1} of {JOBS.length}
          </span>
          <b>{JOBS[job][1]}</b>
          <span className="hl-caption">Wrong buttons so far: {wrong}</span>
        </div>
      )}
      {message && (
        <Note ok={message.ok} title={message.title}>
          {message.text}
        </Note>
      )}
      {count > 0 && (
        <ResultsTable
          heads={["Labels", "Wrong buttons"]}
          rows={MODES.filter(([id]) => results[id] !== undefined).map(([id, name]) => [
            name,
            results[id],
          ])}
        />
      )}
      {count === 2 && (
        <Note ok title="What just happened">
          Same oven, same six buttons in the same places. Only the words changed. The engineer’s
          names describe how the oven works inside; a cook needs names for what they want to do.
        </Note>
      )}
    </ExperimentFrame>
  );
}
