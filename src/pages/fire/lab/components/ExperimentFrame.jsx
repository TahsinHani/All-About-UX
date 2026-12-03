import { ResetButton, Stage } from "./ui";

/**
 * Shared layout for the ten experiments: a stage with a title and Reset, an optional
 * version switch, the fictional screen on the left and instructions/results on the right.
 */
export function ExperimentFrame({ number, name, onReset, switcher, screen, children }) {
  return (
    <Stage
      title={`Experiment ${number} · ${name}`}
      action={<ResetButton onClick={onReset} />}
      className="hl-exp"
    >
      {switcher}
      <div className="hl-two hl-exp-body">
        <div>{screen}</div>
        <div className="hl-stack">{children}</div>
      </div>
    </Stage>
  );
}
