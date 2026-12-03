import { Codex } from "../../../components/exercises/Codex";
import { UX_LAWS } from "../../../data/water/laws";

const FIELDS = [
  { key: "what", label: "What does it say?" },
  { key: "why", label: "Why does it matter?" },
  { key: "seen", label: "Where do we see it?" },
  { key: "apply", label: "How to apply it" },
  { key: "mistakes", label: "Mistakes to avoid" },
];

export function LawsCodex() {
  return (
    <Codex
      items={UX_LAWS}
      fields={FIELDS}
      fragment="water.codex"
      label="The laws of UX"
      idPrefix="lx"
      noun="law"
      footer={(law) => (
        <p className="evidence">
          <b>Evidence:</b> {law.kind}
        </p>
      )}
    />
  );
}
