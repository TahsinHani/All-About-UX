// 05 · Error Prevention: switch on fixes, then watch a test user try the booking form.
import { useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { Note } from "../components/ui";
import { MockHeading } from "../specimens/parts";
import { useLab } from "../state/LabContext";
import { useTimers } from "../useTimers";

const FIXES = [
  ["date", "Use a date picker"],
  ["phone", "Accept phone numbers in any format"],
  ["qty", "Default parcels to 1"],
  ["cancel", "Move Cancel away, and ask first"],
];
// [fix that prevents it, what Sam does, with the fix, without it]
const STEPS = [
  [
    "date",
    "Sam types 31/02 for the delivery date.",
    "The picker only offers real dates.",
    "31 February doesn’t exist. Rejected at submit.",
  ],
  [
    "phone",
    "Sam types the phone number as 07700 900123.",
    "Spaces are fine.",
    "The “no spaces” rule rejects a valid number.",
  ],
  [
    "qty",
    "Sam doesn’t notice the Parcels field.",
    "It already says 1.",
    "The booking is for 0 parcels.",
  ],
  [
    "cancel",
    "Sam glances at a message and taps beside Confirm.",
    "Cancel isn’t there, and it would ask first anyway.",
    "The booking is cancelled.",
  ],
];
const NO_FIXES = { date: false, phone: false, qty: false, cancel: false };
const isoDay = (offsetDays) => new Date(Date.now() + offsetDays * 864e5).toISOString().slice(0, 10);

function validate(form, fixes) {
  const errors = [];
  const date = form.get("date").trim();
  const phone = form.get("phone").trim();
  const parcels = Number(form.get("parcels"));
  if (!fixes.date) {
    const match = date.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    const day = match && new Date(+match[3], +match[2] - 1, +match[1]);
    if (!match || day.getDate() !== +match[1] || day.getMonth() !== +match[2] - 1)
      errors.push("Date: not a real date.");
    else if (day < new Date()) errors.push("Date: must be in the future.");
  }
  if (!phone) errors.push("Phone: required.");
  else if (!fixes.phone && /\D/.test(phone)) errors.push("Phone: numbers only, no spaces.");
  else if (phone.replace(/\D/g, "").length < 10) errors.push("Phone: too short.");
  if (!(parcels >= 1)) errors.push("Parcels: must be at least 1.");
  return errors;
}

export function BookingExperiment({ hid }) {
  const { say, unlock, finishExperiment } = useLab();
  const [fixes, setFixes] = useState(NO_FIXES);
  const [log, setLog] = useState([]); // [{ step, ok, result }]
  const [running, setRunning] = useState(false);
  const [best, setBest] = useState(0);
  const [askCancel, setAskCancel] = useState(false);
  const [result, setResult] = useState(null); // { ok, lines }
  const [dates] = useState(() => ({ min: isoDay(1), max: isoDay(30) }));
  const { later, clear } = useTimers();

  const runSam = () => {
    setRunning(true);
    setLog([]);
    const entries = STEPS.map(([fix, step, prevented, slipped]) => ({
      step,
      ok: fixes[fix],
      result: fixes[fix] ? prevented : slipped,
    }));
    entries.forEach((entry, i) =>
      later(
        () => {
          setLog(entries.slice(0, i + 1));
          if (i === entries.length - 1) {
            setRunning(false);
            const prevented = entries.filter((item) => item.ok).length;
            setBest((prev) => Math.max(prev, prevented));
            if (prevented === entries.length) {
              unlock("prevent4");
              finishExperiment(hid);
            }
            say(`${prevented} of 4 slips prevented.`);
          }
        },
        700 * (i + 1),
      ),
    );
  };

  const prevented = log.filter((item) => item.ok).length;

  return (
    <ExperimentFrame
      number="05"
      name="Booking form"
      onReset={() => {
        clear();
        setFixes(NO_FIXES);
        setLog([]);
        setRunning(false);
        setBest(0);
        setAskCancel(false);
        setResult(null);
      }}
      screen={
        <>
          <form
            className="hl-m hl-m-form-real"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              const errors = validate(new FormData(event.currentTarget), fixes);
              setResult(errors.length ? { ok: false, lines: errors } : { ok: true });
            }}
          >
            <div className="hl-m-pad hl-m-form">
              <MockHeading>Book a delivery</MockHeading>
              <label className="hl-m-lbl" htmlFor="hl-bk-date">
                Delivery date
              </label>
              {fixes.date ? (
                <input
                  key="picker"
                  className="hl-m-field"
                  id="hl-bk-date"
                  name="date"
                  type="date"
                  min={dates.min}
                  max={dates.max}
                  defaultValue={dates.min}
                />
              ) : (
                <input
                  key="text"
                  className="hl-m-field"
                  id="hl-bk-date"
                  name="date"
                  type="text"
                  placeholder="DD/MM/YYYY"
                />
              )}
              <label className="hl-m-lbl" htmlFor="hl-bk-phone">
                Phone
              </label>
              <input
                className="hl-m-field"
                id="hl-bk-phone"
                name="phone"
                type="text"
                inputMode="tel"
              />
              <small>{fixes.phone ? "Any format is fine." : "Numbers only, no spaces."}</small>
              <label className="hl-m-lbl" htmlFor="hl-bk-parcels">
                Parcels
              </label>
              <input
                key={fixes.qty ? "one" : "zero"}
                className="hl-m-field"
                id="hl-bk-parcels"
                name="parcels"
                type="number"
                defaultValue={fixes.qty ? 1 : 0}
                min={fixes.qty ? 1 : undefined}
                style={{ maxWidth: 140 }}
              />
              <div className={`hl-m-row ${fixes.cancel ? "apart" : ""}`} style={{ marginTop: 14 }}>
                <button type="submit" className="hl-m-b">
                  Confirm booking
                </button>
                {fixes.cancel ? (
                  <button type="button" className="hl-m-b l" onClick={() => setAskCancel(true)}>
                    Cancel booking
                  </button>
                ) : (
                  <button
                    type="button"
                    className="hl-m-b"
                    onClick={() => setResult({ ok: false, lines: ["Booking cancelled."] })}
                  >
                    Cancel booking
                  </button>
                )}
              </div>
              {askCancel && (
                <div className="hl-m-box tight" style={{ marginTop: 8 }}>
                  <b>Cancel this booking?</b>
                  <div className="hl-m-row">
                    <button type="button" className="hl-m-b o" onClick={() => setAskCancel(false)}>
                      Keep booking
                    </button>
                    <button
                      type="button"
                      className="hl-m-b"
                      onClick={() => {
                        setAskCancel(false);
                        setResult({ ok: false, lines: ["Booking cancelled."] });
                      }}
                    >
                      Yes, cancel
                    </button>
                  </div>
                </div>
              )}
              <div aria-live="polite">
                {result &&
                  (result.ok ? (
                    <span className="hl-m-ok" style={{ marginTop: 10 }}>
                      ✓ Booked. We’ll text you on the day.
                    </span>
                  ) : (
                    <span className="hl-m-err" style={{ marginTop: 10 }}>
                      {result.lines.map((line) => (
                        <span key={line} className="hl-block">
                          {line}
                        </span>
                      ))}
                    </span>
                  ))}
              </div>
            </div>
          </form>
          <p className="hl-caption" style={{ marginTop: 8 }}>
            You can fill this form in yourself too.
          </p>
        </>
      }
    >
      <fieldset className="hl-fixes">
        <legend className="hl-placard">Fixes</legend>
        {FIXES.map(([id, label]) => (
          <label key={id} className="hl-check">
            <input
              type="checkbox"
              checked={fixes[id]}
              disabled={running}
              onChange={(event) => {
                setFixes({ ...fixes, [id]: event.target.checked });
                setAskCancel(false);
                setResult(null);
              }}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <button type="button" className="btn hl-start" disabled={running} onClick={runSam}>
        Run test user: Sam
      </button>
      {log.length > 0 && (
        <ol className="hl-steps">
          {log.map((entry) => (
            <li key={entry.step}>
              <span className="hl-soft">{entry.step}</span>
              <br />
              {entry.ok ? <b>Prevented.</b> : <b className="hl-slip">Slip.</b>} {entry.result}
            </li>
          ))}
        </ol>
      )}
      {log.length === STEPS.length && !running && (
        <Note ok={prevented === 4} title={`${prevented} of 4 slips prevented.`}>
          {prevented === 4
            ? "Sam got through without a single error. None of the fixes needed an error message."
            : "Switch on more fixes and run Sam again."}
        </Note>
      )}
      {best > 0 && <p className="hl-caption">Best: {best} of 4</p>}
    </ExperimentFrame>
  );
}
