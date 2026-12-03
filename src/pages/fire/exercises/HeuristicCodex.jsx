import { Codex } from "../../../components/exercises/Codex";
import { HEURISTICS } from "../../../data/heuristics";

const FIELDS = [
  { key: "what", label: "What is it?" },
  { key: "why", label: "Why does it matter?" },
  { key: "affects", label: "How does it affect users?" },
  { key: "products", label: "Where do we see it?" },
  { key: "apply", label: "How to apply it" },
  { key: "mistakes", label: "Mistakes to avoid" },
];

export function HeuristicCodex() {
  return (
    <Codex
      items={HEURISTICS}
      fields={FIELDS}
      fragment="fire.codex"
      label="The ten heuristics"
      idPrefix="hx"
      noun="heuristic"
      badge={(heuristic) => heuristic.n}
      footer={(heuristic) => (
        <>
          <p className="small">
            <b>Practise it:</b> {heuristic.practise}
          </p>
          <p className="evidence">
            Design heuristic — a broad rule of thumb (Nielsen, 1994), not a law or a research
            finding.
          </p>
        </>
      )}
    />
  );
}
