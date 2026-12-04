// Game: Spot the Mistake. Three fictional screens, three mistakes each; tap them. Wrong taps are
// counted but cost nothing except the "perfect" secret.
import { useState } from "react";
import { Link } from "../../../../components/Link";
import { Icon } from "../components/icons";
import { Feedback } from "../components/ui";
import { uxLaws } from "../uxLawsPaths";
import { uxLawsStore } from "../state/uxLawsStore";

// The scenes are mock-ups of other products, so they keep their own hard-coded colours.
const TAP = "cursor-crosshair text-left";

function Checkout({ hit, ring }) {
  return (
    <div className="w-full max-w-[640px] bg-white font-sans text-[#1e1e1e]">
      <button
        type="button"
        className={`${TAP} flex h-14 w-full items-center justify-between border-b border-[#e6e6e6] px-5`}
        onClick={() => hit("d-header")}
        style={ring("d-header")}
      >
        <strong className="text-[18px]">Fernhouse</strong>
        <span className="text-[13px] text-[#555]">Secure checkout</span>
      </button>
      <div className="grid gap-5 p-5 sm:grid-cols-[minmax(0,1fr)_200px]">
        <div className="flex flex-col gap-3">
          <strong>Payment</strong>
          <button
            type="button"
            aria-label="Payment form fields"
            className={`${TAP} flex flex-col gap-2.5`}
            onClick={() => hit("labels")}
            style={ring("labels")}
          >
            {["Card number", "MM / YY      Code", "Name on card"].map((field) => (
              <span
                key={field}
                className="flex h-11 items-center border border-[#c8c8c8] px-3 text-[14px] text-[#9a9a9a]"
              >
                {field}
              </span>
            ))}
          </button>
          <button
            type="button"
            aria-label="Checkout buttons"
            className={`${TAP} mt-2 flex flex-wrap gap-2.5`}
            onClick={() => hit("buttons")}
            style={ring("buttons")}
          >
            <span className="flex h-12 items-center bg-[#E5484D] px-5 text-[15px] font-bold text-white">
              Cancel order
            </span>
            <span className="flex h-12 items-center bg-[#f1f1f1] px-5 text-[14px] text-[#8a8a8a]">
              Pay $48.20
            </span>
          </button>
        </div>
        <div className="flex flex-col gap-3 bg-[#f7f7f5] p-4 text-[13px]">
          <strong className="text-[15px]">Your order</strong>
          <button
            type="button"
            className={`${TAP} flex items-center gap-2.5`}
            onClick={() => hit("d-item")}
            style={ring("d-item")}
          >
            <span className="block h-11 w-11 bg-[#dcd6c8]" aria-hidden="true" />
            <span className="flex flex-col">
              <strong>Linen tote</strong>
              <span className="text-[#555]">Natural · $42.00</span>
            </span>
          </button>
          <button
            type="button"
            aria-label="Quantity control"
            className={`${TAP} flex items-center gap-2`}
            onClick={() => hit("qty")}
            style={ring("qty")}
          >
            Qty{" "}
            <span className="flex h-3.5 w-3.5 items-center justify-center border border-[#aaa] text-[10px]">
              −
            </span>
            1
            <span className="flex h-3.5 w-3.5 items-center justify-center border border-[#aaa] text-[10px]">
              +
            </span>
          </button>
          <button
            type="button"
            className={`${TAP} flex w-full flex-col gap-1.5 border-t border-[#e1e1e1] pt-2.5`}
            onClick={() => hit("d-total")}
            style={ring("d-total")}
          >
            <span className="flex w-full justify-between">
              <span>Shipping</span>
              <span>$6.20</span>
            </span>
            <span className="flex w-full justify-between text-[15px] font-bold">
              <span>Total</span>
              <span>$48.20</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function BankTransfer({ hit, ring }) {
  return (
    <div className="w-full max-w-[560px] bg-white font-sans text-[#1e1e1e]">
      <button
        type="button"
        className={`${TAP} flex w-full items-center justify-between bg-[#0b3d5c] px-5 py-4 text-white`}
        onClick={() => hit("d-balance")}
        style={ring("d-balance")}
      >
        <span className="text-[14px]">Everyday account</span>
        <strong className="text-[20px]">$2,481.15</strong>
      </button>
      <div className="flex flex-col gap-4 p-5">
        <strong className="text-[17px]">Send money</strong>
        <button
          type="button"
          aria-label="Recipient picker"
          className={`${TAP} flex flex-col gap-1.5`}
          onClick={() => hit("payee")}
          style={ring("payee")}
        >
          <span className="text-[13px] font-semibold">To</span>
          <span className="flex flex-col border border-[#c8c8c8]">
            {["••••  4821", "••••  0937", "••••  5516"].map((account, index) => (
              <span
                key={account}
                className={`flex h-10 items-center px-3 font-mono text-[14px] ${index === 0 ? "bg-[#eef3f7]" : ""}`}
              >
                {account}
              </span>
            ))}
          </span>
        </button>
        <button
          type="button"
          className={`${TAP} flex flex-col gap-1.5`}
          onClick={() => hit("d-ref")}
          style={ring("d-ref")}
        >
          <span className="text-[13px] font-semibold">Reference (optional)</span>
          <span className="flex h-11 items-center border border-[#c8c8c8] px-3 text-[14px] text-[#777]">
            e.g. Rent March
          </span>
        </button>
        <button
          type="button"
          aria-label="Amount field and its error"
          className={`${TAP} flex flex-col gap-1.5`}
          onClick={() => hit("error")}
          style={ring("error")}
        >
          <span className="text-[13px] font-semibold">Amount</span>
          <span className="flex h-11 items-center border-2 border-[#c00] px-3 text-[14px]">
            1,200
          </span>
          <span className="text-[12px] text-[#c00]">ERR_AMT_FMT (0x81)</span>
        </button>
        <button
          type="button"
          aria-label="Send and delete buttons"
          className={`${TAP} flex items-center gap-1.5`}
          onClick={() => hit("delete")}
          style={ring("delete")}
        >
          <span className="flex h-11 items-center bg-[#0b3d5c] px-5 text-[15px] font-semibold text-white">
            Send
          </span>
          <span className="flex h-11 items-center bg-[#0b3d5c] px-3 text-[13px] text-white">
            Delete payee
          </span>
        </button>
      </div>
    </div>
  );
}

const PLANS = [
  "Starter",
  "Starter+",
  "Basic",
  "Basic Pro",
  "Plus",
  "Plus Duo",
  "Family",
  "Family+",
  "Student",
  "Creator",
  "Pro",
  "Pro Max",
];

function Onboarding({ hit, ring }) {
  return (
    <div className="mx-auto w-full max-w-[380px] border border-[#ddd] bg-white font-sans text-[#1e1e1e]">
      <button
        type="button"
        aria-label="Promotional-looking banner"
        className={`${TAP} flex w-full flex-col items-center gap-0.5 bg-[#ffe600] px-4 py-2 text-center`}
        onClick={() => hit("banner")}
        style={ring("banner")}
      >
        <span className="text-[11px] font-black tracking-widest">★ SPECIAL ★</span>
        <span className="text-[11px]">
          Verify your email within 24 h or your account will be closed.
        </span>
      </button>
      <button
        type="button"
        className={`${TAP} flex h-28 w-full items-center justify-center bg-[#eaf4ef]`}
        onClick={() => hit("d-art")}
        style={ring("d-art")}
      >
        <span className="block h-14 w-14 rounded-full bg-[#7fc4a4]" aria-hidden="true" />
      </button>
      <div className="flex flex-col gap-3 p-4">
        <button
          type="button"
          className={`${TAP} flex flex-col`}
          onClick={() => hit("d-title")}
          style={ring("d-title")}
        >
          <strong className="text-[20px]">Choose your plan</strong>
          <span className="text-[13px] text-[#666]">You can change it any time.</span>
        </button>
        <button
          type="button"
          aria-label="Plan options"
          className={`${TAP} grid grid-cols-3 gap-1.5`}
          onClick={() => hit("plans")}
          style={ring("plans")}
        >
          {PLANS.map((plan) => (
            <span
              key={plan}
              className="flex h-11 items-center justify-center border border-[#ccc] text-[12px]"
            >
              {plan}
            </span>
          ))}
        </button>
        <button
          type="button"
          className={`${TAP} flex h-12 w-full items-center justify-center bg-[#1e7a55] text-[15px] font-semibold text-white`}
          onClick={() => hit("d-next")}
          style={ring("d-next")}
        >
          Continue
        </button>
        <button
          type="button"
          aria-label="Skip link"
          className={`${TAP} self-center text-[10px] text-[#c9c9c9]`}
          onClick={() => hit("skip")}
          style={ring("skip")}
        >
          skip for now
        </button>
      </div>
    </div>
  );
}

const ROUNDS = [
  {
    name: "Online checkout",
    brief: "Three things on this checkout will cost the shop sales.",
    Scene: Checkout,
    mistakes: [
      {
        id: "labels",
        title: "Labels vanish when you type",
        law: "Recognition over Recall",
        slug: "recognition-over-recall",
        body: "Placeholder-only fields disappear as soon as you start typing, so people have to remember what each box was for. Keep a visible label above every field.",
        hint: "Imagine you’re halfway through typing. What would you lose?",
      },
      {
        id: "buttons",
        title: "The wrong button shouts",
        law: "Von Restorff Effect",
        slug: "von-restorff-effect",
        body: "The eye goes to the one thing that stands out — here, “Cancel order”. Make the action you want people to take the distinct one, and calm the destructive one down.",
        hint: "What do you notice first? Should you?",
      },
      {
        id: "qty",
        title: "Targets too small to hit",
        law: "Fitts's Law",
        slug: "fitts-law",
        body: "The 14 px − and + buttons are tiny and close together — easy to miss, especially on touch. Aim for at least 44 × 44 px with space between.",
        hint: "Imagine changing the quantity with your thumb.",
      },
    ],
    decoys: {
      "d-header": "The header is plain and says “Secure checkout” — reassuring, not a problem.",
      "d-item": "A thumbnail, name and price: exactly what people want to double-check.",
      "d-total": "Shipping and total are shown before paying, with no surprises. That part works.",
    },
  },
  {
    name: "Bank transfer",
    brief: "Three things here will make people send money to the wrong place — or not at all.",
    Scene: BankTransfer,
    mistakes: [
      {
        id: "payee",
        title: "Accounts you have to remember",
        law: "Recognition over Recall",
        slug: "recognition-over-recall",
        body: "Recipients shown only as “••••4821” force people to remember which number belongs to whom. Show names (and a photo or nickname) alongside the digits.",
        hint: "Who exactly is ••••0937?",
      },
      {
        id: "error",
        title: "An error only a developer could love",
        law: "Help Users Recover from Errors",
        slug: "help-users-recover-from-errors",
        body: "“ERR_AMT_FMT (0x81)” says nothing useful. Say what’s wrong in plain words — and here, just accept “1,200” in the first place (Postel’s Law).",
        hint: "Read the red text out loud. Does it help?",
      },
      {
        id: "delete",
        title: "Delete sits right next to Send",
        law: "Error Prevention",
        slug: "error-prevention",
        body: "A destructive action with the same style, glued to the primary one, invites slips. Separate it, make it look different, and allow undo.",
        hint: "What happens if your thumb lands 10 px to the right?",
      },
    ],
    decoys: {
      "d-balance": "The balance is big and clear — exactly what people check before sending.",
      "d-ref": "An optional, clearly labelled reference field with an example. That’s fine.",
    },
  },
  {
    name: "App onboarding",
    brief: "This sign-up step loses people. Find the three reasons.",
    Scene: Onboarding,
    mistakes: [
      {
        id: "plans",
        title: "Twelve equal choices",
        law: "Hick's Law",
        slug: "hicks-law",
        body: "Twelve plans with near-identical names and no recommendation. People stall, or leave to “think about it”. Show three, recommend one, put the rest behind “Compare all”.",
        hint: "How long would it take you to choose here?",
      },
      {
        id: "banner",
        title: "Critical info dressed as an ad",
        law: "Banner Blindness",
        slug: "banner-blindness",
        body: "The one message that really matters — verify your email or lose the account — is styled like a promo banner, so people skip it. Put it in the main content, in plain styling.",
        hint: "Which part of the screen did your eyes skip?",
      },
      {
        id: "skip",
        title: "A hidden way out",
        law: "User Control and Freedom",
        slug: "user-control-and-freedom",
        body: "The “skip” option is tiny and nearly invisible. People who aren’t ready to choose feel trapped. Make the exit visible and honest.",
        hint: "What if you just want to look around first?",
      },
    ],
    decoys: {
      "d-art": "A simple, friendly illustration. Decorative, not harmful.",
      "d-title": "A clear heading that says what to do and reassures you it can be changed. Good.",
      "d-next": "A clear, full-width primary button. That works.",
    },
  },
];
const TOTAL = ROUNDS.reduce((sum, round) => sum + round.mistakes.length, 0);

export function SpotTheMistake() {
  const [roundIndex, setRoundIndex] = useState(0);
  const [found, setFound] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [misses, setMisses] = useState(0);
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState(null);
  const [shaking, setShaking] = useState(false);
  const round = ROUNDS[roundIndex];
  const over = roundIndex >= ROUNDS.length;
  const roundDone =
    !over && round.mistakes.every((item) => found.includes(item.id) || revealed.includes(item.id));

  const hit = (id) => {
    if (roundDone) return;
    const mistake = round.mistakes.find((item) => item.id === id);
    if (!mistake) {
      setMisses((count) => count + 1);
      setShaking(true);
      setMessage({
        tone: "miss",
        kicker: "Not this one",
        title: "That part works.",
        body: round.decoys[id] ?? "That’s fine as it is.",
      });
      return;
    }
    if (found.includes(id) || revealed.includes(id)) {
      setMessage({
        tone: "neutral",
        kicker: "Already found",
        title: mistake.title,
        body: mistake.body,
        slug: mistake.slug,
      });
      return;
    }
    const next = [...found, id];
    setFound(next);
    setMessage({
      tone: "correct",
      kicker: `Nice catch · ${mistake.law}`,
      title: mistake.title,
      body: mistake.body,
      slug: mistake.slug,
    });
    if (next.length === round.mistakes.length && misses === 0 && revealed.length === 0) {
      uxLawsStore.secret("spot-perfect");
    }
  };
  const hint = () => {
    const next = round.mistakes.find(
      (item) => !found.includes(item.id) && !revealed.includes(item.id),
    );
    if (next) {
      setMessage({
        tone: "hint",
        kicker: "Hint",
        title: next.hint,
        body: "Hints never cost you anything.",
      });
    }
  };
  const reveal = () => {
    setRevealed(round.mistakes.filter((item) => !found.includes(item.id)).map((item) => item.id));
    setMessage({
      tone: "neutral",
      kicker: "Revealed",
      title: "Here’s what you missed",
      body: "The highlighted areas are the remaining mistakes. Tap them to read why.",
    });
  };
  const nextRound = () => {
    const nextResults = [...results, { found: found.length, misses }];
    setResults(nextResults);
    if (roundIndex + 1 >= ROUNDS.length) {
      uxLawsStore.recordGame(
        "spot-the-mistake",
        nextResults.reduce((sum, result) => sum + result.found, 0),
        TOTAL,
      );
    }
    setRoundIndex(roundIndex + 1);
    setFound([]);
    setRevealed([]);
    setMisses(0);
    setMessage(null);
  };
  const playAgain = () => {
    setRoundIndex(0);
    setFound([]);
    setRevealed([]);
    setMisses(0);
    setResults([]);
    setMessage(null);
  };
  const ring = (id) =>
    found.includes(id)
      ? { outline: "3px solid var(--lm-signal)", outlineOffset: 4 }
      : revealed.includes(id)
        ? { outline: "3px dashed var(--lm-signal)", outlineOffset: 4 }
        : {};

  if (over) {
    const totalFound = results.reduce((sum, result) => sum + result.found, 0);
    const totalMisses = results.reduce((sum, result) => sum + result.misses, 0);
    return (
      <div className="lm-plinth flex flex-col gap-5 p-6 sm:p-10">
        <span className="lm-placard text-ink">Game over</span>
        <strong className="font-display text-[clamp(40px,6vw,72px)] leading-none">
          {totalFound} / {TOTAL} found
        </strong>
        <p className="max-w-[34em] text-[17px]">
          {totalMisses === 0
            ? "Not a single wrong tap. Sharp eye."
            : `${totalMisses} wrong ${totalMisses === 1 ? "tap" : "taps"} along the way.`}{" "}
          {totalFound === TOTAL
            ? "You found every mistake."
            : "Play again — the screens are the same, but you’ll see them differently now."}
        </p>
        <div className="grid gap-2 sm:grid-cols-3">
          {ROUNDS.map((item, index) => (
            <div key={item.name} className="lm-score-card">
              <span className="lm-placard">{item.name}</span>
              <div className="font-display text-2xl font-bold">{results[index]?.found ?? 0}/3</div>
              <span className="text-[14px] text-ink-soft">
                {results[index]?.misses ?? 0} wrong taps
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="lm-btn lm-btn-primary" onClick={playAgain}>
            <Icon name="rotateCcw" size={18} />
            Play again
          </button>
          <Link to={uxLaws("play", "better-design")} className="lm-btn">
            Next game: Choose the Better Design
            <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const Scene = round.Scene;
  return (
    <div className="lm-game-grid lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="lm-spot-stage flex flex-col gap-4 p-4 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="lm-placard lm-spot-muted">
            Round {roundIndex + 1} of {ROUNDS.length} · {round.name}
          </span>
          <span className="font-display text-xl font-bold" aria-live="polite">
            {found.length} / 3 found
          </span>
        </div>
        <p className="text-[15px]">{round.brief} Tap them.</p>
        <div
          className={`flex justify-center ${shaking ? "lm-anim-shake" : ""}`}
          onAnimationEnd={() => setShaking(false)}
        >
          <Scene hit={hit} ring={ring} />
        </div>
        <p className="lm-caption lm-spot-muted">Fictional products, made up for this game.</p>
      </div>
      <aside className="lm-game-aside flex flex-col gap-4 p-5 sm:p-6">
        {message ? (
          <Feedback
            key={message.title + found.length + misses}
            tone={message.tone}
            kicker={message.kicker}
            title={message.title}
          >
            {message.body}{" "}
            {message.slug && (
              <Link to={uxLaws(message.slug)} className="lm-link font-semibold">
                Visit the exhibit
              </Link>
            )}
          </Feedback>
        ) : (
          <Feedback tone="neutral" kicker="How to play" title="Find what will trip people up.">
            Tap anything in the screen. Right or wrong, you’ll get an explanation.
          </Feedback>
        )}
        <ol className="m-0 flex list-none flex-col p-0">
          {round.mistakes.map((item, index) => {
            const isFound = found.includes(item.id);
            const isRevealed = revealed.includes(item.id);
            return (
              <li key={item.id} className="flex items-center gap-3 border-t border-rule py-3">
                <span className={`lm-find-dot ${isFound ? "found lm-anim-pop" : ""}`}>
                  {isFound ? found.indexOf(item.id) + 1 : isRevealed ? "!" : "?"}
                </span>
                <span className="flex flex-col">
                  <strong className="text-[15px]">
                    {isFound || isRevealed ? item.title : `Mistake ${index + 1}: not found yet`}
                  </strong>
                  {(isFound || isRevealed) && (
                    <span className="lm-placard text-signal-text">{item.law}</span>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap gap-2">
          {!roundDone && (
            <button type="button" className="lm-btn lm-btn-s" onClick={hint}>
              <Icon name="lightbulb" size={16} />
              Hint
            </button>
          )}
          {!roundDone && (
            <button type="button" className="lm-btn lm-btn-quiet lm-btn-s" onClick={reveal}>
              Show me
            </button>
          )}
          {roundDone && (
            <button type="button" className="lm-btn lm-btn-primary" onClick={nextRound}>
              {roundIndex + 1 < ROUNDS.length ? "Next round" : "See your score"}
              <Icon name="arrowRight" size={18} />
            </button>
          )}
        </div>
        <span className="lm-caption">Wrong taps this round: {misses}</span>
      </aside>
    </div>
  );
}
