import { Codex } from "../../../components/exercises/Codex";
import { A11Y_PRINCIPLES } from "../../../data/life/principles";

const FIELDS = [
  { key: "what", label: "What is it?" },
  { key: "who", label: "Who does it help?" },
  { key: "apply", label: "How to apply it" },
  { key: "mistakes", label: "Mistakes to avoid" },
];

export function A11yCodex() {
  return (
    <Codex
      items={A11Y_PRINCIPLES}
      fields={FIELDS}
      fragment="life.codex"
      label="The principles of access"
      idPrefix="ax"
      noun="principle"
      footer={(principle) => (
        <p className="evidence">
          <b>WCAG:</b> {principle.wcag}
        </p>
      )}
    />
  );
}
