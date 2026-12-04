import { useEffect, useState } from "react";
import { FIX_DECISIONS } from "../../../data/fire/fixInterface";
import { useProgress } from "../../../app/progress/useProgress";
import { Feedback } from "../../../components/ui";

export function FixTheInterface() {
  const [choices, setChoices] = useState({});
  const [password, setPassword] = useState("sunflower");
  const { complete } = useProgress();
  const gradeOf = (decision) =>
    decision.opts.find((option) => option.id === choices[decision.id])?.grade;
  const fixedCount = FIX_DECISIONS.filter((decision) => gradeOf(decision) === "best").length;
  useEffect(() => {
    if (fixedCount === FIX_DECISIONS.length) {
      complete("fire.fix");
    }
  }, [fixedCount, complete]);
  const isChosen = (decisionId, optionId) => choices[decisionId] === optionId;
  const labelStyle = choices.labels ?? "ph";
  const rulesStyle = choices.rules ?? "after";
  const errorStyle = choices.errors ?? "banner";
  const actionsStyle = choices.actions ?? "same";
  const passwordRules = [
    {
      t: "At least 10 characters",
      ok: password.length >= 10,
    },
    {
      t: "Includes a number",
      ok: /\d/.test(password),
    },
    {
      t: "Not your email address",
      ok: password.toLowerCase() !== "sam@example.com",
    },
  ];
  return (
    <div className="fixer">
      <div className="fx-controls">
        {FIX_DECISIONS.map((decision) => (
          <fieldset key={decision.id} className="fx-set">
            <legend>
              <b>{decision.title}</b>
              <span className="small muted">{decision.issue}</span>
            </legend>
            <div className="fx-opts">
              {decision.opts.map((option) => (
                <label
                  key={option.id}
                  className={`fx-opt ${isChosen(decision.id, option.id) ? `sel ${option.grade}` : ""}`}
                >
                  <input
                    type="radio"
                    name={`fx-${decision.id}`}
                    checked={isChosen(decision.id, option.id)}
                    onChange={() =>
                      setChoices((prev) => ({
                        ...prev,
                        [decision.id]: option.id,
                      }))
                    }
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
            {choices[decision.id] &&
              (() => {
                const option = decision.opts.find((item) => item.id === choices[decision.id]);
                return (
                  <p className={`fx-note ${option.grade}`} role="status">
                    <b>
                      {option.grade === "best"
                        ? "Strong fix. "
                        : option.grade === "partial"
                          ? "Partly helps. "
                          : "Still a problem. "}
                    </b>
                    {option.note}
                  </p>
                );
              })()}
          </fieldset>
        ))}
      </div>
      <div className="fx-preview">
        <div className="fx-score" aria-live="polite">
          <b>{fixedCount}</b>
          {" of "}
          {FIX_DECISIONS.length}
          {" problems properly fixed"}
        </div>
        <div className="mock form-mock" aria-label="Live preview of the sign-up form" role="group">
          <span className="fm-title">Create your Fernway account</span>
          {errorStyle === "banner" && <span className="fm-banner">Form invalid.</span>}
          <PreviewField
            name="Full name"
            value="Sam Rivera"
            icon="☺"
            labelStyle={labelStyle}
            errorStyle={errorStyle}
          />
          <PreviewField
            name="Email"
            value="sam.example.com"
            icon="✉"
            labelStyle={labelStyle}
            errorStyle={errorStyle}
          />
          <span className="pf">
            {labelStyle === "label" && <span className="pf-l">Password</span>}
            <span className="pf-i">
              {labelStyle === "icon" && (
                <span className="pf-ic" aria-hidden="true">
                  ⚿
                </span>
              )}
              <input
                className="pf-pw"
                aria-label="Try a password in the preview"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </span>
            {rulesStyle === "live" && (
              <span className="pf-rules">
                {passwordRules.map((rule) => (
                  <span key={rule.t} className={rule.ok ? "ok" : ""}>
                    {rule.ok ? "✓" : "○"} {rule.t}
                  </span>
                ))}
              </span>
            )}
            {rulesStyle === "tip" && <span className="pf-tip">ⓘ Password requirements</span>}
            {rulesStyle === "after" && (
              <span className="pf-tip faint">(requirements appear after you submit)</span>
            )}
          </span>
          <span className="fm-actions">
            {actionsStyle === "same" && (
              <>
                <span className="m-btn grey">Reset</span>
                <span className="m-btn grey">Create account</span>
              </>
            )}
            {actionsStyle === "confirm" && (
              <>
                <span className="m-btn ghostb">Reset…</span>
                <span className="m-btn solid">Create account</span>
              </>
            )}
            {actionsStyle === "single" && <span className="m-btn solid wide">Create account</span>}
          </span>
        </div>
        <p className="small muted">
          Type in the preview’s password field to watch the live rules respond. Fernway is a
          fictional product.
        </p>
        {fixedCount === FIX_DECISIONS.length && (
          <Feedback ok title="Interface repaired.">
            <p>
              Notice how many of these fixes are also accessibility fixes. Fire and Life are joined
              on the map for a reason.
            </p>
          </Feedback>
        )}
      </div>
    </div>
  );
}

/** One field of the live sign-up form preview. */
function PreviewField({ name, value, icon, labelStyle, errorStyle }) {
  return (
    <span className="pf">
      {labelStyle === "label" && <span className="pf-l">{name}</span>}
      <span className={`pf-i ${name === "Email" && errorStyle === "red" ? "red" : ""}`}>
        {labelStyle === "icon" && (
          <span className="pf-ic" aria-hidden="true">
            {icon}
          </span>
        )}
        {value || <span className="pf-ph">{labelStyle === "ph" ? name : ""}</span>}
      </span>
      {name === "Email" && errorStyle === "inline" && (
        <span className="pf-err">Add the @ and domain — for example sam@example.com</span>
      )}
    </span>
  );
}
