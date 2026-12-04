import { useEffect, useState } from "react";
import { BEFORE_AFTER_PAIRS } from "../../../data/fire/beforeAfter";
import { useProgress } from "../../../app/progress/useProgress";

export function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [reveal, setReveal] = useState(50);
  const [explored, setExplored] = useState(() => new Set());
  const { complete } = useProgress();
  const pair = BEFORE_AFTER_PAIRS[active];
  useEffect(() => {
    if (explored.size === BEFORE_AFTER_PAIRS.length) {
      complete("fire.beforeafter");
    }
  }, [explored, complete]);
  return (
    <div className="ba">
      <div className="ba-tabs" role="tablist" aria-label="Examples">
        {BEFORE_AFTER_PAIRS.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={index === active}
            aria-controls="ba-panel"
            id={`ba-t-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => {
              setActive(index);
              setReveal(50);
            }}
            onKeyDown={(event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              const nextIndex =
                (index + (event.key === "ArrowRight" ? 1 : -1) + BEFORE_AFTER_PAIRS.length) %
                BEFORE_AFTER_PAIRS.length;
              setActive(nextIndex);
              setReveal(50);
              document.getElementById(`ba-t-${nextIndex}`)?.focus();
            }}
          >
            {item.title}
            {explored.has(index) && <span aria-label=" (explored)">{" ✓"}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="ba-panel" aria-labelledby={`ba-t-${active}`} className="ba-panel">
        <div className="ba-stage">
          <div className="ba-layer before">
            <span className="ba-tag">Before</span>
            {pair.before}
          </div>
          <div
            className="ba-layer after"
            style={{
              clipPath: `inset(0 0 0 ${100 - reveal}%)`,
            }}
            aria-hidden={reveal < 5}
          >
            <span className="ba-tag r">After</span>
            {pair.after}
          </div>
          <div
            className="ba-handle"
            style={{
              left: `${100 - reveal}%`,
            }}
            aria-hidden="true"
          />
        </div>
        <label className="ba-range">
          <span>Reveal the improved version</span>
          <input
            type="range"
            min={0}
            max={100}
            value={reveal}
            onChange={(event) => {
              const value = +event.target.value;
              setReveal(value);
              // Sliding most of the way across marks this example as explored.
              if (value >= 70) setExplored((prev) => new Set(prev).add(active));
            }}
            aria-valuetext={`${reveal}% of the improved version shown`}
          />
        </label>
        <ol className="ba-notes">
          {pair.notes.map(([change, reason]) => (
            <li key={change}>
              <b>{change}</b>
              <span>{reason}</span>
            </li>
          ))}
        </ol>
        <p className="small muted">
          Slide at least most of the way across in each example to mark it explored.
        </p>
      </div>
    </div>
  );
}
