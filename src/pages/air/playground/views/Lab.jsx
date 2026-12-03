import { LAB_DEMOS } from "../../../../data/air/playground/content";
import { PLink } from "../components/ui";
import { BY_ID } from "../playgroundData";
import { useProgress } from "../state/playgroundStore";

export function Lab() {
  const progress = useProgress();
  return (
    <div className="ap-stack ap-gap22">
      <h1 className="ap-d ap-h1">The Lab</h1>
      <p className="ap-p">
        Experiments you run on yourself. Each is a demonstration of one person, one try. Finishing
        one earns 20 insight points.
      </p>
      <div className="ap-grid ap-min300">
        {LAB_DEMOS.map((d) => (
          <PLink key={d.k} className="ap-tile" to={d.id}>
            <span className="ap-row ap-between ap-gap8">
              <span className="ap-pl">{d.num}</span>
              <span className="ap-pl ink">{progress.done[d.k] ? "✓ Done" : "Playable"}</span>
            </span>
            <span className="ap-d ap-f24">{d.title}</span>
            <span className="ap-f14 ap-soft">{d.desc}</span>
            <span className="ap-pl">{BY_ID[d.id].n}</span>
          </PLink>
        ))}
      </div>
      <p className="ap-pl ap-plain">
        Six more experiments (attention, memory sequence, framing, primacy &amp; recency, peak-end,
        cognitive load, familiarity) are planned for the full build.
      </p>
    </div>
  );
}
