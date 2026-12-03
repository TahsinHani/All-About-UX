// No. 07 Von Restorff Effect: memorise twelve words where one stands out, none do, or all do.
import { useEffect, useRef, useState } from "react";
import {
  CompareVersions,
  ExperimentFrame,
  Feedback,
  InformalNote,
  Segmented,
} from "../components/ui";
import { shuffle } from "../museumData";

const WORDS = [
  "Anchor",
  "Basket",
  "Candle",
  "Saddle",
  "Ladder",
  "Kettle",
  "Pillow",
  "Rocket",
  "Violin",
  "Walnut",
  "Helmet",
  "Mirror",
  "Bucket",
  "Feather",
  "Lantern",
  "Pencil",
  "Carpet",
  "Window",
  "Button",
  "Garden",
  "Hammer",
  "Island",
  "Jacket",
  "Marble",
  "Napkin",
  "Orange",
  "Parrot",
  "Rabbit",
  "Spoon",
  "Tunnel",
  "Wallet",
  "Zipper",
  "Barrel",
  "Cactus",
  "Dragon",
  "Funnel",
  "Goblet",
  "Harbor",
  "Igloo",
  "Kitten",
];
const SHOW_MS = 5000;
const LOUD_COLOURS = ["#3B5BDB", "#0F7560", "#7B4FD0", "#C93D74", "#A86A00", "#17150F"];
const MODE_NAMES = { one: "One odd one", none: "None stand out", all: "All different" };

/** How word `index` is drawn in each mode: one odd word, all plain, or every word different. */
function wordStyle(mode, index, oddIndex) {
  if (mode === "one" && index === oddIndex) {
    return {
      background: "var(--lm-signal)",
      color: "var(--lm-on-signal)",
      fontWeight: 800,
      fontFamily: "var(--font-display)",
      fontSize: 20,
    };
  }
  if (mode === "all") {
    return {
      color: index % 2 ? "#fff" : "var(--lm-ink)",
      background: index % 2 ? LOUD_COLOURS[index % LOUD_COLOURS.length] : "transparent",
      fontWeight: index % 3 === 0 ? 800 : 500,
      fontStyle: index % 4 === 1 ? "italic" : "normal",
      fontSize: 14 + (index % 4) * 2,
    };
  }
  return {};
}

function WordsExperiment({ onComplete }) {
  const [mode, setMode] = useState("one");
  const [phase, setPhase] = useState("idle"); // idle → show → recall → result
  const [words, setWords] = useState([]);
  const [oddIndex, setOddIndex] = useState(-1);
  const [choices, setChoices] = useState([]); // the shown words plus decoys, shuffled
  const [picked, setPicked] = useState([]);
  const [rounds, setRounds] = useState([]); // { mode, odd, others }
  const timer = useRef(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = () => {
    const pool = shuffle(WORDS);
    const shown = pool.slice(0, 12);
    setWords(shown);
    setOddIndex(3 + Math.floor(Math.random() * 6));
    setChoices(shuffle([...shown, ...pool.slice(12, 20)]));
    setPicked([]);
    setPhase("show");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPhase("recall"), SHOW_MS);
  };

  const toggle = (word) =>
    setPicked((list) =>
      list.includes(word) ? list.filter((item) => item !== word) : [...list, word],
    );

  const finish = () => {
    const odd = words[oddIndex];
    const ordinary = words.filter((_, index) => index !== oddIndex);
    const others = Math.round(
      (ordinary.filter((word) => picked.includes(word)).length / ordinary.length) * 100,
    );
    setRounds((list) => [
      ...list,
      { mode, odd: mode === "one" ? picked.includes(odd) : null, others },
    ]);
    setPhase("result");
    if (mode === "one") onComplete();
  };

  const reset = () => {
    clearTimeout(timer.current);
    setPhase("idle");
    setRounds([]);
    setMode("one");
  };

  const last = rounds[rounds.length - 1];
  const wrongPicks = picked.filter((word) => !words.includes(word)).length;

  return (
    <ExperimentFrame
      title="remember the words"
      onReset={reset}
      controls={
        phase === "idle" || phase === "result" ? (
          <Segmented
            label="How many stand out"
            value={mode}
            onChange={(next) => {
              setMode(next);
              setPhase("idle");
            }}
            options={[
              { value: "one", label: "One odd one" },
              { value: "none", label: "None" },
              { value: "all", label: "All different" },
            ]}
          />
        ) : undefined
      }
      aside={
        <>
          <span className="lm-placard">Your rounds</span>
          {rounds.length === 0 && (
            <p className="text-[15px] text-ink-soft">
              Twelve words flash for five seconds. Then pick the ones you saw. Try “One odd one”
              first, then see what happens when nothing — or everything — stands out.
            </p>
          )}
          <ul className="lm-rounds">
            {rounds.map((round, index) => (
              <li key={index}>
                <span>{MODE_NAMES[round.mode]}</span>
                <span className="font-mono">
                  {round.odd === null ? "" : round.odd ? "odd: ✓ · " : "odd: ✗ · "}
                  others {round.others}%
                </span>
              </li>
            ))}
          </ul>
          <InformalNote />
        </>
      }
    >
      {phase === "idle" && (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[15em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            Twelve words. Five seconds. Remember as many as you can.
          </strong>
          <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={show}>
            Show the words
          </button>
        </div>
      )}
      {phase === "show" && (
        <div className="flex flex-col gap-3" aria-live="polite">
          <span className="lm-placard">Memorise</span>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {words.map((word, index) => (
              <div key={word} className="lm-word" style={wordStyle(mode, index, oddIndex)}>
                {word}
              </div>
            ))}
          </div>
          <div className="lm-countdown">
            <div style={{ width: "100%", animation: `lm-grow ${SHOW_MS}ms linear reverse both` }} />
          </div>
        </div>
      )}
      {phase === "recall" && (
        <div className="flex flex-col gap-3">
          <strong className="text-[17px]">
            Tap every word you saw. Don’t guess wildly — wrong picks count.
          </strong>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Words">
            {choices.map((word) => (
              <button
                key={word}
                type="button"
                className="lm-chip justify-center"
                aria-pressed={picked.includes(word)}
                onClick={() => toggle(word)}
              >
                {word}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="lm-btn lm-btn-primary self-start"
            onClick={finish}
            disabled={picked.length === 0}
          >
            Done — {picked.length} picked
          </button>
        </div>
      )}
      {phase === "result" && last && (
        <div className="flex flex-col gap-4">
          {mode === "one" ? (
            <Feedback
              tone={last.odd ? "correct" : "neutral"}
              kicker="What you just felt"
              title={
                last.odd
                  ? `You remembered “${words[oddIndex]}”`
                  : `You missed “${words[oddIndex]}” — it happens`
              }
            >
              You recalled {last.others}% of the ordinary words
              {wrongPicks ? ` (plus ${wrongPicks} you didn’t see)` : ""}. The odd one out gets extra
              attention, so it tends to stick. Now try “All different”.
            </Feedback>
          ) : (
            <Feedback
              tone="neutral"
              kicker={mode === "all" ? "When everything shouts" : "When nothing stands out"}
              title={`You recalled ${last.others}% of the words`}
            >
              {mode === "all"
                ? "With every word styled differently, no single one is distinctive any more. Distinctiveness only works against sameness."
                : "Without an odd one out, every word competes on equal terms."}
            </Feedback>
          )}
          <div className="flex flex-wrap gap-2">
            {words.map((word, index) => (
              <span key={word} className={`lm-recalled ${picked.includes(word) ? "got" : ""}`}>
                {picked.includes(word) ? "✓ " : ""}
                {word}
                {mode === "one" && index === oddIndex ? " (odd one)" : ""}
              </span>
            ))}
          </div>
          <button type="button" className="lm-btn lm-btn-primary self-start" onClick={show}>
            Another round
          </button>
        </div>
      )}
    </ExperimentFrame>
  );
}

const PLANS = [
  { name: "Basic", price: "$4" },
  { name: "Plus", price: "$9" },
  { name: "Team", price: "$19" },
];
const LOUD_PLAN_COLOURS = ["#3B5BDB", "#C93D74", "#0F7560"];
const LOUD_PLAN_BADGES = ["Best value!", "Hot!", "New!"];

/** A pricing table where every plan shouts, or where one recommended plan stands out. */
function PricingTable({ good }) {
  const [picked, setPicked] = useState(null);
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        {PLANS.map((plan, index) => {
          const featured = good && index === 1;
          const loud = !good;
          return (
            <button
              key={plan.name}
              type="button"
              onClick={() => setPicked(plan.name)}
              aria-pressed={picked === plan.name}
              className="lm-plan"
              style={{
                background: loud
                  ? LOUD_PLAN_COLOURS[index]
                  : featured
                    ? "var(--lm-signal)"
                    : "var(--lm-surface)",
                color: loud ? "#fff" : featured ? "var(--lm-on-signal)" : "var(--lm-ink)",
              }}
            >
              {featured && <span className="lm-placard text-inherit">Most popular</span>}
              {loud && <span className="lm-placard text-inherit">{LOUD_PLAN_BADGES[index]}</span>}
              <strong className="font-display text-lg">{plan.name}</strong>
              <span className="font-mono">{plan.price}/mo</span>
            </button>
          );
        })}
      </div>
      <p className="lm-caption" role="status">
        {picked ? `You picked ${picked}.` : "Which plan would you pick?"}
      </p>
    </div>
  );
}

export function VonRestorffEffect({ part, onComplete }) {
  if (part === "experiment") return <WordsExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="A pricing table"
      badLabel="Everything shouts"
      goodLabel="One stands out"
      bad={<PricingTable />}
      good={<PricingTable good />}
      badText="Three colours, three badges, three “look at me”s. With everything highlighted, nothing is — the eye has nowhere to land."
      goodText="Two calm plans and one distinct recommendation, labelled in words as well as colour. The eye lands there first, and the label explains why."
    />
  );
}
