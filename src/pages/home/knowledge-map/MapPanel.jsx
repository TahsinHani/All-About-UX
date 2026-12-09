import { useContext } from "react";
import { ElementGlyph } from "../../../components/ElementGlyph";
import { Link } from "../../../components/Link";
import { ELEMENTS, ELEMENT_JOBS, ELEMENT_LINKS, ELEMENT_ORDER } from "../../../data/elements";
import {
  CONCEPTS,
  CONCEPTS_BY_ID,
  CONNECTIONS,
  PATTERNS,
  TENSIONS,
  countResolved,
} from "../../../data/knowledgeMap";
import { ConceptChip } from "./ConceptChip";
import { TensionChallenge } from "./TensionChallenge";
import { TensionViewContext } from "./TensionViewContext";
import { Arrow, Kicker } from "../../../components/ui";

export function MapPanel({ sel, setSel, answers, setAnswers }) {
  // Empty on the current site; the v2 preview shows challenges as stories instead.
  const renderTension = useContext(TensionViewContext);
  if (!sel) {
    const resolvedCount = countResolved(answers);
    return (
      <>
        <Kicker glyph="earth">Reading the map</Kicker>
        <h3>Each element does a different job.</h3>
        <ul className="km-jobs">
          {ELEMENT_ORDER.map((id) => (
            <li key={id} data-element={id}>
              <ElementGlyph id={id} size={32} />
              <span>
                <b>{ELEMENTS[id].name}</b>
                {" · "}
                {ELEMENTS[id].discipline}
                <br />
                <span className="muted small">{ELEMENT_JOBS[id]}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="panel-intro small">
          Select any concept to trace how it connects across the four disciplines. Every territory
          feeds the Earth in the centre: a smooth experience needs all four.
        </p>
        <h4 className="panel-h">Knowing the vocabulary is the easy part</h4>
        <p className="small muted">
          {"The skill is handling the moments when two of these conflict. Switch to "}
          <b>Tensions</b>
          {" to see where they pull apart, and test your judgement."}
        </p>
        <button
          className="btn"
          onClick={() =>
            setSel({
              kind: "tension",
              id: TENSIONS[0].id,
            })
          }
        >
          {"Start the trade-off challenges "}
          <Arrow />
        </button>
        <p
          className="small muted"
          style={{
            marginTop: 12,
          }}
        >
          {resolvedCount}
          {" of "}
          {TENSIONS.length}
          {" trade-offs resolved."}
        </p>
      </>
    );
  }
  if (sel.kind === "element") {
    const element = ELEMENTS[sel.el];
    return (
      <>
        <Kicker glyph={element.id} size={32}>
          {ELEMENT_JOBS[element.id]}
        </Kicker>
        <h3>
          {element.name}{" "}
          <span className="muted">
            {"· "}
            {element.discipline}
          </span>
        </h3>
        <p className="panel-intro">{element.intro}</p>
        <h4 className="panel-h">Concepts on this map</h4>
        <div className="km-chiprow">
          {CONCEPTS.filter((item) => item.el === element.id).map((item) => (
            <ConceptChip key={item.id} id={item.id} onPick={setSel} />
          ))}
        </div>
        <h4 className="panel-h">
          {"How "}
          {element.name}
          {" feeds the others"}
        </h4>
        <ul className="panel-links">
          {ELEMENT_LINKS.filter((link) => link.a === element.id || link.b === element.id).map(
            (link) => (
              <li key={link.label}>
                <span className="pl-pair">
                  <ElementGlyph id={link.a === element.id ? link.b : link.a} size={26} />{" "}
                  {link.label}
                </span>
                <span className="small muted">{link.text}</span>
              </li>
            ),
          )}
        </ul>
        <Link to={element.id} className="btn">
          {`Enter ${element.name}`} <Arrow />
        </Link>
      </>
    );
  }
  if (sel.kind === "pattern") {
    const index = PATTERNS.findIndex((item) => item.id === sel.id);
    const pattern = PATTERNS[index];
    const nextPattern = PATTERNS[(index + 1) % PATTERNS.length];
    return (
      <>
        <Kicker glyph="earth">{`Pattern ${index + 1} of ${PATTERNS.length}`}</Kicker>
        <h3>{pattern.title}</h3>
        <p className="panel-intro">{pattern.text}</p>
        <h4 className="panel-h">Concepts involved</h4>
        <div className="km-chiprow">
          {pattern.nodes.map((nodeId) => (
            <ConceptChip key={nodeId} id={nodeId} onPick={setSel} />
          ))}
        </div>
        <button
          className="btn ghost"
          onClick={() =>
            setSel({
              kind: "pattern",
              id: nextPattern.id,
            })
          }
        >
          {"Next pattern: "}
          {nextPattern.title}
        </button>
      </>
    );
  }
  if (sel.kind === "tension") {
    const props = {
      tension: TENSIONS.find((tension) => tension.id === sel.id),
      setSel,
      answers,
      setAnswers,
    };
    return renderTension?.(props) ?? <TensionChallenge {...props} />;
  }
  const concept = CONCEPTS_BY_ID[sel.id];
  const element = ELEMENTS[concept.el];
  const links = CONNECTIONS.filter((link) => link.a === concept.id || link.b === concept.id);
  const tensions = TENSIONS.filter(
    (tension) => tension.a === concept.id || tension.b === concept.id,
  );
  return (
    <>
      <Kicker glyph={concept.el} size={32}>
        {`${element.name} · ${element.discipline}`}
      </Kicker>
      <h3>{concept.name}</h3>
      <p className="panel-intro">{concept.text}</p>
      <p className="evidence">{concept.evidence}</p>
      <h4 className="panel-h">
        {"Connects to "}
        {links.length}
        {" concept"}
        {links.length === 1 ? "" : "s"}
      </h4>
      <ul className="km-links">
        {links.map((link) => {
          const otherId = link.a === concept.id ? link.b : link.a;
          return (
            <li key={otherId}>
              <ConceptChip id={otherId} onPick={setSel} />
              <span className="small muted">{link.text}</span>
            </li>
          );
        })}
      </ul>
      {tensions.length > 0 && (
        <>
          <h4 className="panel-h km-th">Where it pulls against another discipline</h4>
          {tensions.map((tension) => (
            <div key={tension.id} className="km-tension-mini">
              <b>{tension.title}</b>
              <span className="small muted">{tension.summary}</span>
              <button
                className="btn quiet"
                onClick={() =>
                  setSel({
                    kind: "tension",
                    id: tension.id,
                  })
                }
              >
                {"Take the design-review challenge "}
                <Arrow />
              </button>
            </div>
          ))}
        </>
      )}
      <Link
        to={concept.el}
        className="btn ghost"
        style={{
          marginTop: 16,
        }}
      >
        {`Go deeper in ${element.name}`}
      </Link>
    </>
  );
}
