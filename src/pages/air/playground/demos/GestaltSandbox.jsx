import { Btn } from "../components/ui";
import { playgroundStore, useKept } from "../state/playgroundStore";

function Field({ label, tint }) {
  return (
    <div className="ap-stack ap-gap4">
      <span className="ap-f13 ap-b">{label}</span>
      <span className={`ap-gs-field ${tint ? "tint" : ""}`} />
    </div>
  );
}

function Group({ labels, box, tint }) {
  return (
    <div className={box ? "ap-gs-box" : undefined}>
      <div className="ap-stack ap-gap8">
        {labels.map((l) => (
          <Field key={l} label={l} tint={tint} />
        ))}
      </div>
    </div>
  );
}

/** Lab 11: make six fields read as two groups with spacing, a box or a colour. */
export function GestaltSandbox() {
  const [g, setG] = useKept("demo-gest", { gap: 8, box: false, col: false, msg: "" });
  const done = () => {
    if (g.gap >= 32 || g.box || g.col) {
      const cues = [
        g.gap >= 32 ? "proximity (extra space)" : "",
        g.box ? "common region (boxes)" : "",
        g.col ? "similarity (colour)" : "",
      ].filter(Boolean);
      setG({
        ...g,
        msg: `Two groups. You used ${cues.join(" + ")}. When cues disagree, the strongest tends to win: try combining and removing them.`,
      });
      playgroundStore.finishDemo("gest");
    } else
      setG({
        ...g,
        msg: "At this spacing the six fields still read as one list. Add space, a box or a colour.",
      });
  };
  return (
    <>
      <p className="ap-m0">
        <strong>Challenge:</strong> make these six fields read as two groups (who you are, where you
        live). Use any cue.
      </p>
      <div className="ap-grid ap-min300 ap-gap24 ap-start">
        <div className="ap-stack ap-gap14">
          <label className="ap-stack ap-gap6 ap-b">
            <span>
              Space between the groups: <span>{g.gap}</span> px
            </span>
            <input
              type="range"
              min="8"
              max="64"
              step="4"
              value={g.gap}
              className="ap-range"
              onChange={(e) => setG({ ...g, gap: +e.target.value, msg: "" })}
            />
          </label>
          <label className="ap-row ap-gap10 ap-check">
            <input
              type="checkbox"
              checked={g.box}
              onChange={() => setG({ ...g, box: !g.box, msg: "" })}
            />{" "}
            Common region: put each group in a box
          </label>
          <label className="ap-row ap-gap10 ap-check">
            <input
              type="checkbox"
              checked={g.col}
              onChange={() => setG({ ...g, col: !g.col, msg: "" })}
            />{" "}
            Similarity: tint the second group
          </label>
          <div>
            <Btn primary onClick={done}>
              I can see two groups
            </Btn>
          </div>
          {g.msg && (
            <p role="status" className="ap-msg">
              {g.msg}
            </p>
          )}
        </div>
        <div className="ap-card ap-gap0">
          <Group labels={["First name", "Last name", "Email"]} box={g.box} tint={false} />
          <div style={{ height: g.gap }} />
          <Group labels={["Street", "City", "Postcode"]} box={g.box} tint={g.col} />
        </div>
      </div>
    </>
  );
}
