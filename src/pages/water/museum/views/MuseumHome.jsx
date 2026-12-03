// The museum's front door: a quick toolbar experiment, featured exhibits, the games, a pair of
// laws that disagree, and the whole collection by category.
import { useRef, useState } from "react";
import { Link } from "../../../../components/Link";
import { CONNECTIONS } from "../../../../data/water/museum/connections";
import { EXHIBITS } from "../../../../data/water/museum/exhibits";
import { WINGS, WING_ORDER } from "../../../../data/water/museum/wings";
import { TapButton } from "../components/TapButton";
import { now } from "../components/clock";
import { Icon } from "../components/icons";
import { ExhibitCard, INFORMAL, SurpriseButton, WingDot } from "../components/ui";
import { EXHIBITS_BY_WING, FLAGSHIPS, exhibit, exhibitLabel, shuffle } from "../museumData";
import { museum } from "../museumPaths";
import { useMuseum } from "../state/museumStore";

const FEATURED = [
  "hicks-law",
  "fitts-law",
  "peak-end-rule",
  "von-restorff-effect",
  "zeigarnik-effect",
  "gestalt-principles",
];

const BUSY_TOOLBAR = [
  "Bold",
  "Italic",
  "Underline",
  "Strike",
  "Link",
  "Image",
  "Table",
  "Undo",
  "Redo",
  "Print",
  "Share",
  "Export",
  "Comment",
  "Highlight",
  "Align",
  "Indent",
  "Spelling",
  "Zoom",
  "History",
  "Save",
];
const CALM_TOOLBAR = ["Undo", "Share", "Export", "Save"];

const ROUND_LABELS = { round1: "Round 1 of 2", round2: "Round 2 of 2", reveal: "Result" };

/** Exhibit 00: find Save in a 20-button toolbar, then in a 4-button one. */
function ToolbarTeaser() {
  const [phase, setPhase] = useState("intro"); // intro → round1 → round2 → reveal
  const [buttons, setButtons] = useState([]);
  const [times, setTimes] = useState([]); // seconds per round
  const [misses, setMisses] = useState(0);
  const startedAt = useRef(0);

  const startRound = (round) => {
    setButtons(shuffle(round === "round1" ? BUSY_TOOLBAR : CALM_TOOLBAR));
    setPhase(round);
    setMisses(0);
    startedAt.current = now();
  };

  const tap = (label) => {
    if (label !== "Save") {
      setMisses((count) => count + 1);
      return;
    }
    setTimes((list) => [...list, (now() - startedAt.current) / 1000]);
    if (phase === "round1") startRound("round2");
    else setPhase("reveal");
  };

  return (
    <div className="lm-plinth flex flex-col">
      <div className="lm-frame-bar">
        <span className="lm-placard text-ink">Exhibit 00 · Try it</span>
        <span className="lm-placard">{ROUND_LABELS[phase] ?? "Ready"}</span>
      </div>
      <div className="lm-stage flex min-h-[380px] flex-col gap-5 p-5 sm:p-7">
        {phase === "intro" && (
          <div className="flex flex-1 flex-col items-start justify-center gap-4">
            <strong className="font-display text-[clamp(28px,3.4vw,38px)] leading-[1.04] tracking-tight">
              Find the Save button.
              <br />
              As fast as you can.
            </strong>
            <p className="text-ink-soft">
              Two toolbars, one task. We’ll time you, informally and just for fun.
            </p>
            <button
              type="button"
              className="lm-btn lm-btn-primary lm-btn-l"
              onClick={() => {
                setTimes([]);
                startRound("round1");
              }}
            >
              Start
            </button>
          </div>
        )}
        {(phase === "round1" || phase === "round2") && (
          <>
            <p className="text-[16px]">
              <strong>Tap “Save”.</strong>{" "}
              {misses ? `${misses} wrong ${misses === 1 ? "tap" : "taps"} so far.` : ""}
            </p>
            <div key={phase} className="lm-toolbar">
              {buttons.map((label) => (
                <TapButton key={label} onTap={() => tap(label)}>
                  {label}
                </TapButton>
              ))}
            </div>
            <div className="lm-toolbar-page" aria-hidden="true" />
          </>
        )}
        {phase === "reveal" && (
          <div className="lm-anim-drop flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="lm-score">
                <span className="lm-placard">20 buttons</span>
                <strong>{times[0]?.toFixed(2)}s</strong>
              </div>
              <div className="lm-score signal">
                <span className="lm-placard">4 buttons</span>
                <strong>{times[1]?.toFixed(2)}s</strong>
              </div>
            </div>
            <strong className="font-display text-[clamp(24px,3vw,30px)] leading-[1.08]">
              That difference has a name.
              <br />
              Actually, it has several.
            </strong>
            <p className="text-[15px] text-ink-soft">
              Searching gets slower with every extra thing on screen. Visual hierarchy, cognitive
              load and Hick’s Law each explain part of what you just felt.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link to={museum("hicks-law")} className="lm-btn lm-btn-ink">
                Visit Hick’s Law
              </Link>
              <button
                type="button"
                className="lm-btn lm-btn-quiet"
                onClick={() => {
                  setTimes([]);
                  setPhase("intro");
                }}
              >
                Try again
              </button>
            </div>
            <p className="lm-caption">{INFORMAL}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const RIVALS = CONNECTIONS.filter((link) => link.type === "competing");

/** Two laws that pull in opposite directions; "Another pair" cycles through them. */
function RivalPair() {
  const [index, setIndex] = useState(0);
  const pair = RIVALS[index % RIVALS.length];
  return (
    <section className="lm-wrap flex flex-col gap-6 py-16 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-2">
          <span className="lm-placard">Laws that disagree</span>
          <h2 className="lm-h1-section">Both right. Pulling apart.</h2>
        </div>
        <button type="button" className="lm-btn lm-btn-s" onClick={() => setIndex(index + 1)}>
          <Icon name="shuffle" size={16} />
          Another pair
        </button>
      </div>
      <div key={index} className="lm-anim-drop lm-rivals">
        {[exhibit(pair.a), exhibit(pair.b)].map((item) => (
          <Link key={item.slug} to={museum(item.slug)} className="lm-rival">
            <span className="lm-placard">{exhibitLabel(item)}</span>
            <strong className="font-display text-[clamp(26px,3vw,34px)] leading-[1.05] tracking-tight">
              {item.hook}
            </strong>
            <span className="flex items-center gap-2 text-[15px] text-ink-soft">
              <WingDot wing={item.wing} />
              {item.name}
            </span>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[40em] text-[17px]">{pair.note}</p>
        <Link to={museum("map")} className="lm-link font-semibold">
          See how all the laws connect
        </Link>
      </div>
    </section>
  );
}

export function MuseumHome() {
  const { visited, experiments, achievements } = useMuseum();
  return (
    <>
      <section className="lm-wrap lm-home-hero">
        <div className="flex flex-col gap-6">
          <span className="lm-placard">Water · the curious side of UX laws</span>
          <h1 className="lm-h1-hero">
            Don’t learn UX laws. <span className="lm-highlight">Experience</span> them.
          </h1>
          <p className="max-w-[30em] text-[clamp(17px,1.6vw,19px)] leading-relaxed text-ink-soft">
            An interactive collection of UX laws, psychology, and the little things that shape how
            we experience digital products. Touch everything.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={museum("collection")} className="lm-btn lm-btn-ink lm-btn-l">
              Explore UX laws
            </Link>
            <SurpriseButton className="lm-btn lm-btn-l" />
          </div>
        </div>
        <ToolbarTeaser />
      </section>

      <section className="lm-rule-top">
        <div className="lm-wrap flex flex-col gap-8 py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="lm-h1-section">Pick a door.</h2>
            <Link to={museum("collection")} className="lm-link font-semibold">
              All {EXHIBITS.length} exhibits
            </Link>
          </div>
          <div className="lm-card-grid">
            {FEATURED.map((slug) => (
              <ExhibitCard key={slug} item={exhibit(slug)} seen={visited.includes(slug)} />
            ))}
          </div>
        </div>
      </section>

      <section className="lm-band">
        <div className="lm-wrap grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <span className="lm-placard">Play · four games</span>
            <h2 className="lm-h1-section">Something here will make users fail.</h2>
            <p className="max-w-[32em] text-[17px] leading-relaxed text-ink-soft">
              Spot hidden mistakes, pick the better design, match laws to real situations, or solve
              a UX mystery.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={museum("play", "spot-the-mistake")}
                className="lm-btn lm-btn-primary lm-btn-l"
              >
                Play Spot the Mistake
              </Link>
              <Link to={museum("play")} className="lm-btn lm-btn-l">
                All games
                <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          </div>
          <Link
            to={museum("play", "spot-the-mistake")}
            className="lm-teaser-dialog"
            aria-label="Play Spot the UX Mistake: a delete dialog with a hidden problem"
          >
            <div className="flex items-start justify-between">
              <strong className="font-display text-lg">Delete project?</strong>
              <span className="text-[10px]">×</span>
            </div>
            <p className="mt-2 text-[14px] text-[#555]">This can’t be undone.</p>
            <div className="mt-4 flex justify-end gap-2">
              <span className="bg-[#B83232] px-4 py-2.5 text-[14px] text-white">Delete</span>
              <span className="border border-[#ccc] px-4 py-2.5 text-[14px] text-[#666]">
                Cancel
              </span>
            </div>
            <span className="mt-4 block text-[12px] text-[#666]">Spot what’s wrong →</span>
          </Link>
        </div>
      </section>

      <RivalPair />

      <section className="lm-rule-top">
        <div className="lm-wrap flex flex-col gap-4 py-16">
          <h2 className="lm-h2">The whole collection, by category</h2>
          <ul className="lm-wing-list">
            {WING_ORDER.map((wing) => {
              const items = EXHIBITS_BY_WING[wing];
              return (
                <li key={wing}>
                  <Link to={museum("collection", wing)}>
                    <span className="flex items-center gap-3 font-display text-xl font-bold">
                      <WingDot wing={wing} />
                      {WINGS[wing].label}
                    </span>
                    <span className="text-[15px] text-ink-soft">
                      {items
                        .slice(0, 4)
                        .map((item) => item.name)
                        .join(" · ")}
                      {items.length > 4 ? " …" : ""}
                    </span>
                    <span className="lm-placard">
                      {items.length} exhibits · {WINGS[wing].story}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {(visited.length > 0 || experiments.length > 0) && (
        <section className="lm-rule-top">
          <div className="lm-wrap flex flex-wrap items-center justify-between gap-4 py-10">
            <p className="text-[17px]">
              <strong>Your visit so far:</strong> {visited.length} exhibits seen ·{" "}
              {experiments.length} of {FLAGSHIPS.length} experiments done · {achievements.length}{" "}
              achievements.
            </p>
            <Link to={museum("about")} className="lm-link font-semibold">
              See your discoveries
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
