// 09 · Help Users Recognize, Diagnose, and Recover from Errors: vague vs helpful sign-up errors.
import { useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { plural } from "../labUtils";
import { MockHeading } from "../specimens/parts";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

const MODES = [
  ["vague", "A · Vague errors"],
  ["clear", "B · Helpful errors"],
];
const START = { username: "sam okafor", password: "sunflower" };

/** The site's rules. Version A checks them too, but never says what they are. */
function check({ username, password }) {
  const errors = {};
  if (/\s/.test(username)) errors.username = "Usernames can’t contain spaces.";
  else if (username.length < 3 || username.length > 15)
    errors.username = `Use 3 to 15 characters. You have ${username.length}.`;
  else if (/[^A-Za-z0-9_]/.test(username))
    errors.username = "Use only letters, numbers and underscores (_).";
  if (password.length < 10 || !/\d/.test(password))
    errors.password = `Use at least 10 characters, including a number. You have ${password.length}${/\d/.test(password) ? "" : ", and no number yet"}.`;
  return errors;
}
const suggestionFor = (username) =>
  username
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^A-Za-z0-9_]/g, "")
    .slice(0, 15);

export function SignupExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("vague");
  const [fields, setFields] = useState(START);
  const [tries, setTries] = useState(0);
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState(false);
  const [banner, setBanner] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  const [results, setResults] = useState({}); // mode → { tries, gave }
  const formRef = useRef(null);

  const start = (nextMode) => {
    setMode(nextMode);
    setFields(START);
    setTries(0);
    setErrors({});
    setCreated(false);
    setBanner(false);
    setGaveUp(false);
  };

  const submit = (event) => {
    event.preventDefault();
    if (created) return;
    const attempt = tries + 1;
    setTries(attempt);
    const found = check(fields);
    setErrors(found);
    if (!Object.keys(found).length) {
      setCreated(true);
      setBanner(false);
      const next = { ...results, [mode]: { tries: attempt, gave: gaveUp } };
      setResults(next);
      say("Account created.");
      if (Object.keys(next).length === MODES.length) finishExperiment(hid);
      return;
    }
    if (mode === "vague") {
      // The vague version also wipes what you typed.
      setFields({ username: "", password: "" });
      setBanner(true);
      say("Error 0x8004: request rejected.");
      focusIn(formRef, "#hl-su-u");
    } else {
      say(Object.values(found).join(" "));
      focusIn(formRef, found.username ? "#hl-su-u" : "#hl-su-p");
    }
  };

  const helpful = mode === "clear";
  const suggestion = suggestionFor(fields.username);
  const count = Object.keys(results).length;
  const field = (key, id, label, extra) => {
    const invalid = helpful && errors[key];
    return (
      <>
        <label className="hl-m-lbl" htmlFor={id}>
          {label}
          {extra}
        </label>
        <input
          className={`hl-m-field ${invalid ? "invalid" : ""}`}
          id={id}
          type="text"
          autoComplete="off"
          value={fields[key]}
          disabled={created}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={invalid ? `${id}-e` : undefined}
          onChange={(event) => setFields({ ...fields, [key]: event.target.value })}
        />
        {invalid && (
          <span className="hl-m-err" id={`${id}-e`}>
            ⚠ {errors[key]}
          </span>
        )}
      </>
    );
  };

  return (
    <ExperimentFrame
      number="09"
      name="Account sign-up"
      onReset={() => {
        setResults({});
        start("vague");
      }}
      switcher={<ModeSwitch modes={MODES} mode={mode} done={results} onChange={start} />}
      screen={
        <form className="hl-m" noValidate onSubmit={submit} ref={formRef}>
          <div className="hl-m-pad hl-m-form">
            <MockHeading>Create your Tasklane account</MockHeading>
            {banner && (
              <span role="alert" className="hl-m-alert">
                Error 0x8004: request rejected. Please try again.
              </span>
            )}
            {field("username", "hl-su-u", "Username")}
            {helpful &&
              errors.username &&
              suggestion.length >= 3 &&
              suggestion !== fields.username && (
                <button
                  type="button"
                  className="hl-m-b o sm start"
                  style={{ marginTop: 4 }}
                  onClick={() => {
                    setFields({ ...fields, username: suggestion });
                    setErrors({ ...errors, username: undefined });
                    focusIn(formRef, "#hl-su-p");
                  }}
                >
                  Use {suggestion}
                </button>
              )}
            {field(
              "password",
              "hl-su-p",
              "Password ",
              <span className="hl-m-quiet">(shown for this demo)</span>,
            )}
            <button
              type="submit"
              className="hl-m-b start"
              style={{ marginTop: 14 }}
              disabled={created}
            >
              Create account
            </button>
            {created && (
              <span className="hl-m-ok" style={{ marginTop: 10 }}>
                ✓ Account created. Welcome, {fields.username}.
              </span>
            )}
          </div>
        </form>
      }
    >
      <div className="hl-card hl-job">
        <span className="hl-placard">Your job</span>
        <b>Get the account created.</b>
        <span className="hl-caption">Attempts: {tries}</span>
      </div>
      {mode === "vague" && tries >= 3 && !created && !gaveUp && (
        <button type="button" className="btn ghost sm hl-start" onClick={() => setGaveUp(true)}>
          I’m stuck: show me the rules
        </button>
      )}
      {gaveUp && mode === "vague" && (
        <Note title="The hidden rules">
          Username: 3 to 15 letters, numbers or underscores, no spaces. Password: at least 10
          characters, including a number. The site knew all this and told you none of it.
        </Note>
      )}
      {count > 0 && (
        <ResultsTable
          heads={["Errors", "Attempts"]}
          rows={MODES.filter(([id]) => results[id]).map(([id, name]) => [
            name,
            `${results[id].tries}${results[id].gave ? " (needed the rules)" : ""}`,
          ])}
        />
      )}
      {count === 2 ? (
        <Note ok title="What just happened">
          Vague errors:{" "}
          {results.vague.gave
            ? "you had to ask for the rules"
            : plural(results.vague.tries, "attempt")}
          . Helpful errors: {plural(results.clear.tries, "attempt")}. The rules were identical. One
          message hid them and wiped your work; the other said what was wrong, where, and how to fix
          it.
        </Note>
      ) : (
        count === 1 && created && <p className="hl-caption">Now try the other version.</p>
      )}
    </ExperimentFrame>
  );
}
