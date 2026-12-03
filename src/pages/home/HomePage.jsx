import { KnowledgeMap } from "../../features/knowledge-map/KnowledgeMap";
import { EarthBalance } from "./EarthBalance";
import { Hero } from "./Hero";
import { TerritoryList } from "./TerritoryList";
import { Kicker } from "../../components/ui";

export function HomePage() {
  return (
    <>
      <Hero />
      <section className="band" id="atlas" aria-labelledby="atlas-h">
        <div className="wrap">
          <header className="sec-head">
            <Kicker glyph="earth">The elemental atlas</Kicker>
            <h2 id="atlas-h">Sixteen ideas, four disciplines, one smooth experience.</h2>
            <p className="lede">
              Psychology explains why people behave as they do, laws predict what they’ll do,
              heuristics let you audit a design, and WCAG sets the floor for who can use it at all.
              Select any concept to see where they depend on each other — and where they pull apart.
            </p>
          </header>
          <KnowledgeMap />
        </div>
      </section>
      <EarthBalance />
      <TerritoryList />
    </>
  );
}
