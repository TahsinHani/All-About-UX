import { PRINCIPLES } from "../../../../data/life/wcag/content";
import {
  DeckSeg,
  HowTo,
  Lvl,
  MTag,
  MasteryBlock,
  PChip,
  PageHead,
  Seg,
  Tag,
  WLink,
} from "../components/ui";
import { learningStore, say, useFocusNext, useKept } from "../state/wcagStore";
import { BY_ID, deckPool, understandingUrl } from "../wcagData";
import { DECK_KEY, FLASHCARDS_KEY, newFlashcards } from "./sessions";

const PRIN_LETTERS = [["", "All"], ...Object.entries(PRINCIPLES).map(([d, [, t]]) => [d, t[0], t])];

export function Flashcards() {
  const [deck, setDeck] = useKept(DECK_KEY, "ess");
  const [fc, setFc] = useKept(FLASHCARDS_KEY, () => newFlashcards({}, deck));
  const focusNext = useFocusNext();
  const done = fc.i >= fc.q.length;
  const c = done ? null : BY_ID[fc.q[fc.i]];

  const flip = () => {
    setFc({ ...fc, flip: true });
    say(`${c.id}, ${c.t}, level ${c.l}. ${c.s}`);
    focusNext("#wp-fc-yes");
  };
  const answer = (ok) => {
    learningStore.grade(c.id, ok);
    const q = !ok && !fc.q.slice(fc.i + 1).includes(c.id) ? [...fc.q, c.id] : fc.q;
    const next = {
      ...fc,
      q,
      i: fc.i + 1,
      flip: false,
      known: fc.known + (ok ? 1 : 0),
      missed: fc.missed + (ok ? 0 : 1),
    };
    setFc(next);
    say(ok ? "Marked as known." : "It will come back later in this session.");
    focusNext(next.i < next.q.length ? "#wp-fc-flip" : "#wp-fc-end");
  };

  return (
    <div className="wrap">
      <PageHead title="Flashcards" crumbs="Flashcards">
        <p className="wp-lead">
          Recall the criterion, flip the card, and be honest. Cards you miss come back in this
          session; cards you know come back after a few days, then a week.
        </p>
      </PageHead>
      <HowTo id="wp-ht-fc">
        <li>Read the front of the card and try to remember the answer.</li>
        <li>
          Select <b>Show answer</b>.
        </li>
        <li>
          Be honest: choose <b>Knew it</b> or <b>Didn’t know it</b>. Missed cards come back sooner.
        </li>
      </HowTo>
      <div className="wp-seg-row">
        <fieldset>
          <legend>Show me</legend>
          <Seg
            name="wp-fcm"
            options={[
              ["num", "Number → name"],
              ["name", "Name → number"],
            ]}
            value={fc.mode}
            onChange={(mode) => setFc({ ...fc, mode })}
          />
        </fieldset>
        <fieldset>
          <legend>Deck</legend>
          <DeckSeg
            name="wp-fcd"
            deck={deck}
            onChange={(d) => {
              setDeck(d);
              setFc(newFlashcards(fc, d));
            }}
          />
        </fieldset>
        <fieldset>
          <legend>Principle</legend>
          <Seg
            name="wp-fcp"
            options={PRIN_LETTERS}
            titles={PRIN_LETTERS.map(([, , t]) => t)}
            value={fc.prin}
            onChange={(prin) => setFc(newFlashcards({ ...fc, prin }, deck))}
          />
        </fieldset>
      </div>

      <div className="wp-mt20">
        {done ? (
          <div className="wp-qcard end wp-max620 wp-mx-auto">
            <Tag kind="pass">Session complete</Tag>
            <h2 id="wp-fc-end" tabIndex={-1} className="wp-mt10">
              Nice work — {fc.known} known, {fc.missed} to review
            </h2>
            <p>
              Missed cards come back first next time. Known cards return after a day, then 3 days,
              then a week. A card counts as <b>remembered</b> once you’ve known it on three separate
              reviews — that’s what makes it stick.
            </p>
            <div className="wp-end-mastery">
              <MasteryBlock list={deckPool(deck).filter((x) => !fc.prin || x.p === fc.prin)} />
            </div>
            <div className="wp-btns center">
              <button
                className="wp-btn"
                type="button"
                onClick={() => {
                  setFc(newFlashcards(fc, deck));
                  focusNext("#wp-fc-flip");
                }}
              >
                Next set of cards
              </button>
              <WLink className="wp-btn sec" to="name-it">
                Test yourself: Name that criterion
              </WLink>
            </div>
          </div>
        ) : (
          <>
            <p className="wp-fc-count">
              Card {fc.i + 1} of {fc.q.length}
              {fc.extra ? " · extra practice (nothing due)" : ""} · <MTag id={c.id} />
            </p>
            <div className={`wp-fc wp-mt12 ${fc.flip ? "flip" : ""}`}>
              <div className="wp-fc-in">
                <div className="wp-fc-face" inert={fc.flip}>
                  <div className="wp-fc-top">
                    <span>
                      <PChip p={c.p} />
                    </span>
                    <span>Guideline {c.g}</span>
                  </div>
                  {fc.mode === "num" ? (
                    <>
                      <div className="big">{c.id}</div>
                      <p className="wp-muted wp-small">Which success criterion is this?</p>
                    </>
                  ) : (
                    <>
                      <div className="ttl">{c.t}</div>
                      <p className="wp-muted wp-small">What’s its number and level?</p>
                    </>
                  )}
                </div>
                <div className="wp-fc-face wp-fc-back" inert={!fc.flip}>
                  <div className="wp-fc-top">
                    <span className="wp-mono wp-fc-id">{c.id}</span>
                    <span>
                      <Lvl level={c.l} /> <span className="wp-small">since WCAG {c.v}</span>
                    </span>
                  </div>
                  <div className="ttl wp-ttl-gap2">{c.t}</div>
                  <p className="wp-small">{c.s}</p>
                  <p className="wp-small wp-mt-auto">
                    <a href={understandingUrl(c)}>Understanding {c.id} (W3C)</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="wp-btns center wp-mt22">
              {fc.flip ? (
                <>
                  <button className="wp-btn sec" type="button" onClick={() => answer(false)}>
                    ✕ Didn’t know it
                  </button>
                  <button
                    className="wp-btn"
                    type="button"
                    id="wp-fc-yes"
                    onClick={() => answer(true)}
                  >
                    ✓ Knew it
                  </button>
                </>
              ) : (
                <button className="wp-btn" type="button" id="wp-fc-flip" onClick={flip}>
                  Show answer
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
