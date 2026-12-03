import { useState } from "react";
import { Link } from "../../../../components/Link";
import { H, REL, RELNAME, SOON } from "../../../../data/fire/lab/content";
import { HeuristicCard, HeuristicChip, SoonCard, Stage } from "../components/ui";
import { LESSONS, heuristic, lab } from "../labUtils";
import { MockHeading } from "../specimens/parts";
import { useLab } from "../state/LabContext";
import { Mystery } from "./Mystery";

const MISTAKES = [
  ["A Save button that gives no sign it worked", "01"],
  ["A dialog you can’t close", "03"],
  ["Delete next to Save, styled the same", "05"],
  ["“Error 0x13: invalid input”", "09"],
  ["Unlabelled icons in an app people open twice a year", "06"],
];

const GAMES = [
  [
    "spot",
    "Recognition",
    "Spot the Violation",
    "Inspect a checkout and a banking app. Find the problems, name the heuristic, ignore the decoys.",
  ],
  [
    "showdown",
    "Trade-offs",
    "Usability Showdown",
    "Two designs, one context. Pick the better one, and say why. Some rounds have no single winner.",
  ],
  [
    "drill",
    "Memory",
    "Recall Drill",
    "Name each heuristic from its handle, its example or its definition. Missed ones come back sooner.",
  ],
];

/** Drag to compare the same payment with and without feedback. */
function PaymentSlider() {
  const [cut, setCut] = useState(50);
  return (
    <Stage>
      <div className="hl-ba" style={{ "--cut": `${cut}%` }}>
        <div>
          <div className="hl-m">
            <div className="hl-m-pad hl-m-stack tight">
              <MockHeading>Checkout</MockHeading>
              <small>Total £42.50</small>
              <span className="hl-m-b wide">Pay £42.50</span>
              <small className="hl-ba-msg">You tapped Pay 5 seconds ago.</small>
            </div>
          </div>
        </div>
        <div className="hl-ba-after" aria-hidden="true">
          <div className="hl-m">
            <div className="hl-m-pad hl-m-stack tight">
              <MockHeading>Checkout</MockHeading>
              <small>Total £42.50</small>
              <span className="hl-m-b wide paid">✓ Paid</span>
              <small className="hl-ba-msg good">
                Order BC-2093 confirmed. Receipt sent to sam@example.com.
              </small>
            </div>
          </div>
        </div>
      </div>
      <label htmlFor="hl-ba-range" className="vh">
        Compare before and after
      </label>
      <input
        id="hl-ba-range"
        className="hl-range"
        type="range"
        min="0"
        max="100"
        value={cut}
        onChange={(event) => setCut(Number(event.target.value))}
      />
      <div className="hl-row apart">
        <span className="hl-caption">Before</span>
        <span className="hl-caption">After</span>
      </div>
    </Stage>
  );
}

export function LabHome() {
  const { state } = useLab();
  const next = LESSONS.find((id) => !state.practised[id]);

  return (
    <>
      <section className="wrap hl-hero hl-hero-grid">
        <div className="hl-stack">
          <p className="hl-placard">Nielsen’s 10 usability heuristics, by doing</p>
          <h1>Something feels wrong. Can you spot it?</h1>
          <p className="lede">
            Investigate interfaces, discover usability problems, and explore the principles behind
            experiences that just work.
          </p>
          <div className="hl-row">
            <Link to={lab(next || "01")} className="btn">
              {next && next !== "01" ? `Continue with ${next}` : "Start with Heuristic 01"}
            </Link>
            <Link to={lab("spot")} className="btn ghost">
              Spot the Violation
            </Link>
          </div>
          <p className="hl-caption">Free, no account. Progress stays in your browser.</p>
        </div>
        <Mystery />
      </section>

      <section className="wrap hl-sec">
        <div className="hl-sec-h">
          <h2>The 10 heuristics</h2>
          <Link to={lab("heuristics")} className="btn quiet">
            See all, with search
          </Link>
        </div>
        <div className="hl-grid">
          {H.map((item) => (
            <HeuristicCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="wrap hl-sec hl-two center">
        <div className="hl-stack">
          <p className="hl-placard">Good vs. bad · 01 Visibility of System Status</p>
          <h2>Same payment. Drag to see the difference.</h2>
          <p className="hl-soft hl-measure">
            On the left, you tapped Pay and nothing changed. On the right, the system tells you
            exactly what happened and where your receipt went.
          </p>
          <Link to={lab("01")} className="btn ghost hl-start">
            Learn heuristic 01
          </Link>
        </div>
        <PaymentSlider />
      </section>

      <section className="wrap hl-sec">
        <div className="hl-sec-h">
          <h2>Play</h2>
          <Link to={lab("play")} className="btn quiet">
            All games
          </Link>
        </div>
        <div className="hl-grid">
          {GAMES.map(([page, kicker, title, text]) => (
            <Link key={page} to={lab(page)} className="hl-card">
              <span className="hl-placard">{kicker}</span>
              <h3>{title}</h3>
              <p className="hl-soft">{text}</p>
            </Link>
          ))}
          {SOON.games.map(([title, text]) => (
            <SoonCard key={title} title={title}>
              <p className="hl-soft">{text}</p>
            </SoonCard>
          ))}
        </div>
      </section>

      <section className="wrap hl-sec hl-two">
        <div className="hl-stack">
          <h2>Common design mistakes</h2>
          <p className="hl-soft hl-measure">
            Five problems you’ll see this week, and the heuristic each one breaks.
          </p>
        </div>
        <ol className="hl-pinlist">
          {MISTAKES.map(([text, id]) => (
            <li key={text}>
              <span className="hl-stack tight">
                <span>{text}</span>
                <span>
                  <HeuristicChip id={id} />
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap hl-sec hl-two center">
        <div className="hl-stack">
          <p className="hl-placard">Heuristic map</p>
          <h2>Heuristics don’t always agree.</h2>
          <p className="hl-soft hl-measure">
            Some support each other. Some overlap. Some pull in opposite directions, and good design
            is choosing well between them.
          </p>
          <Link to={lab("map")} className="btn ghost hl-start">
            Explore the map
          </Link>
        </div>
        <div className="hl-stack">
          {REL.filter(([, , kind]) => kind !== "comp")
            .slice(0, 4)
            .map(([a, b, kind, text]) => (
              <div key={text} className="hl-card hl-rel">
                <span className={`hl-placard ${kind === "compete" ? "hot" : ""}`}>
                  {RELNAME[kind]}
                </span>
                <b>
                  {a} {heuristic(a).name} ↔ {b} {heuristic(b).name}
                </b>
                <span className="hl-soft">{text}</span>
              </div>
            ))}
        </div>
      </section>

      <section className="wrap hl-sec">
        <div className="hl-sec-h">
          <h2>Case studies</h2>
          <span className="hl-soon">Coming soon</span>
        </div>
        <div className="hl-grid">
          {SOON.cases.map(([title, kind, ids]) => (
            <SoonCard key={title} kicker={kind} title={title}>
              <span className="hl-caption">Heuristics {ids} · Coming soon</span>
            </SoonCard>
          ))}
        </div>
      </section>

      <section className="hl-cta">
        <div className="wrap hl-cta-in">
          <div className="hl-stack">
            <h2>Start investigating.</h2>
            <p>Ten heuristics, ten experiments. Each lesson takes about 6 minutes.</p>
          </div>
          <Link to={lab(next || "drill")} className="btn">
            {next ? `Open lesson ${next}` : "Review in the Recall Drill"}
          </Link>
        </div>
      </section>
    </>
  );
}
