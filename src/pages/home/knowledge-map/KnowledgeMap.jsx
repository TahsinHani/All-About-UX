import { useEffect, useMemo, useRef, useState } from "react";
import { GLYPH_IMAGES } from "../../../assets/elements/index";
import { EarthGlobe } from "../../../components/EarthGlobe";
import { ElementGlyph } from "../../../components/ElementGlyph";
import { Landscape } from "../../../components/Landscape";
import { ELEMENTS, ELEMENT_COLORS, ELEMENT_JOBS, ELEMENT_ORDER } from "../../../data/elements";
import {
  CONCEPTS,
  CONCEPTS_BY_ID,
  CONNECTIONS,
  PATTERNS,
  TENSIONS,
  countResolved,
} from "../../../data/knowledgeMap";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import { useProgress } from "../../../app/progress/useProgress";
import { routeHref } from "../../../app/router/routes";
import { useRouter } from "../../../app/router/useRouter";
import { MapPanel } from "./MapPanel";

const TERRITORY_LAYOUT = {
  air: {
    x: 16,
    y: 16,
    head: [48, 68],
    land: [400, 86],
    hub: [420, 262],
    spoke: [446, 318],
  },
  water: {
    x: 516,
    y: 16,
    head: [548, 68],
    land: [905, 86],
    hub: [580, 262],
    spoke: [554, 318],
  },
  fire: {
    x: 16,
    y: 416,
    head: [48, 682],
    land: [400, 690],
    hub: [420, 498],
    spoke: [446, 442],
  },
  life: {
    x: 516,
    y: 416,
    head: [548, 682],
    land: [905, 690],
    hub: [580, 498],
    spoke: [554, 442],
  },
};

const NODE_WIDTH = 172;

const NODE_HEIGHT = 42;

function curvedPath(from, to, bend = 0.12) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx = (from.x + to.x) / 2 - dy * bend;
  const cy = (from.y + to.y) / 2 + dx * bend;
  return `M${from.x} ${from.y}Q${Math.round(cx)} ${Math.round(cy)} ${to.x} ${to.y}`;
}

const TENSION_ANSWERS_KEY = "aaux.tensions.v1";

function loadTensionAnswers() {
  try {
    return JSON.parse(localStorage.getItem(TENSION_ANSWERS_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

export function KnowledgeMap() {
  const [selection, setSelection] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [view, setView] = useState("links");
  const [answers, setAnswers] = useState(loadTensionAnswers);
  const pointerType = useRef("mouse");
  const selectionAtPointerDown = useRef(null);
  const panelRef = useRef(null);
  const { go } = useRouter();
  const { ratio } = useProgress();
  const reduceMotion = usePrefersReducedMotion();
  const balance = {
    air: ratio("air"),
    water: ratio("water"),
    fire: ratio("fire"),
    life: ratio("life"),
  };
  useEffect(() => {
    try {
      localStorage.setItem(TENSION_ANSWERS_KEY, JSON.stringify(answers));
    } catch {
      // Storage can be unavailable (private browsing, quota); carry on without it.
    }
  }, [answers]);
  const focus = useMemo(() => {
    const highlighted = new Set();
    let isLitEdge = () => false;
    let tensionId = null;
    const target = hovered
      ? {
          kind: "node",
          id: hovered,
        }
      : selection;
    if (!target) return null;
    if (target.kind === "node") {
      highlighted.add(target.id);
      CONNECTIONS.forEach((link) => {
        if (link.a === target.id) {
          highlighted.add(link.b);
        }
        if (link.b === target.id) {
          highlighted.add(link.a);
        }
      });
      if (view === "tensions") {
        TENSIONS.forEach((tension) => {
          if (tension.a === target.id) {
            highlighted.add(tension.b);
          }
          if (tension.b === target.id) {
            highlighted.add(tension.a);
          }
        });
      }
      isLitEdge = (a, b) => a === target.id || b === target.id;
    } else if (target.kind === "pattern") {
      PATTERNS.find((pattern) => pattern.id === target.id).nodes.forEach((nodeId) =>
        highlighted.add(nodeId),
      );
      isLitEdge = (a, b) => highlighted.has(a) && highlighted.has(b);
    } else if (target.kind === "tension") {
      const tension = TENSIONS.find((item) => item.id === target.id);
      highlighted.add(tension.a);
      highlighted.add(tension.b);
      tensionId = tension.id;
    } else {
      CONCEPTS.filter((concept) => concept.el === target.el).forEach((concept) =>
        highlighted.add(concept.id),
      );
      const elementConcepts = new Set(highlighted);
      CONNECTIONS.forEach((link) => {
        if (elementConcepts.has(link.a)) {
          highlighted.add(link.b);
        }
        if (elementConcepts.has(link.b)) {
          highlighted.add(link.a);
        }
      });
      isLitEdge = (a, b) => elementConcepts.has(a) || elementConcepts.has(b);
    }
    return {
      nodes: highlighted,
      edge: isLitEdge,
      tension: tensionId,
      el: target.kind === "element" ? target.el : null,
      sel: target,
    };
  }, [selection, hovered, view]);
  const toggleSelection = (next) => {
    setSelection((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? null : next));
    if (next?.kind === "tension") {
      setView("tensions");
    }
  };
  const select = (next) => {
    setSelection(next);
    if (next?.kind === "tension") {
      setView("tensions");
    }
    if (matchMedia("(max-width: 1000px)").matches) {
      requestAnimationFrame(() =>
        panelRef.current?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        }),
      );
    }
  };
  const onConceptKeyDown = (event, next) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleSelection(next);
    }
    if (event.key === "Escape") {
      setSelection(null);
    }
  };
  const selectedConceptId = selection?.kind === "node" ? selection.id : null;
  const liveMessage =
    selection?.kind === "node"
      ? `${CONCEPTS_BY_ID[selection.id].name} selected. ${CONNECTIONS.filter((link) => link.a === selection.id || link.b === selection.id).length} connections.`
      : selection?.kind === "pattern"
        ? `Pattern: ${PATTERNS.find((pattern) => pattern.id === selection.id).title}.`
        : selection?.kind === "tension"
          ? `Tension: ${TENSIONS.find((tension) => tension.id === selection.id).title}.`
          : selection?.kind === "element"
            ? `${ELEMENTS[selection.el].name} territory.`
            : "";
  return (
    // --resolved (0 to 1) is unused on the current site; v2 turns it into a glow on the Earth.
    <div className="kmap" style={{ "--resolved": countResolved(answers) / TENSIONS.length }}>
      <div className="km-bar">
        <div className="km-seg" role="group" aria-label="What the map shows">
          <button aria-pressed={view === "links"} onClick={() => setView("links")}>
            {"Connections "}
            <span className="km-count">{CONNECTIONS.length}</span>
          </button>
          <button aria-pressed={view === "tensions"} onClick={() => setView("tensions")}>
            {"Tensions "}
            <span className="km-count">{TENSIONS.length}</span>
          </button>
        </div>
        <div className="km-patterns" role="group" aria-label="Patterns worth noticing">
          <span className="small muted">Patterns:</span>
          {PATTERNS.map((pattern) => (
            <button
              key={pattern.id}
              aria-pressed={selection?.kind === "pattern" && selection.id === pattern.id}
              onClick={() => {
                setView("links");
                select(
                  selection?.kind === "pattern" && selection.id === pattern.id
                    ? null
                    : {
                        kind: "pattern",
                        id: pattern.id,
                      },
                );
              }}
            >
              {pattern.title}
            </button>
          ))}
        </div>
        {selection && (
          <button className="km-reset" onClick={() => setSelection(null)}>
            Clear selection
          </button>
        )}
      </div>
      <div className="atlas">
        <div className="atlas-map">
          <svg
            viewBox="0 0 1000 760"
            className="map-svg"
            role="group"
            aria-labelledby="km-title"
            aria-describedby="km-desc"
            onMouseLeave={() => setHovered(null)}
            onKeyDown={(event) => event.key === "Escape" && setSelection(null)}
          >
            <title id="km-title">The elemental knowledge map</title>
            <desc id="km-desc">
              Four territories — Air (UX psychology), Water (UX laws), Fire (UX heuristics) and Life
              (WCAG accessibility) — each holding four concepts. Lines connect related concepts
              across territories, and every territory feeds the Earth, smooth user experience, at
              the centre. Each concept is a button; each territory name is a link.
            </desc>
            <defs>
              <radialGradient id="km-sea" cx="50%" cy="50%" r="65%">
                <stop offset="0" stopColor="#1a2620" />
                <stop offset="1" stopColor="#0c110f" />
              </radialGradient>
              <filter id="km-soft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>
            <rect className="km-sea" width="1000" height="760" rx="28" fill="url(#km-sea)" />
            <g className="km-grid" fill="none" stroke="#34483d" aria-hidden="true">
              <path d="M0 380H1000M500 0V760" strokeDasharray="2 8" />
            </g>
            {ELEMENT_ORDER.map((id) => {
              const layout = TERRITORY_LAYOUT[id];
              const isFocused = focus?.el === id;
              const isDimmed =
                focus &&
                !isFocused &&
                !CONCEPTS.some((concept) => concept.el === id && focus.nodes.has(concept.id));
              return (
                <g
                  key={id}
                  style={{
                    opacity: isDimmed ? 0.4 : 1,
                    transition: "opacity 300ms",
                  }}
                >
                  <rect
                    className="km-panel"
                    data-el={id}
                    x={layout.x}
                    y={layout.y}
                    width="468"
                    height="328"
                    rx="22"
                    fill={ELEMENT_COLORS[id]}
                    fillOpacity={isFocused ? 0.1 : 0.045}
                    stroke={ELEMENT_COLORS[id]}
                    strokeOpacity={isFocused ? 0.7 : 0.22}
                    strokeDasharray="5 6"
                  />
                  <a
                    href={routeHref(id)}
                    className="km-terr"
                    aria-label={`${ELEMENTS[id].name}, ${ELEMENTS[id].discipline}: ${ELEMENT_JOBS[id]}. Open territory.`}
                    onPointerDown={(event) => {
                      pointerType.current = event.pointerType;
                      selectionAtPointerDown.current = selection;
                    }}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") {
                        setHovered(null);
                      }
                    }}
                    onKeyDown={() => {
                      pointerType.current = "keyboard";
                    }}
                    onFocus={() =>
                      setSelection({
                        kind: "element",
                        el: id,
                      })
                    }
                    onClick={(event) => {
                      event.preventDefault();
                      const previous = selectionAtPointerDown.current;
                      if (
                        pointerType.current === "touch" &&
                        (previous?.kind !== "element" || previous.el !== id)
                      ) {
                        select({
                          kind: "element",
                          el: id,
                        });
                      } else {
                        go(id);
                      }
                    }}
                  >
                    <g transform={`translate(${layout.land[0]} ${layout.land[1]}) scale(.5)`}>
                      <Landscape id={id} />
                    </g>
                    <image
                      href={GLYPH_IMAGES[id]}
                      x={layout.head[0] - 6}
                      y={layout.head[1] - 40}
                      width="54"
                      height="54"
                    />
                    <text
                      x={layout.head[0] + 56}
                      y={layout.head[1]}
                      style={{ fontFamily: "var(--font-display)" }}
                      fontSize="30"
                      fontWeight="600"
                      className="km-name"
                      data-el={id}
                      fill={ELEMENT_COLORS[id]}
                    >
                      {ELEMENTS[id].name}
                      <tspan
                        className="km-disc"
                        style={{ fontFamily: "var(--font-body)" }}
                        fontSize="17"
                        fill="#b9b4a3"
                        dx="12"
                      >
                        {ELEMENTS[id].discipline}
                      </tspan>
                    </text>
                    <text
                      x={layout.head[0] + 56}
                      y={layout.head[1] + 26}
                      style={{ fontFamily: "var(--font-body)" }}
                      fontSize="15"
                      fontStyle="italic"
                      className="km-job"
                      fill="#8f8c7e"
                    >
                      {ELEMENT_JOBS[id]}
                    </text>
                  </a>
                </g>
              );
            })}
            <g aria-hidden="true" fill="none">
              {ELEMENT_ORDER.map((id) => {
                const layout = TERRITORY_LAYOUT[id];
                const spokePath = `M${layout.hub[0]} ${layout.hub[1]}L${layout.spoke[0]} ${layout.spoke[1]}`;
                return (
                  <g key={id}>
                    <path
                      id={`sp-${id}`}
                      className="km-spoke"
                      data-el={id}
                      d={spokePath}
                      stroke={ELEMENT_COLORS[id]}
                      strokeOpacity=".35"
                      strokeDasharray="2 7"
                    />
                    {!reduceMotion && (
                      <circle r="3" className="km-spoke-dot" data-el={id} fill={ELEMENT_COLORS[id]}>
                        <animateMotion
                          dur="3.2s"
                          repeatCount="indefinite"
                          begin={`${ELEMENT_ORDER.indexOf(id) * 0.8}s`}
                        >
                          <mpath href={`#sp-${id}`} />
                        </animateMotion>
                      </circle>
                    )}
                  </g>
                );
              })}
            </g>
            <g
              className="km-earth"
              role="button"
              tabIndex={0}
              aria-label="Earth, smooth user experience. Show the overview."
              onClick={() => setSelection(null)}
              onKeyDown={(event) =>
                (event.key === "Enter" || event.key === " ") &&
                (event.preventDefault(), setSelection(null))
              }
            >
              <svg
                x="405"
                y="285"
                width="190"
                height="190"
                viewBox="0 0 400 400"
                overflow="visible"
                style={{
                  opacity: focus ? 0.55 : 1,
                  transition: "opacity 300ms",
                }}
              >
                <EarthGlobe balance={balance} highlight={focus?.el ?? null} orbit={false} />
              </svg>
              <rect
                className="km-pill"
                x="418"
                y="474"
                width="164"
                height="32"
                rx="16"
                fill="#0c110f"
                stroke="#d9c27a"
                strokeOpacity=".5"
              />
              <text
                className="km-pill-text"
                x="500"
                y="495"
                textAnchor="middle"
                style={{ fontFamily: "var(--font-display)" }}
                fontSize="17"
                fill="#d9c27a"
              >
                Earth · Smooth UX
              </text>
            </g>
            <g fill="none" strokeLinecap="round" aria-hidden="true">
              {CONNECTIONS.map((link) => {
                const from = CONCEPTS_BY_ID[link.a];
                const to = CONCEPTS_BY_ID[link.b];
                const isLit = !!focus && focus.edge(link.a, link.b);
                const idleOpacity = view === "tensions" ? 0.06 : 0.28;
                return (
                  <g key={link.a + link.b}>
                    {isLit && (
                      <path
                        d={curvedPath(from, to)}
                        stroke={
                          ELEMENT_COLORS[
                            CONCEPTS_BY_ID[focus.sel?.kind === "node" ? focus.sel.id : link.a].el
                          ]
                        }
                        strokeWidth="8"
                        opacity=".3"
                        filter="url(#km-soft)"
                      />
                    )}
                    <path
                      d={curvedPath(from, to)}
                      className={isLit ? "km-edge km-edge-lit" : "km-edge"}
                      stroke={isLit ? "#ece5d3" : "#8f8c7e"}
                      strokeWidth={isLit ? 2.4 : 1.2}
                      opacity={focus ? (isLit ? 1 : 0.06) : idleOpacity}
                      style={{
                        transition: "opacity 250ms",
                      }}
                    />
                  </g>
                );
              })}
              {TENSIONS.map((tension) => {
                if (view !== "tensions" && focus?.tension !== tension.id) return null;
                const from = CONCEPTS_BY_ID[tension.a];
                const to = CONCEPTS_BY_ID[tension.b];
                const isEmphasized =
                  !focus ||
                  focus.tension === tension.id ||
                  (focus.sel?.kind === "node" &&
                    (tension.a === focus.sel.id || tension.b === focus.sel.id));
                return (
                  <path
                    key={tension.id}
                    d={curvedPath(from, to, -0.18)}
                    className={`km-tline${reduceMotion ? "" : " km-tension"}`}
                    stroke="#ff8b6b"
                    strokeWidth={isEmphasized ? 3 : 1.5}
                    strokeDasharray="1 9"
                    opacity={isEmphasized ? 1 : 0.12}
                  />
                );
              })}
            </g>
            {CONCEPTS.map((concept) => {
              const isLit = !focus || focus.nodes.has(concept.id);
              const isSelected = selectedConceptId === concept.id;
              const hasTension = TENSIONS.some(
                (tension) => tension.a === concept.id || tension.b === concept.id,
              );
              return (
                <g
                  key={concept.id}
                  className="kn"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${concept.name}, ${ELEMENTS[concept.el].discipline}${hasTension ? ", has a tension" : ""}`}
                  style={{
                    opacity: isLit ? 1 : 0.42,
                    transition: "opacity 250ms",
                  }}
                  onPointerEnter={(event) =>
                    event.pointerType === "mouse" && setHovered(concept.id)
                  }
                  onPointerLeave={() => setHovered(null)}
                  onClick={() => {
                    setHovered(null);
                    toggleSelection({
                      kind: "node",
                      id: concept.id,
                    });
                  }}
                  onKeyDown={(event) =>
                    onConceptKeyDown(event, {
                      kind: "node",
                      id: concept.id,
                    })
                  }
                >
                  <rect
                    className="kn-ring"
                    x={concept.x - NODE_WIDTH / 2 - 5}
                    y={concept.y - NODE_HEIGHT / 2 - 5}
                    width={182}
                    height={52}
                    rx="14"
                    fill="none"
                  />
                  <rect
                    className={isSelected ? "kn-box kn-sel" : "kn-box"}
                    data-el={concept.el}
                    x={concept.x - NODE_WIDTH / 2}
                    y={concept.y - NODE_HEIGHT / 2}
                    width={NODE_WIDTH}
                    height={NODE_HEIGHT}
                    rx="10"
                    fill={isSelected ? ELEMENT_COLORS[concept.el] : "#121a16"}
                    stroke={ELEMENT_COLORS[concept.el]}
                    strokeWidth={isSelected ? 2 : 1.2}
                  />
                  <text
                    className={isSelected ? "kn-label kn-sel" : "kn-label"}
                    x={concept.x}
                    y={concept.y + 6}
                    textAnchor="middle"
                    style={{ fontFamily: "var(--font-body)" }}
                    fontWeight="700"
                    fontSize="17"
                    fill={isSelected ? "#0c110f" : "#ece5d3"}
                  >
                    {concept.name}
                  </text>
                  {view === "tensions" && hasTension && (
                    <circle
                      className="km-tdot"
                      cx={concept.x + NODE_WIDTH / 2 - 2}
                      cy={concept.y - NODE_HEIGHT / 2 + 2}
                      r="6"
                      fill="#ff8b6b"
                      stroke="#0c110f"
                      strokeWidth="2"
                    />
                  )}
                </g>
              );
            })}
          </svg>
          <div className="km-chips" aria-label="Concepts by territory">
            {ELEMENT_ORDER.map((id) => (
              <div
                key={id}
                className="km-chipgroup"
                data-element={id}
                role="group"
                aria-label={`${ELEMENTS[id].name} concepts`}
              >
                <span className="km-chiphead">
                  <ElementGlyph id={id} size={26} /> {ELEMENTS[id].name}
                </span>
                {CONCEPTS.filter((concept) => concept.el === id).map((concept) => (
                  <button
                    key={concept.id}
                    aria-pressed={selectedConceptId === concept.id}
                    onClick={() =>
                      select(
                        selectedConceptId === concept.id
                          ? null
                          : {
                              kind: "node",
                              id: concept.id,
                            },
                      )
                    }
                  >
                    {concept.name}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <p className="evidence km-note">
            A curated teaching map, not a canonical standard — people draw some of these links
            differently. WCAG references are WCAG 2.2 success criteria.
          </p>
        </div>
        <aside
          className="atlas-panel km-panel"
          ref={panelRef}
          data-element={selectionElement(selection) ?? undefined}
          aria-label="Details"
        >
          <div className="vh" aria-live="polite">
            {liveMessage}
          </div>
          <MapPanel sel={selection} setSel={select} answers={answers} setAnswers={setAnswers} />
        </aside>
      </div>
    </div>
  );
}

function selectionElement(selection) {
  return selection
    ? selection.kind === "node"
      ? CONCEPTS_BY_ID[selection.id].el
      : selection.kind === "element"
        ? selection.el
        : null
    : null;
}
