// No. 11 Aesthetic-Usability Effect: fill in the same form in a dated style and a polished style,
// rate how easy each felt, and compare the ratings with the times.
import { useRef, useState } from "react";
import { now } from "../components/clock";
import { CompareVersions, ExperimentFrame, Feedback, InformalNote, Meter } from "../components/ui";
import { shuffle } from "../uxLawsData";

// The two skins. Fields, order, sizes and messages are identical; only the paint differs.
const SKINS = {
  polished: {
    form: {
      background: "#FFFFFF",
      color: "#1d1b16",
      fontFamily: "var(--font-body)",
      border: "1px solid #e4dfd4",
      boxShadow: "0 1px 0 #e4dfd4",
      padding: 20,
    },
    field: {
      height: 44,
      border: "1px solid #cfc8b9",
      background: "#fbf9f4",
      padding: "0 12px",
      fontSize: 16,
      width: "100%",
      color: "#1d1b16",
    },
    button: {
      height: 44,
      background: "#1d1b16",
      color: "#fbf9f4",
      border: 0,
      padding: "0 18px",
      fontWeight: 600,
      fontSize: 15,
    },
  },
  plain: {
    form: {
      background: "#D4D0C8",
      color: "#000000",
      fontFamily: '"Courier New", Courier, monospace',
      border: "3px outset #ffffff",
      padding: 20,
    },
    field: {
      height: 44,
      border: "2px inset #808080",
      background: "#ffffff",
      padding: "0 12px",
      fontSize: 16,
      width: "100%",
      color: "#000",
      fontFamily: "inherit",
    },
    button: {
      height: 44,
      background: "#0000AA",
      color: "#FFFF00",
      border: "3px outset #5555ff",
      padding: "0 18px",
      fontWeight: 700,
      fontSize: 15,
      fontFamily: "inherit",
    },
  },
};

function NewsletterForm({ skin, onDone }) {
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [frequency, setFrequency] = useState("");
  const [error, setError] = useState("");
  const polished = skin === "polished";
  const style = SKINS[skin];
  const id = (part) => `lm-au-${skin}-${part}`;

  const submit = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    if (!topic) return setError("Please choose a topic.");
    if (!frequency) return setError("Please choose how often.");
    setError("");
    onDone();
  };

  return (
    <form onSubmit={submit} noValidate style={style.form} className="flex flex-col gap-3">
      <strong
        style={{
          fontSize: polished ? 20 : 18,
          fontFamily: polished ? "var(--font-display)" : "inherit",
          color: polished ? undefined : "#000080",
        }}
      >
        {polished ? "Get the Sunday letter" : "NEWSLETTER SIGNUP"}
      </strong>
      <label htmlFor={id("email")} className="text-[14px] font-semibold">
        Email
      </label>
      <input
        id={id("email")}
        style={style.field}
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
      />
      <label htmlFor={id("topic")} className="text-[14px] font-semibold">
        Topic
      </label>
      <select
        id={id("topic")}
        style={style.field}
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
      >
        <option value="">Choose…</option>
        <option>Design</option>
        <option>Research</option>
        <option>Writing</option>
      </select>
      <fieldset className="flex flex-wrap gap-4">
        <legend className="mb-1 text-[14px] font-semibold">How often?</legend>
        {["Weekly", "Monthly"].map((option) => (
          <label key={option} className="flex min-h-[44px] items-center gap-2 text-[15px]">
            <input
              type="radio"
              name={id("frequency")}
              checked={frequency === option}
              onChange={() => setFrequency(option)}
              className="h-5 w-5"
            />
            {option}
          </label>
        ))}
      </fieldset>
      <p
        role="alert"
        className="min-h-[20px] text-[14px] font-semibold"
        style={{ color: polished ? "#b8360a" : "#AA0000" }}
      >
        {error}
      </p>
      <button type="submit" style={style.button} className="self-start">
        {polished ? "Subscribe" : "SUBMIT"}
      </button>
    </form>
  );
}

const seconds = (ms) => `${(ms / 1000).toFixed(1)} s`;

function TwoFormsExperiment({ onComplete }) {
  const [order, setOrder] = useState(["plain", "polished"]);
  // -1 intro · 0 first form · 0.5 rate it · 1 second form · 1.5 rate it · 2 reveal
  const [step, setStep] = useState(-1);
  const [times, setTimes] = useState({}); // skin → ms
  const [ratings, setRatings] = useState({}); // skin → 1–7
  const startedAt = useRef(0);
  const skin = order[Math.floor(Math.max(step, 0))];

  const start = () => {
    setOrder(shuffle(["plain", "polished"]));
    setTimes({});
    setRatings({});
    setStep(0);
    startedAt.current = now();
  };
  const reset = () => {
    setStep(-1);
    setTimes({});
    setRatings({});
  };
  const submitted = () => {
    setTimes((all) => ({ ...all, [skin]: Math.round(now() - startedAt.current) }));
    setStep(step + 0.5);
  };
  const rate = (value) => {
    setRatings({ ...ratings, [skin]: value });
    if (step === 0.5) {
      setStep(1);
      startedAt.current = now();
    } else {
      setStep(2);
      onComplete();
    }
  };

  const plainTime = times.plain ?? 0;
  const polishedTime = times.polished ?? 0;
  const maxTime = Math.max(plainTime, polishedTime, 1);
  const plainRating = ratings.plain ?? 0;
  const polishedRating = ratings.polished ?? 0;

  return (
    <ExperimentFrame
      title="sign up twice"
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">How it works</span>
          <p className="text-[15px] text-ink-soft">
            Fill in the same newsletter form in two styles, in random order. After each, rate how
            easy it was. Then compare what you felt with what you did.
          </p>
          {step === 2 && (
            <>
              <Meter
                label="Ease rating — dated style"
                value={plainRating}
                max={7}
                display={`${ratings.plain}/7`}
              />
              <Meter
                label="Ease rating — polished style"
                value={polishedRating}
                max={7}
                display={`${ratings.polished}/7`}
                tone="signal"
              />
              <Meter
                label="Time — dated style"
                value={plainTime}
                max={maxTime}
                display={seconds(plainTime)}
              />
              <Meter
                label="Time — polished style"
                value={polishedTime}
                max={maxTime}
                display={seconds(polishedTime)}
                tone="signal"
              />
            </>
          )}
          <InformalNote />
        </>
      }
    >
      {step === -1 && (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[15em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            Two newsletter forms. Fill in both, then tell us which was easier.
          </strong>
          <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={start}>
            Start
          </button>
        </div>
      )}
      {(step === 0 || step === 1) && (
        <div key={step} className="lm-anim-drop flex flex-col gap-2">
          <span className="lm-placard">Form {step + 1} of 2 · any email works, e.g. a@b.co</span>
          <NewsletterForm skin={skin} onDone={submitted} />
        </div>
      )}
      {(step === 0.5 || step === 1.5) && (
        <fieldset className="lm-rating">
          <legend>How easy was form {Math.ceil(step)} to use?</legend>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((value) => (
              <button
                key={value}
                type="button"
                className="lm-chip min-w-[48px] justify-center"
                onClick={() => rate(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <span className="lm-caption">1 = very hard · 7 = very easy</span>
        </fieldset>
      )}
      {step === 2 && (
        <Feedback
          tone="correct"
          kicker="The reveal"
          title={
            polishedRating > plainRating
              ? "You rated the polished one easier"
              : polishedRating === plainRating
                ? "You rated them the same"
                : "You rated the dated one easier"
          }
        >
          Both forms had exactly the same fields, order, sizes and error messages. Only the paint
          was different.{" "}
          {polishedRating > plainRating
            ? "Looks shaped how easy it felt — that’s the aesthetic-usability effect."
            : "Not everyone is swayed; it’s a tendency across people, not a rule for each one."}{" "}
          Your times: {seconds(plainTime)} vs {seconds(polishedTime)}.
          <button type="button" className="lm-link ml-2 font-semibold" onClick={start}>
            Try again
          </button>
        </Feedback>
      )}
    </ExperimentFrame>
  );
}

/** A ZIP code form: pretty with an unreadable error, or plain with a clear one. */
function ZipForm({ honest }) {
  const [state, setState] = useState("idle"); // idle | ok | error
  const [value, setValue] = useState("");
  const id = honest ? "lm-zip-honest" : "lm-zip-pretty";
  const pretty = (style) => (honest ? {} : style);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setState(/^\d{5}$/.test(value) ? "ok" : "error");
      }}
      noValidate
      className="flex flex-col gap-2 p-4"
      style={pretty({ background: "linear-gradient(135deg,#f5d0c5,#c9b8f0)" })}
    >
      <label
        htmlFor={id}
        className="text-[14px] font-semibold"
        style={pretty({ color: "#ffffff", textShadow: "0 1px 2px rgba(0,0,0,.3)" })}
      >
        ZIP code
      </label>
      <input
        id={id}
        className="lm-field"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="e.g. 94110"
        aria-invalid={state === "error"}
        style={pretty({ background: "rgba(255,255,255,.6)", border: "none", color: "#1d1b16" })}
      />
      {state === "error" &&
        (honest ? (
          <p role="alert" className="text-[14px] font-semibold text-signal-text">
            ZIP codes have 5 digits — you typed {value.replace(/\D/g, "").length}.
          </p>
        ) : (
          <p role="alert" className="text-[11px]" style={{ color: "#f3e9ff" }}>
            invalid
          </p>
        ))}
      {state === "ok" && (
        <p role="status" className="text-[14px] font-semibold">
          Saved.
        </p>
      )}
      <button
        type="submit"
        className="lm-btn lm-btn-ink self-start"
        style={pretty({ border: 0, background: "#ffffff", color: "#7a5bd6", borderRadius: 999 })}
      >
        Continue
      </button>
      <span className="lm-caption" style={pretty({ color: "#fff" })}>
        Try typing 4 digits and continuing.
      </span>
    </form>
  );
}

export function AestheticUsabilityEffect({ part, onComplete }) {
  if (part === "experiment") return <TwoFormsExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="Beauty can hide a usability problem"
      badLabel="Pretty, but…"
      goodLabel="Plain, but clear"
      bad={<ZipForm />}
      good={<ZipForm honest />}
      badText="Soft gradient, glassy field, friendly pill button — and an 11-pixel, low-contrast “invalid” when something goes wrong. In a feedback session, people may still say they love it."
      goodText="Less dreamy, but the error says what’s wrong and how to fix it, in readable text. Attractiveness buys patience; it doesn’t replace clarity. Test with tasks, not opinions."
    />
  );
}
