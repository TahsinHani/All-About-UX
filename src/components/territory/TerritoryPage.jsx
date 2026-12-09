import { useContext, useEffect } from "react";
import { TerritoryExtraContext } from "./TerritoryExtraContext";
import { BADGES, FRAGMENTS } from "../../data/progress";
import { useProgress } from "../../app/progress/useProgress";
import { ElementGlyph } from "../ElementGlyph";
import { Link } from "../Link";
import { ScrollLink } from "../ScrollLink";
import { TerritorySection } from "./TerritorySection";
import { Meter } from "../ui";

/**
 * Shared layout for every territory page: hero with progress, sticky section nav,
 * a short "method" introduction, one section per exercise, and a closing message.
 *
 * @param {string} element      Element id: "air" | "water" | "fire" | "life" | "earth".
 * @param {object} info         { name, discipline, theme, headline } for the hero.
 *                              Territories pass ELEMENTS[id]; the Balance page passes its own.
 * @param {ReactNode} art       Decorative hero illustration.
 * @param {string} lede         Hero introduction.
 * @param {object} method       { title, lede, cards: [{ title, text }], evidence }.
 * @param {Array} sections      [{ id, name, title, lede, frag, hint }] in page order.
 * @param {object} exercises    Map of section id → exercise element.
 * @param {object} closing      { notDoneTitle, notDone, done, note } texts for the end of the page.
 *                              `notDone` follows "N fragments …"; `done` replaces it once all are found.
 * @param {ReactNode} extraLinks Extra buttons shown beside "Return to the atlas".
 */
export function TerritoryPage({
  element,
  info,
  art,
  lede,
  method,
  sections,
  exercises,
  closing,
  extraLinks,
}) {
  const { visit, isDone, ratio } = useProgress();
  // Empty on the current site; the v2 preview adds its concept cards here.
  const renderExtra = useContext(TerritoryExtraContext);
  useEffect(() => visit(element), [element, visit]);

  const fragments = FRAGMENTS[element];
  const recoveredCount = fragments.filter((fragment) => isDone(fragment.id)).length;
  const allRecovered = recoveredCount === fragments.length;
  const remaining = fragments.length - recoveredCount;

  return (
    <div className="territory" data-element={element}>
      <section className="t-hero" aria-labelledby={`${element}-h`}>
        {art}
        <div className="wrap t-hero-in">
          <ElementGlyph id={element} size={96} />
          <p className="kicker">
            {` ${info.name} · `}
            {info.discipline}
            {" · "}
            {info.theme}
          </p>
          <h1 id={`${element}-h`}>{info.headline}</h1>
          <p className="lede">{lede}</p>
          <div className="t-progress">
            <div className="t-meter">
              <span className="small">
                <b>
                  {recoveredCount}
                  {" of "}
                  {fragments.length}
                </b>
                {" knowledge fragments recovered"}
              </span>
              <Meter value={ratio(element)} />
            </div>
            {allRecovered && (
              <span className="tag" style={{ color: "var(--accent)" }}>
                <ElementGlyph id={element} size={16} /> {BADGES[element]}
              </span>
            )}
          </div>
        </div>
      </section>

      <nav className="t-toc" aria-label={`${info.name} sections`}>
        <ul className="wrap">
          {sections.map((section) => (
            <li key={section.id}>
              <ScrollLink target={section.id} className={isDone(section.frag) ? "done" : ""}>
                {section.name}
                {isDone(section.frag) && <span className="vh">{" (complete)"}</span>}
              </ScrollLink>
            </li>
          ))}
        </ul>
      </nav>

      {renderExtra?.(element)}

      <section className="wrap band method" aria-labelledby={`${element}-method-h`}>
        <div>
          <h2 id={`${element}-method-h`}>{method.title}</h2>
          <p className="lede">{method.lede}</p>
        </div>
        <ul className="method-cards">
          {method.cards.map((card) => (
            <li key={card.title}>
              <b>{card.title}</b>
              <span>{card.text}</span>
            </li>
          ))}
        </ul>
        <p className="evidence">{method.evidence}</p>
      </section>

      {sections.map((section) => (
        <TerritorySection
          key={section.id}
          element={element}
          id={section.id}
          title={section.title}
          lede={section.lede}
          done={isDone(section.frag)}
          hint={section.hint}
        >
          {exercises[section.id]}
        </TerritorySection>
      ))}

      <section className="wrap band t-end" aria-labelledby={`${element}-end-h`}>
        <ElementGlyph id={element} size={112} />
        <h2 id={`${element}-end-h`}>
          {allRecovered ? `You are a ${BADGES[element]}.` : closing.notDoneTitle}
        </h2>
        <p className="lede">
          {allRecovered
            ? closing.done
            : `${remaining} fragment${remaining === 1 ? "" : "s"} ${closing.notDone}`}
        </p>
        <p className="muted">{closing.note}</p>
        <div className="t-end-links">
          {extraLinks}
          <Link to="home" className="btn ghost">
            Return to the atlas
          </Link>
        </div>
      </section>
    </div>
  );
}
