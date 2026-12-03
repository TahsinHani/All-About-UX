import { PLink } from "../components/ui";
import { useProgress } from "../state/playgroundStore";

export function Games() {
  const progress = useProgress();
  return (
    <div className="ap-stack ap-gap22">
      <h1 className="ap-d ap-h1">Games</h1>
      <p className="ap-p">
        Retrieval practice in disguise. Every answer links back to the concept behind it.
      </p>
      <div className="ap-grid">
        <PLink className="ap-tile" to="mind-reader">
          <span className="ap-pl">
            {progress.mrBest ? `Best round: ${progress.mrBest} / 6` : "Playable"}
          </span>
          <span className="ap-d ap-f26">Mind Reader</span>
          <span className="ap-f14 ap-soft">
            Predict what most people would notice, remember or choose. 6 cards a round.
          </span>
        </PLink>
        <PLink className="ap-tile" to="decision-trap">
          <span className="ap-pl">{progress.dtDone ? "✓ Completed" : "Playable"}</span>
          <span className="ap-d ap-f26">The Decision Trap</span>
          <span className="ap-f14 ap-soft">
            Make four everyday interface choices, then spot the forces acting on you.
          </span>
        </PLink>
        <PLink className="ap-tile" to="cb">
          <span className="ap-pl">Practice via Lab 2</span>
          <span className="ap-d ap-f26">What Did You Miss?</span>
          <span className="ap-f14 ap-soft">
            Scene packs come in the full build; for now, play the flicker experiment.
          </span>
        </PLink>
        <div className="ap-tile locked">
          <span className="ap-pl">Release 2</span>
          <span className="ap-d ap-f26">Build a Better Experience</span>
          <span className="ap-f14 ap-soft">
            Fix a deliberately bad app, one psychological problem at a time.
          </span>
        </div>
      </div>
    </div>
  );
}
