// Building blocks shared by the usability audit (Fire) and the accessibility check (Life).
import { useState } from "react";
import { Field } from "../ui";

/** "What are you auditing?" box with a hint and the audit's buttons. */
export function AuditProduct({ label, hint, hintId, value, onChange, children }) {
  return (
    <div className="audit-top">
      <Field label={label}>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hintId}
        />
      </Field>
      <p id={hintId} className="small muted">
        {hint}
      </p>
      <div className="audit-btns">{children}</div>
    </div>
  );
}

/**
 * One item to check: numbered legend, description, a status switch, and `children`
 * (the follow-up fields) underneath.
 *
 * @param {string} rowClass  Extra class for the row: "pass", "issue" or "".
 * @param {Array}  statuses  [{ id, label }] choices for the status switch.
 */
export function AuditRow({
  rowClass,
  code,
  title,
  badge,
  description,
  name,
  statuses,
  status,
  onStatus,
  children,
}) {
  return (
    <li className={`audit-row ${rowClass}`}>
      <fieldset>
        <legend>
          <span className="cx-n">{code}</span> {title}
          {badge && <> {badge}</>}
        </legend>
        {description}
        <div className="seg">
          {statuses.map((option) => (
            <label key={option.id} className={status === option.id ? "on" : ""}>
              <input
                type="radio"
                name={name}
                checked={status === option.id}
                onChange={() => onStatus(option.id)}
              />
              {option.label}
            </label>
          ))}
        </div>
        {children}
      </fieldset>
    </li>
  );
}

/**
 * The report panel: progress, counts, the plain-text report and a copy button.
 *
 * @param {Array} counts  [{ level, value, label }] — `level` picks the colour class (sv0–sv4).
 */
export function AuditReport({ progress, counts, text, children }) {
  const [copyStatus, setCopyStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Report copied to your clipboard.");
    } catch {
      setCopyStatus(
        "Copy was blocked by the browser — select the report text and copy it manually.",
      );
    }
  };
  return (
    <div className="panel audit-report">
      <div className="ar-head">
        <h4>Your report</h4>
        <span className="small muted">{progress}</span>
      </div>
      <div className="ar-counts">
        {counts.map((count) => (
          <div key={count.label} className={`sv sv${count.level}`}>
            <b>{count.value}</b>
            <span>{count.label}</span>
          </div>
        ))}
      </div>
      <pre className="ar-text" tabIndex={0} aria-label="Report text">
        {text}
      </pre>
      <button className="btn" onClick={copy}>
        Copy report
      </button>
      <p className="small" role="status">
        {copyStatus}
      </p>
      {children}
    </div>
  );
}
