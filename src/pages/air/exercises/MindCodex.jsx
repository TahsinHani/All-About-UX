import { Codex } from "../../../components/exercises/Codex";
import { MIND_CONCEPTS } from "../../../data/air/concepts";

const FIELDS = [
  { key: "what", label: "What is it?" },
  { key: "why", label: "Why does it matter?" },
  { key: "seen", label: "Where do we see it?" },
  { key: "research", label: "The research" },
  { key: "apply", label: "How to apply it" },
  { key: "mistakes", label: "Mistakes to avoid" },
];

export function MindCodex() {
  return (
    <Codex
      items={MIND_CONCEPTS}
      fields={FIELDS}
      fragment="air.codex"
      label="Concepts of the mind"
      idPrefix="mx"
      noun="concept"
    />
  );
}
