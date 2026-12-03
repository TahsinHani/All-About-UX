import { ESSENTIALS, PRINCIPLES } from "../../../../data/life/wcag/content";
import { Lvl, NextStep, PChip, WLink } from "../components/ui";
import { say, useFocusNext, useKept } from "../state/wcagStore";
import { BY_ID, CRITERIA, shuffle } from "../wcagData";

/** The live flashcard on the home page: starts on 2.4.7, "Try another" picks an essential. */
function HomeCard() {
  const [card, setCard] = useKept("home-card", { id: "2.4.7", flip: false });
  const focusNext = useFocusNext();
  const c = BY_ID[card.id];
  const flip = () => {
    setCard({ ...card, flip: true });
    say(`${c.id} is ${c.t}, level ${c.l}.`);
    focusNext("#wp-hc-next");
  };
  const another = () => {
    setCard({ id: shuffle(ESSENTIALS)[0], flip: false });
    focusNext("#wp-hc-flip");
  };
  return (
    <>
      <div className={`wp-fc ${card.flip ? "flip" : ""}`}>
        <div className="wp-fc-in">
          <div className="wp-fc-face" inert={card.flip}>
            <div className="wp-fc-top">
              <span>
                <PChip p={c.p} />
              </span>
              <span>Can you name it?</span>
            </div>
            <div className="big">{c.id}</div>
            <p className="wp-small">
              Which success criterion is this? Think of an answer, then flip the card.
            </p>
          </div>
          <div className="wp-fc-face wp-fc-back" inert={!card.flip}>
            <div className="wp-fc-top">
              <span className="wp-mono">{c.id}</span>
              <span>
                <Lvl level={c.l} />
              </span>
            </div>
            <div className="ttl wp-ttl-gap">{c.t}</div>
            <p className="wp-small">{c.s}</p>
          </div>
        </div>
      </div>
      <div className="wp-btns center">
        {card.flip ? (
          <>
            <button className="wp-btn" type="button" id="wp-hc-next" onClick={another}>
              Try another
            </button>
            <WLink className="wp-btn sec" to="flashcards">
              Study the essentials
            </WLink>
          </>
        ) : (
          <button className="wp-btn" type="button" id="wp-hc-flip" onClick={flip}>
            Show answer
          </button>
        )}
      </div>
    </>
  );
}

export function Home() {
  return (
    <>
      <div className="wp-hero-band">
        <div className="wrap wp-hero">
          <div>
            <h1 tabIndex={-1}>Can everyone use this website?</h1>
            <p className="wp-lead wp-mt14">
              Explore the world of digital accessibility. Experience common barriers, test inclusive
              solutions, and discover how small design decisions can make the web better for
              everyone.
            </p>
            <p>
              New to accessibility? Start with a short guided path. No account, no jargon you can’t
              look up.
            </p>
            <div className="wp-btns">
              <WLink className="wp-btn" to="start">
                Start here — about 15 minutes
              </WLink>
              <WLink className="wp-btn sec" to="play">
                I know the basics: play
              </WLink>
            </div>
          </div>
          <div>
            <h2 className="wp-card-try">Try a flashcard</h2>
            <HomeCard />
          </div>
        </div>
      </div>

      <div className="wrap wp-band wp-pb24">
        <NextStep />
      </div>

      <div className="wrap wp-band wp-pt24">
        <h2>Three ways to learn</h2>
        <div className="wp-cols c3 wp-mt18">
          <article className="wp-card link">
            <h3>
              <WLink className="cover" to="learn">
                Learn
              </WLink>
            </h3>
            <p>See how WCAG is organised, in plain language.</p>
          </article>
          <article className="wp-card link">
            <h3>
              <WLink className="cover" to="practise">
                Practise
              </WLink>
            </h3>
            <p>Feel a barrier, then fix it yourself.</p>
          </article>
          <article className="wp-card link">
            <h3>
              <WLink className="cover" to="play">
                Play
              </WLink>
            </h3>
            <p>Short games that help you remember.</p>
          </article>
        </div>
      </div>

      <div className="wp-band alt">
        <div className="wrap">
          <h2>The four principles: POUR</h2>
          <p className="wp-lead">
            Every rule in WCAG belongs to one of four principles. The first number tells you which.
          </p>
          <div className="wp-cols c4 wp-mt20">
            {Object.entries(PRINCIPLES).map(([d, [, t, q, col]]) => (
              <div key={d} className="wp-card" style={{ borderTop: `8px solid var(${col})` }}>
                <p className="wp-pour-n">{d}.x.x</p>
                <h3>{t}</h3>
                <p>{q}</p>
                <p className="wp-small wp-muted">
                  {CRITERIA.filter((c) => c.p === d).length} success criteria
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
