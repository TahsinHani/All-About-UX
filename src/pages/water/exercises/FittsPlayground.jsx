import { useEffect, useRef, useState } from "react";
import { useProgress } from "../../../app/progress/useProgress";
import { Field, Meter } from "../../../components/ui";

const START_X = 48; // Centre of the start button, in px from the arena's left edge.
const TRIALS_NEEDED = 8;
const LEVELS_NEEDED = 3;

// Index of difficulty, Shannon formulation: log2(D / W + 1).
const difficulty = (distance, width) => Math.log2(distance / width + 1);

// Least-squares fit of time = a + b · difficulty.
function fitLine(trials) {
  const n = trials.length;
  const meanX = trials.reduce((sum, trial) => sum + trial.id, 0) / n;
  const meanY = trials.reduce((sum, trial) => sum + trial.ms, 0) / n;
  const sxx = trials.reduce((sum, trial) => sum + (trial.id - meanX) ** 2, 0);
  if (sxx < 0.01) return null;
  const sxy = trials.reduce((sum, trial) => sum + (trial.id - meanX) * (trial.ms - meanY), 0);
  const b = sxy / sxx;
  return { a: meanY - b * meanX, b };
}

export function FittsPlayground() {
  const [size, setSize] = useState(64);
  const [distance, setDistance] = useState(260);
  const [maxDistance, setMaxDistance] = useState(560);
  const [startedAt, setStartedAt] = useState(null);
  const [trials, setTrials] = useState([]);
  const [misses, setMisses] = useState(0);
  const [message, setMessage] = useState("");
  const arenaRef = useRef(null);
  const targetRef = useRef(null);
  const { complete } = useProgress();

  // Keep the target inside the arena on narrow screens.
  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;
    const observer = new ResizeObserver(([entry]) => {
      setMaxDistance(Math.max(140, Math.floor(entry.contentRect.width - START_X - 70)));
    });
    observer.observe(arena);
    return () => observer.disconnect();
  }, []);

  const reach = Math.min(distance, maxDistance);
  const levels = new Set(trials.map((trial) => Math.round(trial.id * 2) / 2)).size;
  const solved = trials.length >= TRIALS_NEEDED && levels >= LEVELS_NEEDED;

  useEffect(() => {
    if (solved) complete("water.fitts");
  }, [solved, complete]);

  const start = () => {
    setStartedAt(performance.now());
    setMessage("Go!");
    requestAnimationFrame(() => targetRef.current?.focus({ preventScroll: true }));
  };

  const hit = (event) => {
    event.stopPropagation();
    if (startedAt === null) return;
    const ms = Math.round(performance.now() - startedAt);
    const id = difficulty(reach, size);
    setTrials((prev) => [...prev, { d: reach, w: size, id, ms }]);
    setStartedAt(null);
    setMessage(`${ms} ms at difficulty ${id.toFixed(2)} bits.`);
  };

  const miss = () => {
    if (startedAt === null) return;
    setMisses((count) => count + 1);
    setMessage("Missed — keep going, the clock is still running.");
  };

  const line = trials.length >= 2 ? fitLine(trials) : null;

  return (
    <div className="fitts">
      <div className="fitts-controls">
        <Field
          label={
            <>
              Target size: <b>{size}px</b>
            </>
          }
        >
          <input
            type="range"
            min="16"
            max="120"
            step="4"
            value={size}
            onChange={(event) => setSize(+event.target.value)}
          />
        </Field>
        <Field
          label={
            <>
              Distance: <b>{reach}px</b>
            </>
          }
        >
          <input
            type="range"
            min="100"
            max={maxDistance}
            step="10"
            value={reach}
            onChange={(event) => setDistance(+event.target.value)}
          />
        </Field>
        <div className="fitts-presets">
          <button
            className="btn quiet"
            onClick={() => {
              setSize(96);
              setDistance(120);
            }}
          >
            Easy: big and near
          </button>
          <button
            className="btn quiet"
            onClick={() => {
              setSize(20);
              setDistance(maxDistance);
            }}
          >
            Hard: small and far
          </button>
        </div>
        <p className="small muted">
          Difficulty: <b>{difficulty(reach, size).toFixed(2)} bits</b> = log₂({reach} / {size} + 1)
        </p>
      </div>

      {/* Clicking empty space while timing counts as a miss; the buttons are the real controls. */}
      <div
        ref={arenaRef}
        className={`fitts-arena ${startedAt !== null ? "armed" : ""}`}
        onClick={miss}
        role="presentation"
      >
        <button
          className="fitts-start"
          style={{ left: START_X - 32 }}
          onClick={(event) => {
            event.stopPropagation();
            start();
          }}
          disabled={startedAt !== null}
        >
          Start
        </button>
        <button
          ref={targetRef}
          className="fitts-target"
          style={{
            left: START_X + reach - size / 2,
            width: size,
            height: size,
          }}
          onClick={hit}
          aria-label="Target"
          aria-disabled={startedAt === null}
        />
      </div>
      <p className="small" role="status">
        {message || "Press Start, then hit the target as fast as you can."}
      </p>

      <div className="fitts-results">
        <div>
          <p className="small">
            <b>{trials.length}</b> hits · <b>{levels}</b> difficulty levels · {misses} misses
          </p>
          <Meter
            value={Math.min(
              1,
              (Math.min(trials.length, TRIALS_NEEDED) / TRIALS_NEEDED +
                Math.min(levels, LEVELS_NEEDED) / LEVELS_NEEDED) /
                2,
            )}
            aria-hidden="true"
          />
          {line && line.b > 0 && (
            <p className="small">
              Your fit: time ≈ {Math.round(line.a)} + {Math.round(line.b)} × difficulty (ms). Each
              extra bit of difficulty costs you about {Math.round(line.b)} ms.
            </p>
          )}
          {trials.length > 0 && (
            <button
              className="btn quiet"
              onClick={() => {
                setTrials([]);
                setMisses(0);
              }}
            >
              Clear results
            </button>
          )}
        </div>
        <FittsChart trials={trials} line={line} />
      </div>
      <p className="evidence">
        Fitts’s Law describes pointing with a mouse, finger or pen. If you used the keyboard, the
        target was focused for you — which is exactly why keyboard shortcuts beat pointing for
        frequent actions.
      </p>
    </div>
  );
}

function FittsChart({ trials, line }) {
  const maxMs = Math.max(1000, ...trials.map((trial) => trial.ms));
  const x = (id) => 40 + (id / 6) * 340;
  const y = (ms) => 170 - (ms / maxMs) * 150;
  const summary = trials.length
    ? `Chart of ${trials.length} hits: times from ${Math.min(...trials.map((trial) => trial.ms))} to ${Math.max(...trials.map((trial) => trial.ms))} milliseconds.`
    : "Empty chart. Your hits will appear here.";
  return (
    <svg className="fitts-chart" viewBox="0 0 400 200" role="img" aria-label={summary}>
      <line x1="40" y1="170" x2="390" y2="170" className="axis" />
      <line x1="40" y1="20" x2="40" y2="170" className="axis" />
      <text x="215" y="194" textAnchor="middle">
        Difficulty (bits)
      </text>
      <text x="10" y="100" transform="rotate(-90 10 100)" textAnchor="middle">
        Time (ms)
      </text>
      {[0, 2, 4, 6].map((tick) => (
        <text key={tick} x={x(tick)} y="183" textAnchor="middle">
          {tick}
        </text>
      ))}
      {line && line.b > 0 && (
        <line
          x1={x(0.5)}
          y1={y(line.a + line.b * 0.5)}
          x2={x(6)}
          y2={y(line.a + line.b * 6)}
          className="fit"
        />
      )}
      {trials.map((trial, index) => (
        <circle key={index} cx={x(Math.min(6, trial.id))} cy={y(trial.ms)} r="5" className="dot" />
      ))}
    </svg>
  );
}
