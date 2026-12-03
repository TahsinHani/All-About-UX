// Game: Choose the Better Design. Eight pairs of tiny mock-ups; pick the one that works better
// (tap, or press A / B), then read why.
import { useEffect, useState } from "react";
import { Link } from "../../../../components/Link";
import { Icon } from "../components/icons";
import { Feedback } from "../components/ui";
import { shuffle } from "../museumData";
import { museum } from "../museumPaths";
import { museumStore } from "../state/museumStore";

// The mock-ups imitate other products, so they keep their own hard-coded colours.
const CARD = "flex flex-col gap-2.5 bg-white p-4 text-[#1e1e1e] font-sans";
const TOOLBAR = [
  ["Home", "house"],
  ["Search", "search"],
  ["Alerts", "bell"],
  ["You", "user"],
  ["Settings", "settings"],
];

const PAIRS = [
  {
    q: "Which confirmation is clearer?",
    law: "Match Between System and the Real World",
    slug: "match-real-world",
    bad: (
      <div className={CARD}>
        <strong>Are you sure?</strong>
        <p className="text-[13px] text-[#555]">This action cannot be reversed.</p>
        <div className="flex justify-end gap-2">
          <span className="border border-[#ccc] px-4 py-2 text-[13px]">Cancel</span>
          <span className="bg-[#1e1e1e] px-4 py-2 text-[13px] text-white">OK</span>
        </div>
      </div>
    ),
    good: (
      <div className={CARD}>
        <strong>Delete 3 files?</strong>
        <p className="text-[13px] text-[#555]">
          “Q3 report”, “Notes” and 1 more will be deleted for everyone.
        </p>
        <div className="flex justify-end gap-2">
          <span className="border border-[#ccc] px-4 py-2 text-[13px]">Keep files</span>
          <span className="bg-[#b83232] px-4 py-2 text-[13px] text-white">Delete 3 files</span>
        </div>
      </div>
    ),
    why: "Button labels that say what will happen (“Delete 3 files”) beat generic OK/Cancel. People can act without re-reading the question.",
  },
  {
    q: "Which form is easier to fill in correctly?",
    law: "Recognition over Recall",
    slug: "recognition-over-recall",
    bad: (
      <div className={CARD}>
        {["Full name", "Email", "Phone"].map((field) => (
          <span
            key={field}
            className="flex h-10 items-center border border-[#ccc] px-3 text-[13px] text-[#999]"
          >
            {field}
          </span>
        ))}
      </div>
    ),
    good: (
      <div className={CARD}>
        {["Full name", "Email", "Phone"].map((field) => (
          <span key={field} className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold">{field}</span>
            <span className="flex h-10 items-center border border-[#ccc] px-3 text-[13px] text-[#999]" />
          </span>
        ))}
      </div>
    ),
    why: "Visible labels stay put while you type; placeholders vanish, so you have to remember what each box was for.",
  },
  {
    q: "Which toolbar works better on a phone?",
    law: "Fitts's Law",
    slug: "fitts-law",
    bad: (
      <div className={`${CARD} flex-row items-center justify-center gap-1`}>
        {TOOLBAR.map(([label, icon]) => (
          <span key={label} className="flex h-5 w-5 items-center justify-center">
            <Icon name={icon} size={12} />
          </span>
        ))}
      </div>
    ),
    good: (
      <div className={`${CARD} grid grid-cols-5 gap-0 p-0`}>
        {TOOLBAR.map(([label, icon]) => (
          <span
            key={label}
            className="flex h-14 flex-col items-center justify-center gap-0.5 text-[10px]"
          >
            <Icon name={icon} size={20} />
            {label}
          </span>
        ))}
      </div>
    ),
    why: "Bigger, labelled targets spread across the width are faster and safer to hit with a thumb than tiny icons crammed together.",
  },
  {
    q: "Which upload screen tells you more?",
    law: "Visibility of System Status",
    slug: "visibility-of-system-status",
    bad: (
      <div className={`${CARD} items-center py-8`}>
        <Icon name="loader" size={26} className="lm-spin" />
        <span className="text-[13px]">Uploading…</span>
      </div>
    ),
    good: (
      <div className={`${CARD} py-6`}>
        <span className="text-[13px] font-semibold">Uploading 3 of 8 photos</span>
        <span className="h-2 bg-[#eee]">
          <span className="block h-2 w-[38%] bg-[#1e7a55]" />
        </span>
        <span className="text-[12px] text-[#555]">
          About 40 seconds left · you can keep browsing
        </span>
      </div>
    ),
    why: "A spinner says “something is happening”. Progress, a count and a time estimate say how much, how long, and that you’re free to move on.",
  },
  {
    q: "Which error message helps more?",
    law: "Help Users Recover from Errors",
    slug: "help-users-recover-from-errors",
    bad: (
      <div className={CARD}>
        <span className="text-[12px] font-semibold">Password</span>
        <span className="flex h-10 items-center border-2 border-[#c00] px-3">•••••</span>
        <span className="text-[12px] text-[#c00]">Invalid input.</span>
      </div>
    ),
    good: (
      <div className={CARD}>
        <span className="text-[12px] font-semibold">Password</span>
        <span className="flex h-10 items-center border-2 border-[#c00] px-3">•••••</span>
        <span className="text-[12px] text-[#c00]">Use at least 8 characters — add 3 more.</span>
      </div>
    ),
    why: "Say what’s wrong and how to fix it, right where the problem is. “Invalid input” leaves people guessing.",
  },
  {
    q: "Which pricing table makes it easier to choose?",
    law: "Von Restorff Effect",
    slug: "von-restorff-effect",
    bad: (
      <div className={`${CARD} grid grid-cols-3 gap-1.5`}>
        {[
          ["Basic", "#3B5BDB"],
          ["Plus", "#C93D74"],
          ["Team", "#0F7560"],
        ].map(([plan, colour]) => (
          <span
            key={plan}
            className="flex flex-col gap-1 p-2 text-[11px] text-white"
            style={{ background: colour }}
          >
            <strong>{plan}</strong>
            <span>HOT!</span>
          </span>
        ))}
      </div>
    ),
    good: (
      <div className={`${CARD} grid grid-cols-3 gap-1.5`}>
        {["Basic", "Plus", "Team"].map((plan) => (
          <span
            key={plan}
            className={`flex flex-col gap-1 border p-2 text-[11px] ${plan === "Plus" ? "border-[#1e1e1e] bg-[#FF4D1C]" : "border-[#ccc]"}`}
          >
            <strong>{plan}</strong>
            {plan === "Plus" && <span>Most popular</span>}
          </span>
        ))}
      </div>
    ),
    why: "When everything is highlighted, nothing stands out. One distinct, labelled recommendation gives the eye somewhere to land.",
  },
  {
    q: "Which navigation is quicker to use?",
    law: "Hick's Law",
    slug: "hicks-law",
    bad: (
      <div className={`${CARD} flex-row flex-wrap gap-x-3 gap-y-1 text-[11px]`}>
        {[
          "Home",
          "Shop",
          "New",
          "Sale",
          "Brands",
          "Women",
          "Men",
          "Kids",
          "Home goods",
          "Gifts",
          "Blog",
          "Stores",
          "Help",
          "About",
        ].map((link) => (
          <span key={link}>{link}</span>
        ))}
      </div>
    ),
    good: (
      <div className={`${CARD} flex-row flex-wrap gap-x-4 gap-y-1 text-[13px]`}>
        {["Women", "Men", "Kids", "Sale", "More ▾"].map((link) => (
          <span key={link}>{link}</span>
        ))}
      </div>
    ),
    why: "Fourteen equal-weight links make everyone scan and compare. A few clear top-level choices plus “More” keeps decisions quick without hiding anything.",
  },
  {
    q: "Which settings panel is easier to scan?",
    law: "Gestalt Principles (proximity)",
    slug: "gestalt-principles",
    bad: (
      <div className={`${CARD} gap-3 text-[13px]`}>
        {[
          "Email alerts",
          "Push alerts",
          "Weekly digest",
          "Dark mode",
          "Large text",
          "Reduce motion",
        ].map((setting) => (
          <span key={setting} className="flex justify-between">
            <span>{setting}</span>
            <span>◯</span>
          </span>
        ))}
      </div>
    ),
    good: (
      <div className={`${CARD} text-[13px]`}>
        <span className="text-[11px] font-semibold uppercase text-[#777]">Notifications</span>
        {["Email alerts", "Push alerts", "Weekly digest"].map((setting) => (
          <span key={setting} className="flex justify-between">
            <span>{setting}</span>
            <span>◯</span>
          </span>
        ))}
        <span className="mt-3 text-[11px] font-semibold uppercase text-[#777]">Display</span>
        {["Dark mode", "Large text", "Reduce motion"].map((setting) => (
          <span key={setting} className="flex justify-between">
            <span>{setting}</span>
            <span>◯</span>
          </span>
        ))}
      </div>
    ),
    why: "Same six settings — but spacing and two small headings group them, so you find “Display” things without reading every row.",
  },
];

const dealPairs = () => shuffle(PAIRS).map((pair) => ({ ...pair, goodLeft: Math.random() < 0.5 }));

export function BetterDesign() {
  const [pairs, setPairs] = useState(dealPairs);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState(null); // "A" | "B" once picked
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]); // true/false per round
  const total = pairs.length;
  const over = index >= total;
  const pair = pairs[index];

  const choose = (side) => {
    if (answer || over) return;
    const right = (side === "A") === pair.goodLeft;
    setAnswer(side);
    setHistory((list) => [...list, right]);
    if (right) setScore((value) => value + 1);
  };
  const next = () => {
    if (index + 1 >= total) museumStore.recordGame("better-design", score, total);
    setIndex(index + 1);
    setAnswer(null);
  };
  const playAgain = () => {
    setPairs(dealPairs());
    setIndex(0);
    setAnswer(null);
    setScore(0);
    setHistory([]);
  };

  // Keyboard: A or B picks a design (not while typing in a field).
  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "a" || event.key === "A") choose("A");
      if (event.key === "b" || event.key === "B") choose("B");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (over) {
    return (
      <div className="lm-plinth flex flex-col gap-5 p-6 sm:p-10">
        <span className="lm-placard text-ink">Final score</span>
        <strong className="font-display text-[clamp(40px,6vw,72px)] leading-none">
          {score} / {total}
        </strong>
        <p className="max-w-[34em] text-[17px]">
          {score === total
            ? "A perfect eye for it."
            : score >= 6
              ? "You trust your eye — and mostly it’s right."
              : "Some of these are subtle. Play again and read the “why” on each."}
        </p>
        <ol className="flex flex-wrap gap-1" aria-label="Your answers">
          {history.map((right, round) => (
            <li
              key={round}
              className={`lm-answer-dot ${right ? "right" : ""}`}
              aria-label={`Pair ${round + 1}: ${right ? "right" : "wrong"}`}
            >
              {right ? "✓" : "✗"}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="lm-btn lm-btn-primary" onClick={playAgain}>
            <Icon name="rotateCcw" size={18} />
            Play again
          </button>
          <Link to={museum("play", "match-the-law")} className="lm-btn">
            Next game: Match the UX Law
            <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const designA = pair.goodLeft ? pair.good : pair.bad;
  const designB = pair.goodLeft ? pair.bad : pair.good;
  const right = answer ? (answer === "A") === pair.goodLeft : null;
  const mark = (side) =>
    answer
      ? (side === "A") === pair.goodLeft
        ? { outline: "3px solid var(--lm-signal)", outlineOffset: 3 }
        : { opacity: 0.55 }
      : {};

  return (
    <div className="lm-plinth flex flex-col gap-5 p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="lm-placard text-ink">
          Round {index + 1} of {total}
        </span>
        <span className="font-display text-xl font-bold" aria-live="polite">
          Score {score}
        </span>
      </div>
      <div className="lm-progress-thin">
        <div style={{ width: `${(index / total) * 100}%` }} />
      </div>
      <strong className="font-display text-[clamp(24px,3vw,34px)] leading-tight">{pair.q}</strong>
      <div className="grid gap-4 sm:grid-cols-2">
        {["A", "B"].map((side) => (
          <button
            key={side}
            type="button"
            onClick={() => choose(side)}
            disabled={!!answer}
            className="lm-design-choice"
            style={mark(side)}
          >
            <span className="lm-placard flex justify-between text-ink">
              <span>Design {side}</span>
              <kbd className="hidden font-mono sm:inline" aria-hidden="true">
                key {side}
              </kbd>
            </span>
            <span className="pointer-events-none block border border-rule">
              {side === "A" ? designA : designB}
            </span>
          </button>
        ))}
      </div>
      {answer && (
        <div className="flex flex-col gap-3">
          <Feedback
            tone={right ? "correct" : "miss"}
            kicker={`${right ? "Right" : "Not quite"} · ${pair.law}`}
            title={right ? "Good eye." : `Design ${pair.goodLeft ? "A" : "B"} works better.`}
          >
            {pair.why}{" "}
            <Link to={museum(pair.slug)} className="lm-link font-semibold">
              Visit the exhibit
            </Link>
          </Feedback>
          <button
            type="button"
            className="lm-btn lm-btn-primary self-start"
            onClick={next}
            autoFocus
          >
            {index + 1 < total ? "Next pair" : "See your score"}
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
