// No. 01 Hick's Law: tap the named colour with 2 choices, then with 8, and compare reaction times.
import { useEffect, useRef, useState } from "react";
import { TapButton } from "../components/TapButton";
import { now, randomBetween } from "../components/clock";
import {
  CompareVersions,
  ExperimentFrame,
  Feedback,
  InformalNote,
  Meter,
  Segmented,
} from "../components/ui";

const COLOURS = [
  { name: "Blue", hex: "#3B5BDB", ink: "#FFFFFF" },
  { name: "Orange", hex: "#FF4D1C", ink: "#17150F" },
  { name: "Teal", hex: "#0F7560", ink: "#FFFFFF" },
  { name: "Violet", hex: "#7B4FD0", ink: "#FFFFFF" },
  { name: "Pink", hex: "#F2A7C3", ink: "#17150F" },
  { name: "Yellow", hex: "#F5C84B", ink: "#17150F" },
  { name: "Black", hex: "#17150F", ink: "#F2EEE6" },
  { name: "White", hex: "#FBF9F4", ink: "#17150F" },
];
const TAPS = 5; // taps per round
const average = (list) =>
  list.length ? Math.round(list.reduce((sum, value) => sum + value, 0) / list.length) : 0;

function ReactionExperiment({ onComplete }) {
  const [choices, setChoices] = useState(2);
  const [phase, setPhase] = useState("idle"); // idle → wait → go → wait …
  const [target, setTarget] = useState(0);
  const [times, setTimes] = useState({ 2: [], 8: [] }); // ms per tap, by number of choices
  const [message, setMessage] = useState("");
  const shownAt = useRef(0);
  const timer = useRef(undefined);
  const colours = COLOURS.slice(0, choices);

  useEffect(() => () => clearTimeout(timer.current), []);

  /** After a short random wait, name a new colour (never the same one twice in a row). */
  const nextPrompt = (count) => {
    setPhase("wait");
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => {
        setTarget((previous) => {
          let index = Math.floor(randomBetween(0, count));
          if (index === previous && count > 1) index = (index + 1) % count;
          return index;
        });
        shownAt.current = now();
        setPhase("go");
      },
      randomBetween(450, 1050),
    );
  };

  const start = () => {
    setTimes((all) => ({ ...all, [choices]: [] }));
    setMessage("");
    nextPrompt(choices);
  };

  const tap = (index) => {
    if (phase === "wait") {
      setMessage("Too early — wait for the colour name.");
      return;
    }
    if (phase !== "go") return;
    if (index !== target) {
      setMessage(`Not that one — look for ${colours[target].name}.`);
      return;
    }
    const ms = Math.round(now() - shownAt.current);
    const round = [...times[choices], ms];
    const next = { ...times, [choices]: round };
    setTimes(next);
    if (round.length >= TAPS) {
      setPhase("idle");
      setMessage(choices === 2 ? "Done with 2 choices. Now try 8." : "Done with 8 choices.");
      if (next[2].length >= TAPS && next[8].length >= TAPS) onComplete();
    } else {
      setMessage(`${ms} ms. ${TAPS - round.length} to go.`);
      nextPrompt(choices);
    }
  };

  const switchChoices = (count) => {
    clearTimeout(timer.current);
    setChoices(count);
    setPhase("idle");
    setMessage("");
  };

  const reset = () => {
    clearTimeout(timer.current);
    setTimes({ 2: [], 8: [] });
    setPhase("idle");
    setMessage("");
    setChoices(2);
  };

  const two = average(times[2]);
  const eight = average(times[8]);
  const max = Math.max(two, eight, 1);
  const finished = times[2].length >= TAPS && times[8].length >= TAPS;
  let summary = "Do five taps with 2 choices, then five with 8.";
  if (finished) {
    summary =
      eight > two
        ? `Eight choices took you about ${eight - two} ms longer per tap — ${Math.round((eight / two - 1) * 100)}% slower. Four times the options, nowhere near four times the wait.`
        : "No slowdown this time. A handful of taps is noisy, and practice speeds people up. Try another round.";
  }

  return (
    <ExperimentFrame
      title="tap the colour you’re told"
      onReset={reset}
      controls={
        <Segmented
          label="Number of choices"
          value={choices}
          onChange={switchChoices}
          options={[
            { value: 2, label: "2 choices" },
            { value: 8, label: "8 choices" },
          ]}
        />
      }
      aside={
        <>
          <span className="lm-placard">Your average reaction · informal</span>
          <Meter
            label="2 choices"
            value={two}
            max={max}
            display={two ? `${two} ms · ${times[2].length}/${TAPS}` : `${times[2].length}/${TAPS}`}
          />
          <Meter
            label="8 choices"
            value={eight}
            max={max}
            display={
              eight ? `${eight} ms · ${times[8].length}/${TAPS}` : `${times[8].length}/${TAPS}`
            }
            tone="signal"
          />
          {finished ? (
            <Feedback
              tone="correct"
              kicker="What you just felt"
              title="More options, a longer pause"
            >
              {summary}
            </Feedback>
          ) : (
            <p className="text-[15px] text-ink-soft">{summary}</p>
          )}
          <InformalNote />
        </>
      }
    >
      {phase === "idle" ? (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[16em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            A colour name appears. Tap that colour as fast as you can.
          </strong>
          <p className="text-ink-soft">
            Five taps with {choices} choices. {choices === 2 ? "Then switch to 8." : ""}
          </p>
          <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={start}>
            Start with {choices} choices
          </button>
          {message && (
            <p role="status" className="font-semibold">
              {message}
            </p>
          )}
        </div>
      ) : (
        <>
          <div className="flex min-h-[64px] items-baseline gap-4" aria-live="assertive">
            <span className="lm-placard">Tap</span>
            <strong className="font-display text-[clamp(40px,6vw,60px)] leading-none tracking-tight">
              {phase === "go" ? colours[target].name : "…"}
            </strong>
          </div>
          <div
            className={`grid gap-2.5 ${choices === 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}
          >
            {colours.map((colour, index) => (
              <TapButton
                key={colour.name}
                onTap={() => tap(index)}
                className={`lm-swatch ${choices === 2 ? "h-32" : "h-20 sm:h-24"}`}
                style={{ background: colour.hex, color: colour.ink }}
              >
                {colour.name}
              </TapButton>
            ))}
          </div>
          <p role="status" className="min-h-[24px] text-[15px]">
            {message}
          </p>
        </>
      )}
    </ExperimentFrame>
  );
}

const CUISINES = [
  "Pizza",
  "Sushi",
  "Burgers",
  "Thai",
  "Indian",
  "Mexican",
  "Vegan",
  "Korean",
  "Greek",
  "Ramen",
  "BBQ",
  "Salads",
  "Poke",
  "Tacos",
  "Dim sum",
  "Pho",
  "Kebab",
  "Bakery",
  "Desserts",
  "Coffee",
  "Breakfast",
  "Halal",
  "Seafood",
  "Pasta",
];

/** A food app's cuisine picker: everything at once, or six popular choices and "+18 more". */
function CuisineMenu({ list, popularFirst }) {
  const [expanded, setExpanded] = useState(false);
  const shown = popularFirst && !expanded ? list.slice(0, 6) : list;
  return (
    <div className="flex flex-col gap-3">
      <span className="lm-placard">Food delivery · What are you craving?</span>
      {popularFirst && <span className="text-[13px] text-ink-muted">Popular near you</span>}
      <div className="flex flex-wrap gap-1.5">
        {shown.map((name) => (
          <span key={name} className="border border-ink px-3 py-2 text-[14px]">
            {name}
          </span>
        ))}
        {popularFirst && (
          <button
            type="button"
            className="lm-chip border-dashed font-semibold"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            {expanded ? "Show fewer" : `+ ${list.length - 6} more`}
          </button>
        )}
      </div>
    </div>
  );
}

export function HicksLaw({ part, onComplete }) {
  if (part === "experiment") return <ReactionExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="Same menu, two ways"
      badLabel="Every option up front"
      goodLabel="Popular first"
      bad={<CuisineMenu list={CUISINES} />}
      good={<CuisineMenu list={CUISINES} popularFirst />}
      badText="Twenty-four equal-weight chips. Nothing stands out, so every hungry visitor compares them all before choosing."
      goodText="Six popular choices cover most orders, and “+18 more” keeps everything else one tap away. Try it — the full list is still there."
    />
  );
}
