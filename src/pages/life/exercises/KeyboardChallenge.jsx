import { useEffect, useRef, useState } from "react";
import { useProgress } from "../../../app/progress/useProgress";
import { Feedback } from "../../../components/ui";

const REPAIRS = [
  {
    id: "button",
    label: "Make “Accept” a real <button>",
    problem:
      "The cookie banner’s Accept is a <div> with a click handler. It can’t receive focus, so keyboard users can never get past the banner.",
    fixed: "A native <button> is focusable and responds to Enter and Space with no extra code.",
    sc: "2.1.1 Keyboard (A)",
  },
  {
    id: "focus",
    label: "Restore the focus indicator",
    problem:
      "A stylesheet sets outline: none on every control. Focus is moving — you just can’t see where.",
    fixed:
      "A clear focus ring, shown with :focus-visible, tells keyboard users where they are at every step.",
    sc: "2.4.7 Focus Visible (AA)",
  },
  {
    id: "radios",
    label: "Turn time slots into radio buttons",
    problem:
      "Time slots are <span>s that only respond to clicks. They are skipped by Tab and announce nothing to screen readers.",
    fixed:
      "A radio group is one Tab stop; arrow keys move between times, and the chosen time is announced.",
    sc: "2.1.1 Keyboard (A) · 4.1.2 Name, Role, Value (A)",
  },
  {
    id: "trap",
    label: "Release the keyboard trap in Notes",
    problem:
      "The Notes box swallows the Tab key (a misguided attempt to insert tab characters). Once inside, keyboard users can’t leave.",
    fixed:
      "Tab now moves on, as people expect. If a field truly needs Tab, give an obvious way out and say what it is.",
    sc: "2.1.2 No Keyboard Trap (A)",
  },
];
const TIMES = ["18:00", "18:30", "19:00", "19:30", "20:00"];

export function KeyboardChallenge() {
  const [repaired, setRepaired] = useState(() => new Set());
  const [accepted, setAccepted] = useState(false);
  const [time, setTime] = useState("");
  const [trapMessage, setTrapMessage] = useState("");
  const [result, setResult] = useState(null); // "keyboard" | "pointer"
  const [solved, setSolved] = useState(false);
  const escapeRef = useRef(null);
  const lastInput = useRef("pointer"); // How the visitor last interacted with the widget.
  const { complete } = useProgress();

  const fixed = (id) => repaired.has(id);
  const allRepaired = repaired.size === REPAIRS.length;

  useEffect(() => {
    if (solved) complete("life.keyboard");
  }, [solved, complete]);

  const toggleRepair = (id) => {
    setRepaired((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setResult(null);
  };

  const onNotesKeyDown = (event) => {
    if (fixed("trap")) return;
    if (event.key === "Tab") {
      event.preventDefault();
      setTrapMessage(
        "Trapped: Tab does nothing here. Press Escape to get out — real traps rarely offer one.",
      );
    } else if (event.key === "Escape") {
      setTrapMessage("");
      escapeRef.current?.focus();
    }
  };

  const book = (event) => {
    event.preventDefault();
    // Touch-only devices have no keyboard to test with, so a tap counts there.
    const touchOnly = window.matchMedia("(pointer: coarse) and (hover: none)").matches;
    const byKeyboard = lastInput.current === "keyboard";
    if (!time) {
      setResult("no-time");
      return;
    }
    const via = byKeyboard ? "keyboard" : "pointer";
    setResult(via);
    if (allRepaired && (byKeyboard || touchOnly)) setSolved(true);
  };

  const reset = () => {
    setRepaired(new Set());
    setAccepted(false);
    setTime("");
    setTrapMessage("");
    setResult(null);
    setSolved(false);
  };

  return (
    <div className="kb">
      <div
        className={`kb-widget mock ${fixed("focus") ? "" : "kb-nofocus"}`}
        onKeyDownCapture={() => {
          lastInput.current = "keyboard";
        }}
        onPointerDownCapture={() => {
          lastInput.current = "pointer";
        }}
      >
        <span className="kb-title">Book a table · Olive &amp; Ash</span>
        {!accepted ? (
          <span className="kb-cookie">
            <span>We use cookies to remember your booking. Accept to continue.</span>
            {fixed("button") ? (
              <button type="button" className="m-btn solid" onClick={() => setAccepted(true)}>
                Accept
              </button>
            ) : (
              // Deliberately broken for the exercise: not focusable, no keyboard support.
              <div className="m-btn solid kb-fake" onClick={() => setAccepted(true)}>
                Accept
              </div>
            )}
          </span>
        ) : (
          <form className="kb-form" onSubmit={book}>
            <span className="kb-row">
              <label className="kb-field">
                <span>Date</span>
                <select defaultValue="fri">
                  <option value="fri">Fri 12 Dec</option>
                  <option value="sat">Sat 13 Dec</option>
                </select>
              </label>
              <label className="kb-field">
                <span>Guests</span>
                <select defaultValue="2">
                  {[1, 2, 3, 4, 5, 6].map((count) => (
                    <option key={count}>{count}</option>
                  ))}
                </select>
              </label>
            </span>
            {fixed("radios") ? (
              <fieldset className="kb-times">
                <legend>Time</legend>
                {TIMES.map((slot) => (
                  <label key={slot} className={`kb-slot ${time === slot ? "on" : ""}`}>
                    <input
                      type="radio"
                      name="kb-time"
                      value={slot}
                      checked={time === slot}
                      onChange={() => setTime(slot)}
                    />
                    {slot}
                  </label>
                ))}
              </fieldset>
            ) : (
              <span className="kb-times">
                <span className="kb-legend">Time</span>
                {TIMES.map((slot) => (
                  // Deliberately broken for the exercise: mouse-only spans.
                  <span
                    key={slot}
                    className={`kb-slot ${time === slot ? "on" : ""}`}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </span>
                ))}
              </span>
            )}
            <label className="kb-field">
              <span>Notes (optional)</span>
              <textarea rows={2} onKeyDown={onNotesKeyDown} onBlur={() => setTrapMessage("")} />
            </label>
            <span className="kb-trap-msg" role="status">
              {trapMessage}
            </span>
            <span ref={escapeRef} tabIndex={-1} className="kb-escape" />
            <button type="submit" className="m-btn green wide">
              Book table{time ? ` for ${time}` : ""}
            </button>
          </form>
        )}
      </div>

      <div className="kb-side">
        <div className="kb-result" role="status">
          {solved ? (
            <Feedback ok title="Booked — with the keyboard alone.">
              <p>
                Four small fixes, most of them “use the native element”, turned a mouse-only widget
                into one everyone can use.
              </p>
            </Feedback>
          ) : result === "pointer" ? (
            <Feedback title="Booked — but with a pointer.">
              <p>
                {allRepaired
                  ? "Now do it again with only the keyboard: Tab to move, Space or Enter to act, arrow keys inside the time group."
                  : "Put the mouse aside and try with only the keyboard. You’ll find what still blocks you."}
              </p>
            </Feedback>
          ) : result === "no-time" ? (
            <Feedback title="Choose a time first.">
              <p>Can you reach the time slots with Tab?</p>
            </Feedback>
          ) : result === "keyboard" ? (
            <Feedback title="You made it through with the keyboard — impressive.">
              <p>Now apply all four repairs so nobody else has to work that hard.</p>
            </Feedback>
          ) : (
            <p className="small muted">
              Click into the widget, then use only Tab, Shift+Tab, Enter, Space and the arrow keys.
            </p>
          )}
        </div>

        <fieldset className="kb-repairs">
          <legend className="small muted">Repairs — {repaired.size} of 4 applied</legend>
          {REPAIRS.map((repair) => (
            <div key={repair.id} className={`kb-repair ${fixed(repair.id) ? "on" : ""}`}>
              <label className="cl-item">
                <input
                  type="checkbox"
                  checked={fixed(repair.id)}
                  onChange={() => toggleRepair(repair.id)}
                />
                <span>{repair.label}</span>
              </label>
              <p className="small">{fixed(repair.id) ? repair.fixed : repair.problem}</p>
              <p className="evidence">WCAG {repair.sc}</p>
            </div>
          ))}
        </fieldset>
        <button className="btn quiet" onClick={reset}>
          Break it again
        </button>
      </div>
    </div>
  );
}
