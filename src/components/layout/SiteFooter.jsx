import { useState } from "react";
import { useProgress } from "../../progress/useProgress";
import { ElementGlyph } from "../ElementGlyph";

const SOURCES = [
  ["https://www.nngroup.com/articles/ten-usability-heuristics/", "Nielsen Norman Group"],
  ["https://lawsofux.com/", "Laws of UX — Jon Yablonski"],
  ["https://www.w3.org/TR/WCAG22/", "WCAG 2.2 — W3C"],
  ["https://www.w3.org/WAI/", "W3C Web Accessibility Initiative"],
  ["https://www.interaction-design.org/", "Interaction Design Foundation"],
];

export function SiteFooter() {
  const { reset, state } = useProgress();
  const [confirming, setConfirming] = useState(false);
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <p className="foot-brand">
            <ElementGlyph id="earth" size={22} />
            {" All About UX — Earth"}
          </p>
          <p className="small muted">
            Four elements. One experience. An educational atlas built to practise what it teaches.
          </p>
        </div>
        <div>
          <h2 className="foot-h">Sources we rely on</h2>
          <ul className="foot-src small">
            {SOURCES.map(([href, name]) => (
              <li key={href}>
                <a href={href}>{name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="foot-h">Your progress</h2>
          <p className="small muted">
            Kept only in this browser. No account, nothing sent anywhere.
          </p>
          {confirming ? (
            <div className="confirm" role="group" aria-label="Confirm clearing progress">
              <p className="small">Clear every fragment and badge? This can’t be undone.</p>
              <button
                className="btn"
                onClick={() => {
                  reset();
                  setConfirming(false);
                }}
              >
                Yes, clear
              </button>
              <button className="btn ghost" onClick={() => setConfirming(false)}>
                Keep it
              </button>
            </div>
          ) : (
            <button
              className="btn ghost"
              onClick={() => setConfirming(true)}
              disabled={!state.done.length && !state.visited.length}
            >
              Clear my progress
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
