// The four concepts of one territory as stacked sticky cards, each with a live demo.
import { CONCEPTS } from "../data/knowledgeMap";
import { MICRO_DEMOS } from "../data/microDemos";
import { MicroDemo } from "./MicroDemo";

export function ConceptStack({ element }) {
  const concepts = CONCEPTS.filter((concept) => concept.el === element);
  if (!concepts.length) return null;
  return (
    <section className="wrap band" aria-labelledby="v2-stack-h">
      <h2 id="v2-stack-h" className="v2-stack-h">
        Four ideas to try
      </h2>
      <div className="v2-stack">
        {concepts.map((concept, i) => (
          <article className="v2-card" key={concept.id} style={{ "--i": i }}>
            <div>
              <h3>{concept.name}</h3>
              <p>{concept.text}</p>
              <p className="v2-evidence">Evidence: {concept.evidence}</p>
            </div>
            <MicroDemo demo={MICRO_DEMOS[concept.id]} />
          </article>
        ))}
      </div>
    </section>
  );
}
