import { ElementGlyph } from "../../../components/ElementGlyph";
import { CONCEPTS_BY_ID } from "../../../data/knowledgeMap";

export function ConceptChip({ id, onPick }) {
  const concept = CONCEPTS_BY_ID[id];
  return (
    <button
      className="km-node-chip"
      data-element={concept.el}
      onClick={() =>
        onPick({
          kind: "node",
          id,
        })
      }
    >
      <ElementGlyph id={concept.el} size={24} /> {concept.name}
    </button>
  );
}
