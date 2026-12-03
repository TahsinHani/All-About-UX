import { ElementGlyph } from "../../components/ElementGlyph";
import { Landscape } from "../../components/Landscape";
import { Link } from "../../components/Link";
import { ELEMENTS, ELEMENT_ORDER } from "../../data/elements";
import { FRAGMENTS } from "../../data/progress";
import { useProgress } from "../../progress/useProgress";
import { Arrow, Kicker } from "../../components/ui";

export function TerritoryList() {
  return (
    <section aria-labelledby="disc-h" className="discovery">
      <div className="wrap disc-head">
        <Kicker glyph="earth">The four territories</Kicker>
        <h2 id="disc-h">Choose where to begin.</h2>
      </div>
      {ELEMENT_ORDER.map((id) => (
        <TerritoryBand key={id} id={id} />
      ))}
    </section>
  );
}

function TerritoryBand({ id }) {
  const element = ELEMENTS[id];
  const { ratio } = useProgress();
  return (
    <article className={`terr-band tb-${id}`} data-element={id} aria-labelledby={`tb-${id}-h`}>
      <div className="wrap tb-in">
        <div className="tb-art" aria-hidden="true">
          <svg viewBox="-130 -120 260 210">
            <Landscape id={id} />
          </svg>
        </div>
        <div className="tb-text">
          <div className="tb-title">
            <ElementGlyph id={id} size={88} />
            <div>
              <p className="kicker">{element.discipline}</p>
              <h3 id={`tb-${id}-h`} className="tb-name">
                {element.name}
              </h3>
            </div>
          </div>
          <p className="tb-phil">{element.philosophy}</p>
          <p className="tb-intro">{element.intro}</p>
          <h4 className="tb-learn-h">You’ll learn</h4>
          <ul className="tb-learn">
            {element.learn.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <div className="tb-cta">
            <Link to={id} className="btn">
              {`Enter ${element.name}`} <Arrow />
            </Link>
            <span className="small tb-status">
              {ratio(id)
                ? `${Math.round(ratio(id) * 100)}% explored`
                : `Open — ${FRAGMENTS[id].length - 1} exercises and a codex`}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
