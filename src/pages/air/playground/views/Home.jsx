import { useRef } from "react";
import { CATEGORIES, CONCEPTS } from "../../../../data/air/playground/content";
import { HOME_TILES } from "../../../../data/air/playground/pages";
import { useRouter } from "../../../../app/router/useRouter";
import { Btn, Eyebrow, PLink } from "../components/ui";
import { LIBRARY_KEY, dayOfMonth, now, pg, randomInt, surpriseId } from "../playgroundData";
import { playgroundStore, setKept, useKept } from "../state/playgroundStore";

/** The 10-second pop-out challenge: find the one dot in a different colour. */
function PopOut() {
  const [pop, setPop] = useKept("pop", { ph: "idle" });
  const started = useRef(0);
  const start = () => {
    setPop({ ph: "on", t: randomInt(40) });
    started.current = now();
    requestAnimationFrame(() => document.querySelector(".ap-pdot")?.focus());
  };
  const pick = (i) => {
    if (pop.ph === "on" && i === pop.t)
      setPop({ ph: "done", ms: Math.round(now() - started.current) });
  };
  return (
    <div className="ap-bench">
      <div className="ap-row ap-between ap-gap8">
        <Eyebrow ink>Quick challenge · 10 seconds</Eyebrow>
        <Eyebrow>{pop.ph === "on" ? "Find it" : "Your demonstration"}</Eyebrow>
      </div>
      {pop.ph === "idle" && (
        <>
          <p className="ap-m0 ap-f16">One dot is a different colour. Find it as fast as you can.</p>
          <div>
            <Btn primary onClick={start}>
              Start
            </Btn>
          </div>
        </>
      )}
      {pop.ph === "on" && (
        <div className="ap-pop-grid">
          {Array.from({ length: 40 }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`ap-pdot ${i === pop.t ? "t" : ""}`}
              aria-label={`Dot ${i + 1}${i === pop.t ? ", the different one" : ""}`}
              onClick={() => pick(i)}
            />
          ))}
        </div>
      )}
      {pop.ph === "done" && (
        <>
          <div className="ap-d ap-f48">{pop.ms} ms</div>
          <p className="ap-m0 ap-soft ap-f15">
            Your demonstration, this try only. A single odd colour tends to pop out without
            searching dot by dot. That is preattentive processing.
          </p>
          <div className="ap-row ap-gap10">
            <Btn onClick={start}>Again</Btn>
            <PLink className="ap-q ap-inline" to="preatt">
              Why so fast? Open the exhibit
            </PLink>
          </div>
        </>
      )}
    </div>
  );
}

export function Home() {
  const { go } = useRouter();
  const daily = CONCEPTS[(dayOfMonth() * 7) % CONCEPTS.length];
  const openCategory = (i) => {
    setKept(LIBRARY_KEY, { filt: i, query: "" });
    go(pg("library"));
  };
  return (
    <div className="ap-stack ap-gap64">
      <section className="ap-grid ap-min420 ap-gap40 ap-center">
        <div className="ap-stack ap-gap18">
          <Eyebrow>Free · no sign-up</Eyebrow>
          <h1 className="ap-d ap-hero-h">
            Why do you click what you <span className="ap-hlw">click?</span>
          </h1>
          <p className="ap-d ap-sub">Your brain is designing your experience.</p>
          <p className="ap-p">
            Experiment with perception, memory, attention and decision-making. Feel each effect
            first, then learn its name, then keep it with quick spaced reviews.
          </p>
          <div className="ap-row ap-gap12">
            <PLink className="ap-btnp ap-inline" to={daily.id}>
              Today&apos;s experiment: {daily.n}
            </PLink>
            <Btn onClick={() => go(pg(surpriseId(playgroundStore.get())))}>Surprise me</Btn>
          </div>
        </div>
        <PopOut />
      </section>

      <section className="ap-stack ap-gap18">
        <h2 className="ap-d ap-h2">Explore by how your mind works</h2>
        <div className="ap-grid">
          {CATEGORIES.map((c, i) => (
            <button
              key={c.n}
              type="button"
              className="ap-tile"
              style={{ borderTop: `6px solid ${c.c}` }}
              onClick={() => openCategory(i)}
            >
              <span className="ap-pl">{CONCEPTS.filter((x) => x.cat === i).length} concepts</span>
              <span className="ap-d ap-f22">{c.n}</span>
              <span className="ap-f14 ap-soft">{c.ex}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="ap-grid ap-min300">
        {HOME_TILES.map(([to, label, title, text]) => (
          <PLink key={to} className="ap-tile" to={to}>
            <span className="ap-pl">{label}</span>
            <span className="ap-d ap-f26">{title}</span>
            <span className="ap-f15 ap-soft">{text}</span>
          </PLink>
        ))}
      </section>

      <section className="ap-card ap-how">
        <div className="ap-stack ap-gap6 ap-how-text">
          <Eyebrow ink>How this site works</Eyebrow>
          <p className="ap-m0 ap-soft">
            <strong>Feel it</strong> in an experiment, <strong>name it</strong> on its exhibit page,{" "}
            <strong>keep it</strong> by answering one question, which adds it to your Review Deck.
            No streaks, no leaderboards, nothing sent anywhere.
          </p>
        </div>
        <PLink className="ap-btn ap-inline" to="library">
          Browse all 24 concepts
        </PLink>
      </section>
    </div>
  );
}
