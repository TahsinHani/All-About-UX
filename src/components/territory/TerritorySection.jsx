import { ElementGlyph } from "../ElementGlyph";

/** One exercise section on a territory page, with its fragment status badge. */
export function TerritorySection({ element, id, title, lede, done, hint, children }) {
  return (
    <section id={id} className="t-sec band" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <header className="t-head">
          <div>
            <h2 id={`${id}-h`}>{title}</h2>
            <p className="lede">{lede}</p>
          </div>
          <p className={`frag ${done ? "got" : ""}`}>
            <ElementGlyph id={element} size={24} />
            {done ? "Fragment recovered" : hint}
          </p>
        </header>
        {children}
      </div>
    </section>
  );
}
