import { MIND_READER } from "../../../../data/air/playground/content";
import { BackLink, Btn, Eyebrow, PLink } from "../components/ui";
import { BY_ID, shuffle } from "../playgroundData";
import { playgroundStore, useKept } from "../state/playgroundStore";

const deal = () => ({
  ph: "play",
  deck: shuffle(MIND_READER.map((_, i) => i)).slice(0, 6),
  i: 0,
  pick: null,
  score: 0,
  ord: shuffle([0, 1, 2]),
});

export function MindReader() {
  const [m, setM] = useKept("mind-reader", { ph: "intro" });
  let body = null;

  if (m.ph === "intro")
    body = (
      <div className="ap-card">
        <p className="ap-m0 ap-f17">
          Each card describes a real interface moment. Predict what <em>most people</em> would do.
          Then see the principle at work and how strong its evidence is. +5 IP per correct
          prediction.
        </p>
        <div>
          <Btn primary onClick={() => setM(deal())}>
            Deal 6 cards
          </Btn>
        </div>
      </div>
    );

  if (m.ph === "play") {
    const card = MIND_READER[m.deck[m.i]];
    const pick = (oi) => {
      if (m.pick !== null) return;
      const right = oi === card.r;
      setM({ ...m, pick: oi, score: m.score + (right ? 1 : 0) });
      if (right) playgroundStore.addIP(5);
    };
    const next = () => {
      if (m.i + 1 >= 6) {
        setM({ ...m, ph: "done" });
        playgroundStore.mindReaderRound(m.score);
      } else setM({ ...m, i: m.i + 1, pick: null, ord: shuffle([0, 1, 2]) });
    };
    body = (
      <>
        <div className="ap-row ap-between">
          <Eyebrow ink>Card {m.i + 1} of 6</Eyebrow>
          <Eyebrow>Score {m.score}</Eyebrow>
        </div>
        <div className="ap-card ap-gap14">
          <p className="ap-d ap-f24 ap-lh125">{card.t}</p>
          {m.ord.map((oi) => (
            <button
              key={oi}
              type="button"
              className={`ap-opt ${m.pick !== null && oi === card.r ? "right" : ""} ${m.pick === oi && oi !== card.r ? "on" : ""}`}
              disabled={m.pick !== null}
              onClick={() => pick(oi)}
            >
              {card.o[oi]}
            </button>
          ))}
          {m.pick !== null && (
            <div role="status" className="ap-stack ap-gap10 ap-verdict">
              <Eyebrow ink>
                {m.pick === card.r
                  ? "You read the crowd · +5 IP"
                  : "Most people would do otherwise"}
              </Eyebrow>
              <p className="ap-m0">{card.w}</p>
              <div className="ap-row ap-gap10">
                <Btn primary onClick={next}>
                  {m.i + 1 >= 6 ? "See score" : "Next card"}
                </Btn>
                <PLink className="ap-q ap-inline" to={card.c}>
                  Open the exhibit: {BY_ID[card.c].n}
                </PLink>
              </div>
            </div>
          )}
        </div>
      </>
    );
  }

  if (m.ph === "done")
    body = (
      <div className="ap-card">
        <div className="ap-d ap-f48">{m.score} / 6</div>
        <p className="ap-m0">
          {m.score >= 4
            ? "Strong intuition. Each card linked to an exhibit; the evidence label tells you how far to trust the pattern."
            : "Intuition about other people is hard. Open the exhibits behind the cards you missed, then deal again."}
        </p>
        <div>
          <Btn primary onClick={() => setM(deal())}>
            Deal a new round
          </Btn>
        </div>
      </div>
    );

  return (
    <div className="ap-stack ap-gap20 ap-max820">
      <BackLink to="games">Games</BackLink>
      <h1 className="ap-d ap-h1">Mind Reader</h1>
      {body}
    </div>
  );
}
