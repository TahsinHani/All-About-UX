// No. 04 Miller's Law: remember a number shown for five seconds, ungrouped and then chunked.
import { useEffect, useRef, useState } from "react";
import {
  CompareVersions,
  ExperimentFrame,
  Feedback,
  InformalNote,
  Meter,
  Segmented,
} from "../components/ui";

const SHOW_SECONDS = 5;

/** A random number of `length` digits that doesn't start with 0. */
const randomNumber = (length) =>
  Array.from({ length }, (_, i) =>
    i === 0 ? 1 + Math.floor(Math.random() * 9) : Math.floor(Math.random() * 10),
  ).join("");

/** "1234567890" → "123 456 789 0" */
const inThrees = (digits) => digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim();

/** How many digits of the answer are right, in the right place. */
function digitsRight(number, answer) {
  const typed = answer.replace(/\D/g, "");
  let right = 0;
  for (let i = 0; i < number.length; i++) if (typed[i] === number[i]) right++;
  return right;
}

function MemoryExperiment({ onComplete }) {
  const [length, setLength] = useState(10);
  const [format, setFormat] = useState("plain"); // plain | chunked
  const [phase, setPhase] = useState("idle"); // idle → show → recall → idle
  const [number, setNumber] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [answer, setAnswer] = useState("");
  const [results, setResults] = useState({}); // format → { got, of }
  const countdown = useRef(undefined);
  const inputRef = useRef(null);

  useEffect(() => () => clearInterval(countdown.current), []);
  useEffect(() => {
    if (phase === "recall") inputRef.current?.focus();
  }, [phase]);

  const show = () => {
    setNumber(randomNumber(length));
    setAnswer("");
    setPhase("show");
    setSecondsLeft(SHOW_SECONDS);
    clearInterval(countdown.current);
    countdown.current = setInterval(
      () =>
        setSecondsLeft((left) => {
          if (left > 1) return left - 1;
          clearInterval(countdown.current);
          setPhase("recall");
          return 0;
        }),
      1000,
    );
  };

  const check = (event) => {
    event.preventDefault();
    const next = { ...results, [format]: { got: digitsRight(number, answer), of: number.length } };
    setResults(next);
    setPhase("idle");
    if (next.plain && next.chunked) onComplete();
    if (format === "plain" && !next.chunked) setFormat("chunked");
  };

  const reset = () => {
    clearInterval(countdown.current);
    setPhase("idle");
    setResults({});
    setFormat("plain");
    setAnswer("");
  };

  const { plain, chunked } = results;
  const other = format === "chunked" ? "plain" : "chunked";

  return (
    <ExperimentFrame
      title="remember the number"
      onReset={reset}
      controls={
        phase === "idle" ? (
          <Segmented
            label="Format"
            value={format}
            onChange={setFormat}
            options={[
              { value: "plain", label: "Ungrouped" },
              { value: "chunked", label: "Chunked" },
            ]}
          />
        ) : undefined
      }
      aside={
        <>
          <span className="lm-placard">Digits remembered in the right place</span>
          <Meter
            label="Ungrouped"
            value={plain?.got ?? 0}
            max={length}
            display={plain ? `${plain.got} / ${plain.of}` : "—"}
          />
          <Meter
            label="Chunked (groups of three)"
            value={chunked?.got ?? 0}
            max={length}
            display={chunked ? `${chunked.got} / ${chunked.of}` : "—"}
            tone="signal"
          />
          {plain && chunked ? (
            <Feedback
              tone="correct"
              kicker="What you just felt"
              title={
                chunked.got > plain.got
                  ? "Groups made it stick"
                  : chunked.got === plain.got
                    ? "A tie this time"
                    : "Ungrouped won this round"
              }
            >
              {chunked.got >= plain.got
                ? "A few chunks are easier to hold than ten loose digits — memory stores chunks, not raw items."
                : "One try is noisy. Most people do better with chunks; try another pair."}{" "}
              Research today puts the limit nearer four chunks than seven items.
            </Feedback>
          ) : (
            <p className="text-[15px] text-ink-soft">
              See a number for {SHOW_SECONDS} seconds, then type it back. Do it once ungrouped and
              once chunked.
            </p>
          )}
          <label className="flex flex-col gap-1 text-[14px] font-semibold">
            Number length: {length} digits
            <input
              type="range"
              min={7}
              max={14}
              value={length}
              disabled={phase !== "idle"}
              onChange={(event) => setLength(Number(event.target.value))}
              className="lm-range"
            />
          </label>
          <InformalNote />
        </>
      }
    >
      {phase === "idle" && (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[15em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            A {length}-digit number will appear for {SHOW_SECONDS} seconds.
          </strong>
          <p className="text-ink-soft">
            This round: <strong>{format === "plain" ? "ungrouped" : "chunked into groups"}</strong>.
          </p>
          <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={show}>
            Show me the number
          </button>
        </div>
      )}
      {phase === "show" && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4" aria-live="polite">
          <span className="lm-placard">Memorise · {secondsLeft}s</span>
          <strong className="break-all text-center font-mono text-[clamp(30px,6vw,56px)] font-medium tracking-[0.04em]">
            {format === "chunked" ? inThrees(number) : number}
          </strong>
          <div className="lm-countdown">
            <div style={{ width: `${(secondsLeft / SHOW_SECONDS) * 100}%` }} />
          </div>
        </div>
      )}
      {phase === "recall" && (
        <form onSubmit={check} className="flex flex-1 flex-col justify-center gap-3">
          <label htmlFor="lm-miller-recall" className="font-display text-2xl font-bold">
            What was the number?
          </label>
          <input
            id="lm-miller-recall"
            ref={inputRef}
            className="lm-field font-mono text-[22px] tracking-[0.08em]"
            inputMode="numeric"
            autoComplete="off"
            value={answer}
            onChange={(event) => setAnswer(event.target.value.replace(/[^\d ]/g, ""))}
            placeholder="Type the digits"
          />
          <div className="flex gap-2">
            <button type="submit" className="lm-btn lm-btn-primary">
              Check
            </button>
            <button type="button" className="lm-btn lm-btn-quiet" onClick={() => setPhase("idle")}>
              Give up
            </button>
          </div>
        </form>
      )}
      {phase === "idle" && results[other] && !results[format] && (
        <p role="status" className="font-semibold">
          Now the {format === "chunked" ? "chunked" : "ungrouped"} version.
        </p>
      )}
    </ExperimentFrame>
  );
}

/** A card-number field that groups digits in fours as you type, or doesn't. */
function CardNumberField({ formatted }) {
  const [value, setValue] = useState("");
  const digits = value.replace(/\D/g, "").slice(0, 16);
  const shown = formatted ? digits.replace(/(\d{4})(?=\d)/g, "$1 ") : digits;
  const id = formatted ? "lm-card-grouped" : "lm-card-plain";
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-semibold">
        Card number
      </label>
      <input
        id={id}
        className="lm-field font-mono"
        inputMode="numeric"
        value={shown}
        onChange={(event) => setValue(event.target.value)}
        placeholder={formatted ? "1234 5678 9012 3456" : "1234567890123456"}
      />
      <span className="lm-caption">
        Type a made-up number. Then try to check it against a card.
      </span>
    </div>
  );
}

export function MillersLaw({ part, onComplete }) {
  if (part === "experiment") return <MemoryExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="A payment form"
      badLabel="One long string"
      goodLabel="Chunked as you type"
      bad={<CardNumberField />}
      good={<CardNumberField formatted />}
      badText="Sixteen digits in a row. Checking it against a card means holding long runs of digits in your head — mistakes slip through."
      goodText="The field groups digits in fours as you type, exactly as they’re printed on the card. You compare four small chunks instead of one long blur."
    />
  );
}
