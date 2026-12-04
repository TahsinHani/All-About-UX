import { useEffect, useState } from "react";
import { SR_VERSIONS } from "../../../data/life/screenReader";
import { useProgress } from "../../../app/progress/useProgress";
import { Arrow } from "../../../components/ui";

const VERSION_IDS = Object.keys(SR_VERSIONS);

export function ScreenReaderPerspective() {
  const [versionId, setVersionId] = useState("soup");
  const [position, setPosition] = useState({ soup: -1, semantic: -1 });
  const [finished, setFinished] = useState(() => new Set());
  const { complete } = useProgress();

  const version = SR_VERSIONS[versionId];
  const index = position[versionId];
  const step = index >= 0 ? version.steps[index] : null;
  const last = version.steps.length - 1;

  useEffect(() => {
    if (finished.size === VERSION_IDS.length) complete("life.screenreader");
  }, [finished, complete]);

  const go = (next) => {
    const clamped = Math.max(-1, Math.min(last, next));
    setPosition((prev) => ({ ...prev, [versionId]: clamped }));
    if (clamped === last) setFinished((prev) => new Set(prev).add(versionId));
  };

  return (
    <div className="sr">
      <div className="sr-tabs" role="group" aria-label="Version of the card">
        {VERSION_IDS.map((id) => (
          <button
            key={id}
            className="choice"
            aria-pressed={versionId === id}
            onClick={() => setVersionId(id)}
          >
            {SR_VERSIONS[id].name}
            {finished.has(id) && <span className="vh"> (heard to the end)</span>}
            {finished.has(id) && (
              <span className="gs-tick" aria-hidden="true">
                ✓
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="small muted">{version.summary}</p>

      <div className="sr-grid">
        <div className="mock sr-card" aria-hidden="true" data-current={step?.part}>
          <span className={`sr-part sr-heading ${step?.part === "heading" ? "on" : ""}`}>
            Summer Sale
          </span>
          <span className={`sr-part sr-image ${step?.part === "image" ? "on" : ""}`}>⛰</span>
          <span className={`sr-part ${step?.part === "text" ? "on" : ""}`}>
            Up to 40% off outdoor gear until Sunday.
          </span>
          <span className={`sr-part sr-list ${step?.part === "list" ? "on" : ""}`}>
            <span>✓ Free delivery</span>
            <span>✓ 30-day returns</span>
          </span>
          <span className="sr-actions">
            <span className={`sr-part sr-more ${step?.part === "more" ? "on" : ""}`}>
              Read more
            </span>
            <span className={`sr-part sr-save ${step?.part === "save" ? "on" : ""}`}>♡</span>
          </span>
        </div>

        <div className="sr-side">
          <div className="sr-speech" aria-live="polite">
            <span className="kicker">Screen reader says</span>
            <p className="sr-say">
              {step
                ? step.say
                  ? `“${step.say}”`
                  : "(nothing — it skips straight past)"
                : "Press “Next item” to start reading the card."}
            </p>
          </div>
          {step && (
            <>
              <pre className="snippet sr-code">{step.code}</pre>
              <p className="small">{step.note}</p>
            </>
          )}
          <div className="sr-nav">
            <button className="btn ghost" onClick={() => go(index - 1)} aria-disabled={index < 0}>
              ← Previous
            </button>
            <span className="small muted">
              {index + 1} of {version.steps.length}
            </span>
            <button className="btn" onClick={() => go(index + 1)} aria-disabled={index >= last}>
              Next item <Arrow />
            </button>
          </div>
          {index >= last && !finished.has(VERSION_IDS.find((id) => id !== versionId)) && (
            <button
              className="btn quiet"
              onClick={() => setVersionId(VERSION_IDS.find((id) => id !== versionId))}
            >
              Now hear the other version →
            </button>
          )}
        </div>
      </div>
      <p className="evidence">
        Simplified for learning. Real screen readers — NVDA, JAWS, VoiceOver, TalkBack — word things
        differently, and people navigate in many ways: by heading, by link, by landmark.
      </p>
    </div>
  );
}
