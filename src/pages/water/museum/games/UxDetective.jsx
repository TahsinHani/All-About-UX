// Game: UX Detective. Read a fictional case, open up to five pieces of evidence, name the
// principle behind the problem, then pick the fix. Scored out of 10.
import { useState } from "react";
import { Link } from "../../../../components/Link";
import { Icon } from "../components/icons";
import { Feedback } from "../components/ui";
import { exhibit } from "../museumData";
import { museum } from "../museumPaths";
import { museumStore } from "../state/museumStore";

const MAX_CLUES = 5;

function Bar({ label, pct, hi }) {
  return (
    <div className="flex items-center gap-3 text-[13px]">
      <span className="w-28 flex-none">{label}</span>
      <span className="h-3 flex-1 bg-plinth">
        <span
          className="block h-3"
          style={{ width: `${pct}%`, background: hi ? "var(--lm-signal)" : "var(--lm-ink)" }}
        />
      </span>
      <span className="w-10 text-right font-mono">{pct}%</span>
    </div>
  );
}

const CASES = [
  {
    id: "signups",
    title: "The Case of the Vanishing Sign-ups",
    product: "Plantly, a plant-care app",
    brief:
      "After a redesign, the share of people who finish signing up fell from 62% to 41%. The team has a week to find out why.",
    suspects: ["hicks-law", "doherty-threshold", "fitts-law", "aesthetic-usability-effect"],
    culprit: "hicks-law",
    clues: [
      {
        id: "funnel",
        label: "Sign-up funnel",
        icon: "chartColumn",
        key: true,
        body: (
          <div className="flex flex-col gap-2">
            <Bar label="1 · Email" pct={100} />
            <Bar label="2 · Choose plan" pct={46} hi />
            <Bar label="3 · Profile" pct={42} />
            <Bar label="4 · Done" pct={41} />
            <span className="lm-caption">Most people who leave do it on step 2.</span>
          </div>
        ),
      },
      {
        id: "screen",
        label: "Screenshot of step 2",
        icon: "monitor",
        key: true,
        body: (
          <div className="flex flex-col gap-2">
            <strong className="text-[14px]">Choose your plan</strong>
            <div className="grid grid-cols-4 gap-1">
              {[
                "Seed",
                "Sprout",
                "Leaf",
                "Leaf+",
                "Bloom",
                "Bloom Duo",
                "Garden",
                "Garden+",
                "Grove",
                "Grove Pro",
                "Forest",
              ].map((plan) => (
                <span key={plan} className="border border-ink px-1 py-2 text-center text-[11px]">
                  {plan}
                </span>
              ))}
            </div>
            <span className="lm-caption">Eleven plans, no recommendation, similar prices.</span>
          </div>
        ),
      },
      {
        id: "quote",
        label: "User interview",
        icon: "messageQuote",
        key: true,
        body: (
          <p className="text-[15px] italic">
            “I didn’t know which one I needed, so I thought I’d come back later and compare them
            properly. I never did.”
          </p>
        ),
      },
      {
        id: "old",
        label: "The old design",
        icon: "history",
        key: true,
        body: (
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-3 gap-1">
              {["Free", "Plus — recommended", "Pro"].map((plan) => (
                <span
                  key={plan}
                  className={`border border-ink px-1 py-2 text-center text-[11px] ${plan.includes("recommended") ? "bg-signal text-on-signal" : ""}`}
                >
                  {plan}
                </span>
              ))}
            </div>
            <span className="lm-caption">Three plans, one highlighted. 62% finished sign-up.</span>
          </div>
        ),
      },
      {
        id: "speed",
        label: "Page speed report",
        icon: "timer",
        body: (
          <p className="text-[15px]">
            Step 2 loads in about 300 ms on mobile, faster than before the redesign. Buttons respond
            instantly.
          </p>
        ),
      },
      {
        id: "tickets",
        label: "Support tickets",
        icon: "ticket",
        body: (
          <p className="text-[15px]">
            A handful of tickets ask about price — about the same number as last month.
          </p>
        ),
      },
      {
        id: "devices",
        label: "Devices",
        icon: "smartphone",
        body: (
          <p className="text-[15px]">The drop is the same on phones and on desktop computers.</p>
        ),
      },
      {
        id: "taps",
        label: "Tap heatmap",
        icon: "fileSearch",
        body: (
          <p className="text-[15px]">
            Taps on step 2 are spread across all eleven plans, with many people tapping two or three
            before leaving. Mis-taps on buttons are rare.
          </p>
        ),
      },
    ],
    fixes: [
      {
        text: "Show three plans with one recommended, and put the rest behind “Compare all plans”.",
        ok: true,
        why: "Fewer equal choices plus a sensible default brings decision time back down without hiding anything.",
      },
      {
        text: "Make step 2 load faster.",
        ok: false,
        why: "It already loads in 300 ms. Speed isn’t the bottleneck here.",
      },
      {
        text: "Make the plan buttons bigger.",
        ok: false,
        why: "The heatmap shows people hit the plans fine — they just can’t decide between them.",
      },
    ],
    wrap: "Eleven near-identical options turned a quick step into a research project. People don’t fail to tap — they fail to choose.",
  },
  {
    id: "double",
    title: "The Case of the Double Charges",
    product: "Quickcart, a grocery delivery service",
    brief:
      "Customers keep getting charged twice for the same order. Engineering says the payment system works correctly.",
    suspects: ["doherty-threshold", "hicks-law", "millers-law", "jakobs-law"],
    culprit: "doherty-threshold",
    clues: [
      {
        id: "log",
        label: "Payment log",
        icon: "chartColumn",
        key: true,
        body: (
          <p className="font-mono text-[13px] leading-relaxed">
            #88121 · pay · 18:04:11.2
            <br />
            #88121 · pay · 18:04:13.9
            <br />
            #88340 · pay · 18:22:40.0
            <br />
            #88340 · pay · 18:22:42.6
            <br />
            <span className="font-sans text-ink-soft">Duplicates arrive 2–3 seconds apart.</span>
          </p>
        ),
      },
      {
        id: "recording",
        label: "Session recording",
        icon: "monitor",
        key: true,
        body: (
          <p className="text-[15px]">
            A customer taps “Pay £34.10”. For about 2.5 seconds nothing on screen changes. They tap
            again. Then the confirmation appears.
          </p>
        ),
      },
      {
        id: "quote",
        label: "Customer email",
        icon: "messageQuote",
        key: true,
        body: (
          <p className="text-[15px] italic">
            “I pressed pay and nothing happened so I pressed it again. Now I’ve been charged
            twice?!”
          </p>
        ),
      },
      {
        id: "server",
        label: "Server timings",
        icon: "timer",
        key: true,
        body: (
          <p className="text-[15px]">
            The payment call takes 2.4 seconds on average — it waits for the bank.
          </p>
        ),
      },
      {
        id: "button",
        label: "Button component",
        icon: "fileSearch",
        body: (
          <p className="text-[15px]">
            The Pay button has no pressed, loading or disabled state. It looks identical before and
            after a tap.
          </p>
        ),
      },
      {
        id: "coupon",
        label: "Coupon bug report",
        icon: "ticket",
        body: (
          <p className="text-[15px]">
            A separate bug sometimes rejects valid coupons. It’s unrelated to the duplicate charges.
          </p>
        ),
      },
      {
        id: "layout",
        label: "Checkout layout",
        icon: "smartphone",
        body: (
          <p className="text-[15px]">
            The Pay button is large, full-width and where people expect it. Only one payment option
            is shown.
          </p>
        ),
      },
    ],
    fixes: [
      {
        text: "Respond instantly to the tap — pressed state, “Processing…”, block repeat taps — and make the payment call safe to retry.",
        ok: true,
        why: "Immediate feedback keeps people from tapping again, and a retry-safe payment stops duplicates even if they do.",
      },
      {
        text: "Add an “Are you sure?” dialog before paying.",
        ok: false,
        why: "An extra step adds friction but still leaves 2.4 silent seconds afterwards — the real problem.",
      },
      {
        text: "Move the Pay button to the top of the screen.",
        ok: false,
        why: "Placement isn’t the issue; the layout clue shows people find and hit it fine.",
      },
    ],
    wrap: "The system was slow and silent, so people did the sensible thing and tried again. When you can’t be fast, show what’s happening — instantly.",
  },
];

export function UxDetective() {
  const [caseIndex, setCaseIndex] = useState(0);
  const [opened, setOpened] = useState([]);
  const [reading, setReading] = useState(null);
  const [stage, setStage] = useState("investigate"); // investigate → accuse → fix → verdict
  const [accused, setAccused] = useState(null);
  const [fix, setFix] = useState(null);
  const [best, setBest] = useState({}); // case id → best score this visit
  const current = CASES[caseIndex];

  const open = (id) => {
    if (!opened.includes(id)) {
      if (opened.length >= MAX_CLUES) return;
      setOpened([...opened, id]);
    }
    setReading(id);
  };
  const keyClues = current.clues.filter((clue) => clue.key && opened.includes(clue.id)).length;
  const chooseFix = (index) => {
    setFix(index);
    setStage("verdict");
    const solved = accused === current.culprit;
    const bonus = opened.length <= 3 ? 2 : opened.length === 4 ? 1 : 0;
    const score = (solved ? 5 : 0) + (current.fixes[index].ok ? 3 : 0) + (solved ? bonus : 0);
    setBest({ ...best, [current.id]: Math.max(best[current.id] ?? 0, score) });
    museumStore.recordGame("ux-detective", score, 10);
    if (solved) museumStore.secret("case-solved");
  };
  const startCase = (index = caseIndex) => {
    setCaseIndex(index);
    setOpened([]);
    setReading(null);
    setStage("investigate");
    setAccused(null);
    setFix(null);
  };
  const clue = current.clues.find((item) => item.id === reading);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a case">
        {CASES.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className="lm-chip"
            aria-pressed={caseIndex === index}
            onClick={() => startCase(index)}
          >
            Case {index + 1}
            {best[item.id] !== undefined ? ` · ${best[item.id]}/10` : ""}
          </button>
        ))}
      </div>
      <div className="lm-plinth flex flex-col gap-6 p-4 sm:p-8">
        <div className="flex flex-col gap-2">
          <span className="lm-placard text-ink">Case file · {current.product} · fictional</span>
          <h2 className="lm-h2-case">{current.title}</h2>
          <p className="max-w-[40em] text-[17px]">{current.brief}</p>
        </div>
        {stage === "investigate" && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col gap-3">
              <span className="lm-placard">
                Evidence · {opened.length} of {MAX_CLUES} you can open
              </span>
              <div className="grid grid-cols-2 gap-2">
                {current.clues.map((item) => {
                  const isOpen = opened.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => open(item.id)}
                      disabled={!isOpen && opened.length >= MAX_CLUES}
                      aria-pressed={reading === item.id}
                      className={`lm-clue ${isOpen ? "open" : ""}`}
                    >
                      <Icon name={item.icon} size={18} className="flex-none" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                className="lm-btn lm-btn-primary self-start"
                disabled={opened.length === 0}
                onClick={() => setStage("accuse")}
              >
                I know what happened
                <Icon name="arrowRight" size={18} />
              </button>
              <span className="lm-caption">Fewer clues, more points — but don’t guess blind.</span>
            </div>
            <div className="lm-evidence" aria-live="polite">
              {clue ? (
                <div key={clue.id} className="lm-anim-drop flex flex-col gap-3">
                  <span className="lm-placard">{clue.label}</span>
                  {clue.body}
                </div>
              ) : (
                <p className="text-ink-soft">Open a piece of evidence to read it here.</p>
              )}
            </div>
          </div>
        )}
        {stage === "accuse" && (
          <div className="flex flex-col gap-4">
            <strong className="font-display text-2xl">
              Which principle explains what went wrong?
            </strong>
            <div className="grid gap-2 sm:grid-cols-2">
              {current.suspects.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  className="lm-chip min-h-[60px] justify-start text-left font-display text-lg font-bold"
                  aria-pressed={accused === slug}
                  onClick={() => setAccused(slug)}
                >
                  {exhibit(slug).name}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="lm-btn lm-btn-primary"
                disabled={!accused}
                onClick={() => setStage("fix")}
              >
                Accuse
                <Icon name="arrowRight" size={18} />
              </button>
              <button
                type="button"
                className="lm-btn lm-btn-quiet"
                onClick={() => setStage("investigate")}
              >
                Back to the evidence
              </button>
            </div>
          </div>
        )}
        {stage === "fix" && (
          <div className="flex flex-col gap-4">
            <strong className="font-display text-2xl">And the fix?</strong>
            <div className="flex flex-col gap-2">
              {current.fixes.map((item, index) => (
                <button
                  key={item.text}
                  type="button"
                  className="lm-fix"
                  onClick={() => chooseFix(index)}
                >
                  {item.text}
                </button>
              ))}
            </div>
          </div>
        )}
        {stage === "verdict" && fix !== null && accused && (
          <div className="flex flex-col gap-4">
            <Feedback
              tone={accused === current.culprit ? "correct" : "miss"}
              kicker="The cause"
              title={
                accused === current.culprit
                  ? `Correct — ${exhibit(current.culprit).name}`
                  : `Not ${exhibit(accused).name}. It was ${exhibit(current.culprit).name}.`
              }
            >
              {current.wrap}
            </Feedback>
            <Feedback
              tone={current.fixes[fix].ok ? "correct" : "miss"}
              kicker="The fix"
              title={current.fixes[fix].ok ? "That would work." : "That wouldn’t solve it."}
            >
              {current.fixes[fix].why}
              {!current.fixes[fix].ok && ` Better: ${current.fixes.find((item) => item.ok).text}`}
            </Feedback>
            <div className="lm-verdict-score">
              <strong className="font-display text-4xl">{best[current.id] ?? 0}/10</strong>
              <span className="text-[14px] text-ink-soft">
                Cause 5 · fix 3 · up to 2 for solving it with 3 clues or fewer. You opened{" "}
                {opened.length} ({keyClues} key).
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="lm-btn" onClick={() => startCase()}>
                <Icon name="rotateCcw" size={18} />
                Replay this case
              </button>
              {caseIndex + 1 < CASES.length ? (
                <button
                  type="button"
                  className="lm-btn lm-btn-primary"
                  onClick={() => startCase(caseIndex + 1)}
                >
                  Next case
                  <Icon name="arrowRight" size={18} />
                </button>
              ) : (
                <Link to={museum(current.culprit)} className="lm-btn lm-btn-primary">
                  Visit {exhibit(current.culprit).name}
                  <Icon name="arrowRight" size={18} />
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
