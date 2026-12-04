import { useEffect, useState } from "react";
import { CONTRAST_CASES, CONTRAST_LEVELS } from "../../../data/life/contrast";
import { useProgress } from "../../../app/progress/useProgress";
import { contrastRatio, formatRatio, hexToHsl, hslToHex } from "../../../utils/contrast";
import { Field } from "../../../components/ui";

const initialColours = () =>
  Object.fromEntries(CONTRAST_CASES.map((item) => [item.id, { fg: item.fg, bg: item.bg }]));

export function ContrastLab() {
  const [activeId, setActiveId] = useState(CONTRAST_CASES[0].id);
  const [colours, setColours] = useState(initialColours);
  const { complete } = useProgress();

  const ratioOf = (item) => contrastRatio(colours[item.id].fg, colours[item.id].bg);
  const passing = CONTRAST_CASES.filter((item) => ratioOf(item) >= item.target).length;
  const solved = passing === CONTRAST_CASES.length;

  useEffect(() => {
    if (solved) complete("life.contrast");
  }, [solved, complete]);

  const active = CONTRAST_CASES.find((item) => item.id === activeId);
  const { fg, bg } = colours[active.id];
  const ratio = ratioOf(active);
  const adjustable = colours[active.id][active.adjust];

  // The slider changes lightness only, keeping the colour's hue and saturation.
  // At pure black or white the hue is lost, so fall back to the starting colour's.
  const [hue, saturation, lightness] = hexToHsl(adjustable);
  const [baseHue, baseSaturation] = hexToHsl(active[active.adjust]);
  const setColour = (hex) =>
    setColours((prev) => ({ ...prev, [active.id]: { ...prev[active.id], [active.adjust]: hex } }));
  const setLightness = (value) =>
    setColour(
      hslToHex(saturation > 0 ? [hue, saturation, value] : [baseHue, baseSaturation, value]),
    );

  return (
    <div className="contrast">
      <div className="ct-cases" role="group" aria-label="Colour pairs">
        {CONTRAST_CASES.map((item) => {
          const ok = ratioOf(item) >= item.target;
          return (
            <button
              key={item.id}
              className={`choice ct-case ${ok ? "ok" : ""}`}
              aria-pressed={item.id === activeId}
              onClick={() => setActiveId(item.id)}
            >
              <span
                className="ct-swatch"
                style={{ color: colours[item.id].fg, background: colours[item.id].bg }}
                aria-hidden="true"
              >
                Aa
              </span>
              <span>
                <b>{item.name}</b>
                <span className="small muted">
                  {formatRatio(ratioOf(item))} · {ok ? "passes" : `needs ${item.target}:1`}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="panel ct-lab">
        <div
          className="ct-preview"
          style={{ background: active.id === "button" ? "#ffffff" : bg }}
          aria-hidden="true"
        >
          <CasePreview id={active.id} fg={fg} bg={bg} />
        </div>

        <div className="ct-readout" aria-live="polite">
          <span className={`ct-ratio ${ratio >= active.target ? "ok" : ""}`}>
            {formatRatio(ratio)}
          </span>
          <span className="small">
            {active.use} needs <b>{active.target}:1</b> at AA —{" "}
            {ratio >= active.target ? "this passes." : "this fails."}
          </span>
        </div>

        <ul className="ct-levels">
          {CONTRAST_LEVELS.map((level) => {
            const ok = ratio >= level.min;
            return (
              <li key={level.id} className={ok ? "ok" : "no"}>
                <span aria-hidden="true">{ok ? "✓" : "✕"}</span> {level.label} ({level.min}:1)
                <span className="vh">{ok ? ", passes" : ", fails"}</span>
              </li>
            );
          })}
        </ul>

        <div className="ct-controls">
          <Field
            label={
              <>
                {active.adjust === "fg" ? "Foreground" : "Background"} lightness:{" "}
                <b>{Math.round(lightness)}%</b>
              </>
            }
          >
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={lightness}
              onChange={(event) => setLightness(+event.target.value)}
            />
          </Field>
          <Field label="Or pick a colour" className="ct-pick">
            <input
              type="color"
              value={adjustable}
              onChange={(event) => setColour(event.target.value)}
            />
          </Field>
          <p className="small muted ct-codes">
            Text <code>{fg}</code> on <code>{bg}</code>
          </p>
        </div>
        <p className="small">{active.tip}</p>
      </div>

      <div className="ct-foot">
        <p className="small">
          <b>{passing}</b> of {CONTRAST_CASES.length} pairs pass AA.
        </p>
        <button className="btn quiet" onClick={() => setColours(initialColours())}>
          Reset colours
        </button>
      </div>
    </div>
  );
}

function CasePreview({ id, fg, bg }) {
  if (id === "placeholder")
    return (
      <span className="ct-field" style={{ borderColor: "#6b6b6b" }}>
        <span style={{ color: fg }}>name@example.com</span>
      </span>
    );
  if (id === "button")
    return (
      <span className="ct-button" style={{ color: fg, background: bg }}>
        Book now
      </span>
    );
  if (id === "success")
    return (
      <span style={{ color: fg }} className="ct-msg">
        ✓ Your changes have been saved.
      </span>
    );
  return (
    <span className="ct-field" style={{ borderColor: fg, background: bg }}>
      <span style={{ color: "#555" }}>Search</span>
    </span>
  );
}
