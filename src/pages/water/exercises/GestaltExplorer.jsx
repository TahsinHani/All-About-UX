import { useEffect, useRef, useState } from "react";
import { useProgress } from "../../../app/progress/useProgress";

const WIDTH = 480;
const HEIGHT = 300;
const COUNT = 12;
const R = 14;

// An even 4 × 3 grid; similarity and common region use it so spacing can't explain grouping.
const grid = () =>
  Array.from({ length: COUNT }, (_, i) => ({
    x: 90 + (i % 4) * 100,
    y: 70 + Math.floor(i / 4) * 80,
  }));

const ARRANGEMENTS = {
  scatter: {
    name: "No principle",
    text: "Evenly scattered, identical shapes. Nothing tells your eye what belongs together, so you see twelve separate things — or one shapeless crowd.",
    // Hand-placed so no rows, lines or clusters appear by accident.
    positions: () =>
      [
        [70, 60],
        [205, 45],
        [350, 75],
        [430, 150],
        [120, 150],
        [265, 130],
        [60, 250],
        [180, 235],
        [320, 205],
        [410, 255],
        [250, 260],
        [150, 95],
      ].map(([x, y]) => ({ x, y })),
  },
  proximity: {
    name: "Proximity",
    text: "Same shapes, same colour — only the spacing changed. Now you see three groups of four. In layouts, spacing is the cheapest way to show structure.",
    positions: () =>
      Array.from({ length: COUNT }, (_, i) => {
        const cluster = Math.floor(i / 4);
        const k = i % 4;
        return { x: 70 + cluster * 160 + (k % 2) * 36, y: 130 + Math.floor(k / 2) * 36 };
      }),
  },
  similarity: {
    name: "Similarity",
    text: "Spacing is perfectly even, yet you see columns: shape and colour group them. Make things that behave alike look alike — and different things look different.",
    positions: grid,
  },
  region: {
    name: "Common region",
    text: "Still an even grid, but two boxes split it into two groups. A shared container beats spacing — which is why cards are so effective.",
    positions: grid,
  },
  continuity: {
    name: "Continuity",
    text: "You see two smooth lines crossing — not four short segments meeting in the middle. The eye follows the smoothest path, which is how people read a row of items as one sequence.",
    positions: () =>
      Array.from({ length: COUNT }, (_, i) => {
        const t = (i % 6) / 5;
        const x = 60 + t * 360;
        const curve = Math.sin(t * Math.PI) * 30;
        return i < 6 ? { x, y: 50 + t * 200 - curve } : { x, y: 250 - t * 200 - curve };
      }),
  },
};
const PRINCIPLES = ["proximity", "similarity", "region", "continuity"];

export function GestaltExplorer() {
  const [mode, setMode] = useState("scatter");
  const [positions, setPositions] = useState(() => ARRANGEMENTS.scatter.positions());
  const [seen, setSeen] = useState(() => new Set());
  const [moved, setMoved] = useState(false);
  const [dragging, setDragging] = useState(null);
  const svgRef = useRef(null);
  const { complete } = useProgress();

  const solved = seen.size === PRINCIPLES.length && moved;
  useEffect(() => {
    if (solved) complete("water.gestalt");
  }, [solved, complete]);

  const arrange = (id) => {
    setMode(id);
    setPositions(ARRANGEMENTS[id].positions());
    if (PRINCIPLES.includes(id)) setSeen((prev) => new Set(prev).add(id));
  };

  const moveTo = (index, x, y) => {
    setPositions((prev) =>
      prev.map((point, i) =>
        i === index
          ? { x: Math.max(R, Math.min(WIDTH - R, x)), y: Math.max(R, Math.min(HEIGHT - R, y)) }
          : point,
      ),
    );
    setMoved(true);
  };

  // Convert a pointer position to SVG coordinates.
  const toSvg = (event) => {
    const matrix = svgRef.current.getScreenCTM().inverse();
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
    return { x: point.x, y: point.y };
  };

  const onKeyDown = (event, index) => {
    const step = event.shiftKey ? 30 : 10;
    const delta = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    moveTo(index, positions[index].x + delta[0], positions[index].y + delta[1]);
  };

  const columnStyle = (index) => {
    if (mode !== "similarity") return { square: false, tint: false };
    const odd = index % 2 === 1;
    return { square: odd, tint: odd };
  };

  return (
    <div className="gestalt">
      <div className="gestalt-stage">
        <div className="gestalt-modes" role="group" aria-label="Arrangement">
          {Object.entries(ARRANGEMENTS).map(([id, arrangement]) => (
            <button
              key={id}
              className="choice"
              aria-pressed={mode === id}
              onClick={() => arrange(id)}
            >
              {arrangement.name}
              {seen.has(id) && <span className="vh"> (explored)</span>}
              {seen.has(id) && (
                <span className="gs-tick" aria-hidden="true">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
        <svg
          ref={svgRef}
          className="gestalt-canvas"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          onPointerMove={(event) => {
            if (dragging === null) return;
            const { x, y } = toSvg(event);
            moveTo(dragging, x, y);
          }}
          onPointerUp={() => setDragging(null)}
          onPointerLeave={() => setDragging(null)}
          aria-labelledby="gestalt-caption"
          role="group"
        >
          {mode === "region" && (
            <g className="gs-region" aria-hidden="true">
              <rect x="40" y="25" width="200" height="250" rx="22" />
              <rect x="240" y="25" width="200" height="250" rx="22" />
            </g>
          )}
          {positions.map((point, index) => {
            const { square, tint } = columnStyle(index);
            return (
              <g
                key={index}
                className={`gs-shape ${tint ? "tint" : ""} ${dragging === index ? "drag" : ""}`}
                style={{ transform: `translate(${point.x}px, ${point.y}px)` }}
                tabIndex={0}
                role="img"
                aria-label={`Shape ${index + 1} of ${COUNT}, ${square ? "square" : "circle"}. Arrow keys move it.`}
                onKeyDown={(event) => onKeyDown(event, index)}
                onPointerDown={(event) => {
                  event.currentTarget.ownerSVGElement.setPointerCapture?.(event.pointerId);
                  setDragging(index);
                }}
              >
                {square ? (
                  <rect x={-R} y={-R} width={R * 2} height={R * 2} rx="3" />
                ) : (
                  <circle r={R} />
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="gestalt-side">
        <div id="gestalt-caption" className="panel" aria-live="polite">
          <p className="kicker">{ARRANGEMENTS[mode].name}</p>
          <p>{ARRANGEMENTS[mode].text}</p>
        </div>
        <p className="small muted">
          Drag any shape — or focus it and use the arrow keys (Shift for bigger steps) — and watch
          the grouping break or form.
        </p>
        <p className="small">
          <b>{seen.size}</b> of {PRINCIPLES.length} principles explored ·{" "}
          {moved ? "you’ve moved a shape" : "move a shape yourself"}
        </p>
      </div>
    </div>
  );
}
