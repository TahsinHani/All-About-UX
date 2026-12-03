import { useEffect, useRef, useState } from "react";
import { Link } from "../../../../components/Link";
import { H, REL } from "../../../../data/fire/lab/content";
import { LabHero, Stage } from "../components/ui";
import { heuristic, lab } from "../labUtils";
import { RelationCard } from "./LessonPage";

const SHORT = {
  "01": "Status",
  "02": "Real world",
  "03": "Control",
  "04": "Consistency",
  "05": "Prevention",
  "06": "Recognition",
  "07": "Efficiency",
  "08": "Minimalism",
  "09": "Recovery",
  10: "Help",
};

/** Ten heuristics on a circle; lines show how they relate. Drawn to the figure's real size. */
function MapFigure({ selected }) {
  const figRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height }),
    );
    observer.observe(figRef.current);
    return () => observer.disconnect();
  }, []);

  const { width, height } = size;
  const narrow = width < 520;
  const radius = Math.min(width, height) / 2 - (narrow ? 34 : 70);
  const points = {};
  H.forEach((item, k) => {
    const angle = -Math.PI / 2 + (k * 2 * Math.PI) / H.length;
    points[item.id] = [
      width / 2 + radius * Math.cos(angle),
      height / 2 + radius * Math.sin(angle),
      angle,
    ];
  });

  return (
    <div className="hl-fig" ref={figRef}>
      {width > 0 && (
        <svg aria-hidden="true" width={width} height={height}>
          {REL.map(([a, b, kind, text]) => (
            <line
              key={text}
              className={`hl-link ${kind} ${a === selected || b === selected ? "on" : ""}`}
              x1={points[a][0]}
              y1={points[a][1]}
              x2={points[b][0]}
              y2={points[b][1]}
            />
          ))}
          {H.map((item) => {
            const [x, y, angle] = points[item.id];
            const anchor =
              Math.cos(angle) > 0.3 ? "start" : Math.cos(angle) < -0.3 ? "end" : "middle";
            return (
              <g
                key={item.id}
                className={`hl-node ${item.id === selected ? "on" : ""} ${item.pub ? "" : "dim"}`}
              >
                <circle cx={x} cy={y} r="20" />
                <text x={x} y={y + 5} textAnchor="middle">
                  {item.id}
                </text>
                {!narrow && (
                  <text
                    className="hl-node-label"
                    x={x + Math.cos(angle) * 34}
                    y={y + Math.sin(angle) * 34 + 5}
                    textAnchor={anchor}
                  >
                    {SHORT[item.id]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

export function HeuristicMap() {
  const [selected, setSelected] = useState("05");
  const item = heuristic(selected);
  const relations = REL.filter(([a, b]) => a === selected || b === selected);

  return (
    <>
      <LabHero crumb="Map" title="How the heuristics connect">
        <p className="lede">
          Pick a heuristic to see what it supports, overlaps with or pulls against. These links are
          our own design analysis, not claims made by Nielsen.
        </p>
        <div className="hl-legend">
          {[
            ["comp", "Complementary"],
            ["over", "Overlapping"],
            ["compete", "Potentially competing"],
          ].map(([kind, name]) => (
            <span key={kind}>
              <svg width="36" height="8" aria-hidden="true">
                <line className={`hl-link on ${kind}`} x1="0" y1="4" x2="36" y2="4" />
              </svg>
              {name}
            </span>
          ))}
        </div>
      </LabHero>
      <div className="wrap hl-game">
        <Stage>
          <MapFigure selected={selected} />
        </Stage>
        <div className="hl-nodes" role="group" aria-label="Heuristics">
          {H.map((node) => (
            <button
              key={node.id}
              type="button"
              className={`choice ${node.pub ? "" : "dim"}`}
              aria-pressed={node.id === selected}
              onClick={() => setSelected(node.id)}
            >
              <span className="num">{node.id}</span>
              {node.name}
            </button>
          ))}
        </div>
      </div>
      <section className="wrap hl-sec" aria-live="polite">
        <div className="hl-sec-h">
          <h2>
            {item.id} {item.name}
          </h2>
          {item.pub ? (
            <Link to={lab(item.id)} className="btn ghost">
              Open lesson
            </Link>
          ) : (
            <span className="hl-soon">Lesson coming soon</span>
          )}
        </div>
        {relations.length ? (
          <div className="hl-grid">
            {relations.map((relation) => (
              <RelationCard key={relation[3]} relation={relation} id={selected} />
            ))}
          </div>
        ) : (
          <p className="hl-soft">No links mapped for this heuristic yet.</p>
        )}
      </section>
    </>
  );
}
