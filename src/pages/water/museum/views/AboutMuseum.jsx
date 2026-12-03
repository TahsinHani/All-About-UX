// Sources, how the museum treats evidence, the visitor's achievements, and forgetting progress.
import { useState } from "react";
import { EXHIBITS } from "../../../../data/water/museum/exhibits";
import { FLAGSHIPS } from "../museumData";
import { ACHIEVEMENTS } from "../state/achievements";
import { museumStore, useMuseum } from "../state/museumStore";

function ForgetProgress() {
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);
  if (cleared) {
    return (
      <p role="status" className="font-semibold">
        Progress cleared. UX Laws has forgotten you were here.
      </p>
    );
  }
  if (confirming) {
    return (
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Confirm forgetting progress"
      >
        <span className="text-[15px] font-semibold">
          Clear visits, experiments, scores and achievements?
        </span>
        <button
          type="button"
          className="lm-btn lm-btn-ink lm-btn-s"
          onClick={() => {
            museumStore.reset();
            setCleared(true);
          }}
        >
          Yes, forget it
        </button>
        <button
          type="button"
          className="lm-btn lm-btn-quiet lm-btn-s"
          onClick={() => setConfirming(false)}
        >
          Cancel
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      id="lm-forget"
      className="lm-btn self-start"
      onClick={() => setConfirming(true)}
    >
      Forget my UX Laws progress
    </button>
  );
}

export function AboutMuseum() {
  const visit = useMuseum();
  const earned = ACHIEVEMENTS.filter((item) => visit.achievements.includes(item.id));
  const stats = [
    ["Exhibits visited", `${visit.visited.length} / ${EXHIBITS.length}`],
    ["Experiments done", `${visit.experiments.length} / ${FLAGSHIPS.length}`],
    ["Achievements", `${earned.length} / ${ACHIEVEMENTS.length}`],
    ["Saved exhibits", String(visit.bookmarks.length)],
  ];
  return (
    <div className="lm-wrap flex flex-col gap-14 pb-20 pt-10">
      <div className="flex flex-col gap-3">
        <span className="lm-placard">About UX Laws</span>
        <h1 className="lm-h1-page">Sources &amp; your visit</h1>
      </div>

      <section className="grid gap-6 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="lm-stat">
            <span className="lm-placard">{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="lm-h2">Achievements</h2>
        <ul className="lm-achievements">
          {ACHIEVEMENTS.map((item) => {
            const got = visit.achievements.includes(item.id);
            return (
              <li key={item.id} className={got ? "earned" : ""}>
                <strong className="font-display text-lg">
                  {got ? item.title : "Not yet found"}
                </strong>
                <span className={`text-[14px] ${got ? "" : "text-ink-soft"}`}>
                  {got ? item.detail : (item.hint ?? item.detail)}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="lm-h2">How we treat evidence</h2>
          <p className="text-[17px] leading-relaxed">
            Every exhibit says what <em>kind</em> of claim it is — a law, a principle, an effect, a
            Gestalt principle, a heuristic, a theory or a technique — and how strong the evidence
            is: <strong>well-replicated</strong>, <strong>with caveats</strong>,{" "}
            <strong>contested</strong> or <strong>convention</strong>. Where a concept is often
            misquoted (Miller’s “seven”, the exact 400 ms of the Doherty Threshold), the exhibit
            says so.
          </p>
          <p className="text-[17px] leading-relaxed">
            Experiments here are <strong>informal demonstrations</strong>: a few taps on your own
            device. They’re for feeling an idea, not for measuring it. Each exhibit’s fine print
            lists its sources. Recommended starting points: Nielsen Norman Group, Laws of UX by Jon
            Yablonski, the Interaction Design Foundation, and the original papers cited on each
            page.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="lm-h2">Your data</h2>
          <p className="text-[17px] leading-relaxed">
            There’s no account and nothing is sent anywhere. What you’ve visited, finished, scored
            and saved in UX Laws is kept only in this browser’s local storage, separately from your
            Water fragments, so it won’t follow you to another device. Clearing site data removes
            it.
          </p>
          <ForgetProgress />
        </div>
      </section>
    </div>
  );
}
