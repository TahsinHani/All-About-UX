import { ElementGlyph } from "../../components/ElementGlyph";
import { Link } from "../../components/Link";
import { ELEMENTS, ELEMENT_ORDER } from "../../data/elements";
import { useProgress } from "../../app/progress/useProgress";
import { Arrow } from "../../components/ui";

export function TerritoryList() {
  return (
    <section aria-labelledby="disc-h" className="discovery band">
      <div className="wrap">
        <header className="disc-head">
          <div>
            <p className="disc-step">01 / Choose your path</p>
            <h2 id="disc-h">One world. Four ways in.</h2>
          </div>
          <p className="disc-lede">
            Begin wherever curiosity takes you. Each territory reveals a different part of the same
            experience.
          </p>
        </header>
        <ul className="paths">
          {ELEMENT_ORDER.map((id, index) => (
            <TerritoryCard key={id} id={id} number={index + 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function TerritoryCard({ id, number }) {
  const element = ELEMENTS[id];
  const { ratio } = useProgress();
  const explored = Math.round(ratio(id) * 100);
  return (
    <li className="path-card" data-element={id}>
      <p className="path-tagline">
        <span>{`0${number} / ${element.card.tagline}`}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </p>
      <div className="path-glyph">
        <ElementGlyph id={id} size={104} />
      </div>
      <p className="path-name">{element.name}</p>
      <h3 className="path-title">{element.discipline}</h3>
      <p className="path-text">{element.card.text}</p>
      {/* The link stretches over the whole card (see .path-link::after). */}
      <div className="path-foot">
        <Link to={id} className="path-link">
          {`Enter ${element.name}`} <Arrow />
        </Link>
        {explored > 0 && <span className="path-status">{`${explored}% explored`}</span>}
      </div>
    </li>
  );
}
