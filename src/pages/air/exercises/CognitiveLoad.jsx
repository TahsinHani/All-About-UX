import { useEffect, useState } from "react";
import { LOAD_MAX, LOAD_PARTS } from "../../../data/air/load";
import { useProgress } from "../../../app/progress/useProgress";
import { Feedback } from "../../../components/ui";

// Top-to-bottom order of the parts on the mock screen.
const MOCK_ORDER = [
  "promo",
  "ticker",
  "recipient",
  "amount",
  "fx",
  "tips",
  "stats",
  "upsell",
  "send",
  "chat",
];

// What each part looks like on the mock screen.
const MOCK_PARTS = {
  promo: (
    <span className="cl-promo">
      <b>Get 3% cashback</b> with the Nimbus Platinum card →<span className="cl-dots">● ○ ○ ○</span>
    </span>
  ),
  ticker: <span className="cl-ticker">GBP/EUR 1.1642 ▲ · USD/JPY 151.20 ▼ · EUR/USD 1.0861 ▲</span>,
  recipient: (
    <span className="m-field">
      <span>To</span>
      <span className="m-input">Ana Souza · •••• 4821</span>
    </span>
  ),
  amount: (
    <span className="m-field">
      <span>Amount</span>
      <span className="m-input">£250.00</span>
    </span>
  ),
  fx: <span className="cl-fee">Fee £1.20 · Ana gets €289.65 · Arrives today by 18:00</span>,
  tips: (
    <span className="cl-tips">
      <b>Did you know?</b> You can freeze your card in the app. You can also set savings goals,
      round-ups and spending categories.
    </span>
  ),
  stats: (
    <span className="cl-stats" aria-hidden="true">
      <span>Spending this month</span>
      <span className="cl-bars">
        {[40, 72, 30, 88, 55, 64, 20].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </span>
    </span>
  ),
  upsell: (
    <span className="cl-upsell">
      <span className="cl-box">✓</span> Add transfer insurance (£2.99)
    </span>
  ),
  send: <span className="m-btn solid wide">Send £250.00</span>,
  chat: (
    <span className="cl-chat">
      💬<span className="cl-badge">3</span>
    </span>
  ),
};

export function CognitiveLoad() {
  const [removed, setRemoved] = useState(() => new Set());
  const [last, setLast] = useState(null);
  const { complete } = useProgress();

  const shown = LOAD_PARTS.filter((part) => !removed.has(part.id));
  const load = shown.reduce((sum, part) => sum + part.cost, 0);
  const loadPercent = Math.round((load / LOAD_MAX) * 100);
  const clutterLeft = shown.filter((part) => !part.essential).length;
  const essentialsLost = LOAD_PARTS.filter((part) => part.essential && removed.has(part.id));
  const solved = clutterLeft === 0 && essentialsLost.length === 0;

  useEffect(() => {
    if (solved) complete("air.load");
  }, [solved, complete]);

  const toggle = (part) => {
    setRemoved((prev) => {
      const next = new Set(prev);
      if (next.has(part.id)) next.delete(part.id);
      else next.add(part.id);
      return next;
    });
    setLast(part.id);
  };

  const lastPart = LOAD_PARTS.find((part) => part.id === last);
  const lastRemoved = lastPart && removed.has(lastPart.id);

  return (
    <div className="cl">
      <div className="cl-device">
        <div className="mock cl-screen" role="group" aria-label="Preview of the send money screen">
          <span className="cl-title">Send money</span>
          {MOCK_ORDER.map((id) =>
            removed.has(id) ? null : (
              <span key={id} className="cl-part">
                {MOCK_PARTS[id]}
              </span>
            ),
          )}
        </div>
      </div>

      <div className="cl-side">
        <div className="cl-meter" aria-live="polite">
          <span className="small">
            <b>Cognitive load: {loadPercent}%</b>
            {solved ? " — just the task." : ` · ${clutterLeft} distractions left`}
          </span>
          <div className="meter cl-load" aria-hidden="true">
            <span style={{ width: `${loadPercent}%` }} />
          </div>
        </div>

        <fieldset className="cl-list">
          <legend className="small muted">On screen — untick anything the task doesn’t need</legend>
          {LOAD_PARTS.map((part) => (
            <label key={part.id} className={`cl-item ${removed.has(part.id) ? "off" : ""}`}>
              <input
                type="checkbox"
                checked={!removed.has(part.id)}
                onChange={() => toggle(part)}
              />
              <span>{part.label}</span>
            </label>
          ))}
        </fieldset>

        {lastPart && (
          <Feedback
            ok={!(lastRemoved && lastPart.essential)}
            role="status"
            title={
              lastRemoved
                ? lastPart.essential
                  ? "That one was essential."
                  : "Extraneous load removed."
                : lastPart.essential
                  ? "Restored — the task needs it."
                  : "Back on screen."
            }
          >
            <p>{lastPart.why}</p>
          </Feedback>
        )}
        {solved && (
          <p className="small">
            <b>Notice what didn’t change:</b> the task itself. You can’t remove intrinsic load — the
            recipient, the amount, the cost — only the load the design added on top.
          </p>
        )}
      </div>
    </div>
  );
}
