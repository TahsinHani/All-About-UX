// Game: Match the Law. Pair six situations with the law behind each; each wrong pair costs a point.
import { useState } from "react";
import { Link } from "../../../../components/Link";
import { Icon } from "../components/icons";
import { Feedback } from "../components/ui";
import { exhibit, shuffle } from "../uxLawsData";
import { uxLaws } from "../uxLawsPaths";
import { uxLawsStore } from "../state/uxLawsStore";

const SITUATIONS = [
  {
    slug: "hicks-law",
    situation:
      "A restaurant app shows 40 dishes with no categories. People scroll back and forth and take ages to order.",
    why: "Many equally weighted options slow the decision down.",
  },
  {
    slug: "fitts-law",
    situation:
      "On phones, people keep tapping “Archive” when they meant “Reply” — the two tiny icons sit side by side.",
    why: "Small, close targets are slow to hit and easy to miss.",
  },
  {
    slug: "jakobs-law",
    situation:
      "A store moves its cart icon to the bottom-left. Support tickets saying “where is my basket?” triple.",
    why: "People expect your site to work like the sites they already use.",
  },
  {
    slug: "millers-law",
    situation:
      "Support asks customers to read out a 16-character licence key in one unbroken string. Lots of mistakes.",
    why: "Grouping into chunks makes long strings far easier to hold and check.",
  },
  {
    slug: "teslers-law",
    situation:
      "A booking form insists dates are typed as YYYY-MM-DD. The team says “it keeps our code simple”.",
    why: "The complexity didn’t vanish — it was pushed onto every user.",
  },
  {
    slug: "doherty-threshold",
    situation:
      "A search box shows results 2 seconds after each keystroke. People type, pause, and lose their train of thought.",
    why: "Slow responses break the flow; fast or instant feedback keeps people engaged.",
  },
  {
    slug: "von-restorff-effect",
    situation:
      "On a pricing page, the one plan with a coloured “Recommended” badge gets chosen far more than the others.",
    why: "The distinctive item draws attention and is remembered.",
  },
  {
    slug: "peak-end-rule",
    situation:
      "Despite a long setup, people rave about an app whose final step shows a lovely summary of what they built.",
    why: "Experiences are judged by their peak and their ending more than their length.",
  },
  {
    slug: "zeigarnik-effect",
    situation: "A profile shows “80% complete — 2 steps left”. People come back to finish it.",
    why: "Unfinished tasks create a pull to resume them.",
  },
  {
    slug: "gestalt-principles",
    situation:
      "Users think a label belongs to the field below it, because it sits exactly halfway between two fields.",
    why: "Spacing decides what groups with what — proximity at work.",
  },
  {
    slug: "aesthetic-usability-effect",
    situation:
      "In testing, people say a beautiful new dashboard is “so easy” — while failing two of five tasks.",
    why: "Attractive designs are perceived as easier to use, which can hide real problems.",
  },
  {
    slug: "recognition-over-recall",
    situation:
      "A design tool replaces its typed commands with a visible menu. Beginners suddenly find features they never knew existed.",
    why: "Seeing options is easier than remembering them.",
  },
];
const ROUND = 6;

function deal() {
  const round = shuffle(SITUATIONS).slice(0, ROUND);
  return { round, laws: shuffle(round.map((item) => item.slug)) };
}

export function MatchTheLaw() {
  const [{ round, laws }, setDeal] = useState(deal);
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(0);
  const [shaking, setShaking] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const newDeal = () => {
    setDeal(deal());
    setSelected(null);
    setMatched([]);
    setWrong(0);
    setFeedback(null);
  };

  const pick = (slug) => {
    if (!selected || matched.includes(slug)) return;
    const situation = round.find((item) => item.slug === selected);
    if (slug === selected) {
      const next = [...matched, slug];
      setMatched(next);
      setSelected(null);
      setFeedback({ ok: true, title: `Yes — ${exhibit(slug).name}`, body: situation.why });
      if (next.length === ROUND) {
        uxLawsStore.recordGame("match-the-law", Math.max(0, ROUND - wrong), ROUND);
        if (wrong === 0) uxLawsStore.secret("match-perfect");
      }
    } else {
      setWrong((count) => count + 1);
      setShaking(slug);
      setFeedback({
        ok: false,
        title: `Not ${exhibit(slug).name}`,
        body: `${exhibit(slug).hook} Think about what’s really going wrong in this situation.`,
      });
    }
  };

  if (matched.length === ROUND) {
    return (
      <div className="lm-plinth flex flex-col gap-5 p-6 sm:p-10">
        <span className="lm-placard text-ink">All matched</span>
        <strong className="font-display text-[clamp(40px,6vw,72px)] leading-none">
          {Math.max(0, ROUND - wrong)} / {ROUND}
        </strong>
        <p className="text-[17px]">
          {wrong === 0
            ? "No wrong pairs at all. Matchmaker."
            : `${wrong} wrong ${wrong === 1 ? "pair" : "pairs"} along the way — each one costs a point.`}{" "}
          There are {SITUATIONS.length} situations in the deck, so the next round will be different.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="lm-btn lm-btn-primary" onClick={newDeal}>
            <Icon name="rotateCcw" size={18} />
            Deal a new round
          </button>
          <Link to={uxLaws("play", "ux-detective")} className="lm-btn">
            Next game: UX Detective
            <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const current = round.find((item) => item.slug === selected);
  return (
    <div className="lm-plinth flex flex-col gap-5 p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="lm-placard text-ink">
          {matched.length} of {ROUND} matched · {wrong} wrong
        </span>
        <button type="button" className="lm-btn lm-btn-quiet lm-btn-s" onClick={newDeal}>
          <Icon name="rotateCcw" size={16} />
          New deal
        </button>
      </div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-2">
          <span className="lm-placard">1 · Pick a situation</span>
          {round.map((item, index) => {
            const done = matched.includes(item.slug);
            return (
              <button
                key={item.slug}
                type="button"
                disabled={done}
                aria-pressed={selected === item.slug}
                onClick={() => {
                  setSelected(selected === item.slug ? null : item.slug);
                  setFeedback(null);
                }}
                className={`lm-situation ${done ? "done" : ""}`}
              >
                <span className="font-mono text-[13px]">{String(index + 1).padStart(2, "0")}</span>
                <span className="flex flex-col gap-1">
                  {item.situation}
                  {done && (
                    <span className="lm-placard text-signal-text">{exhibit(item.slug).name}</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-2 md:sticky md:top-24 md:self-start">
          <span className="lm-placard">2 · Pick the law behind it</span>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {laws.map((slug) => {
              const done = matched.includes(slug);
              return (
                <button
                  key={slug}
                  type="button"
                  disabled={done || !selected}
                  onClick={() => pick(slug)}
                  onAnimationEnd={() => setShaking(null)}
                  className={`lm-chip min-h-[52px] justify-start text-left font-display text-[16px] font-bold disabled:cursor-default ${shaking === slug ? "lm-anim-shake" : ""}`}
                  style={{
                    opacity: done ? 0.4 : selected ? 1 : 0.7,
                    textDecoration: done ? "line-through" : "none",
                  }}
                >
                  {exhibit(slug).name}
                </button>
              );
            })}
          </div>
          {feedback ? (
            <Feedback
              key={feedback.title}
              tone={feedback.ok ? "correct" : "miss"}
              title={feedback.title}
            >
              {feedback.body}
            </Feedback>
          ) : (
            <p className="text-[14px] text-ink-soft">
              {selected
                ? "Now tap the law that explains it."
                : "Start by tapping a situation on the left."}
            </p>
          )}
        </div>
      </div>
      {current && (
        <div className="lm-matching md:hidden" role="status">
          <strong>Matching:</strong> {current.situation.slice(0, 80)}
          {current.situation.length > 80 ? "…" : ""}
        </div>
      )}
    </div>
  );
}
