import { Link } from "../../../../components/Link";
import { CATEGORIES, CONCEPTS } from "../../../../data/air/playground/content";
import { useRouter } from "../../../../app/router/useRouter";
import { Btn, Dot, Eyebrow, PLink } from "../components/ui";
import { DEMOS } from "../demos";
import { BY_ID, pg, rot, stateOf, surpriseId } from "../playgroundData";
import { playgroundStore, useProgress } from "../state/playgroundStore";

/** "Lock it in": one question, answered once. Right adds the concept to the Review Deck. */
function LockItIn({ c, order }) {
  const progress = useProgress();
  const pick = progress.ans[c.id];
  const answered = pick !== undefined;
  return (
    <section className="ap-stack ap-gap14">
      <h2 className="ap-d ap-h2">Lock it in</h2>
      <p className="ap-p">
        Answer from memory. A correct answer adds {c.n} to your Review Deck (+10 IP).
      </p>
      <fieldset className="ap-card ap-max760 ap-fieldset">
        <legend>{c.q[0]}</legend>
        {order.map((oi) => {
          const cls = [
            answered && oi === 0 ? "right" : "",
            pick === oi && oi !== 0 ? "on" : "",
            answered && oi !== 0 && pick !== oi ? "dim" : "",
          ].join(" ");
          return (
            <button
              key={oi}
              type="button"
              className={`ap-opt ${cls}`}
              aria-pressed={pick === oi}
              disabled={answered}
              onClick={() => playgroundStore.answer(c.id, oi)}
            >
              {c.q[oi + 1]}
            </button>
          );
        })}
        {answered && (
          <p role="status" className="ap-m0">
            <strong>{pick === 0 ? "Right. +10 IP" : "Not quite."}</strong> {c.why}
            {pick !== 0
              ? " The next reviews will bring it back once you get it right — try it from the Review Deck later."
              : ""}
          </p>
        )}
      </fieldset>
    </section>
  );
}

export function Exhibit({ id }) {
  const { go } = useRouter();
  const progress = useProgress();
  const ci = CONCEPTS.findIndex((x) => x.id === id);
  const c = BY_ID[id];
  const prev = CONCEPTS[(ci + CONCEPTS.length - 1) % CONCEPTS.length];
  const next = CONCEPTS[(ci + 1) % CONCEPTS.length];
  const Demo = c.demo ? DEMOS[c.demo] : null;
  const bookmarked = !!progress.bm[c.id];
  const surprise = () => go(pg(surpriseId(playgroundStore.get())));

  return (
    <article className="ap-stack ap-gap44">
      <section className="ap-stack ap-gap14">
        <div className="ap-row ap-between ap-gap8">
          <PLink className="ap-q ap-inline" to="library">
            ← Library
          </PLink>
          <button
            type="button"
            className="ap-chip"
            aria-pressed={bookmarked}
            onClick={() => playgroundStore.toggleBookmark(c.id)}
          >
            {bookmarked ? "★ Bookmarked" : "☆ Bookmark"}
          </button>
        </div>
        <div className="ap-pl ap-row ap-gap8">
          <Dot cat={c.cat} />
          {CATEGORIES[c.cat].n} · {c.type} · {c.pl}
        </div>
        <h1 className="ap-d ap-exhibit-h">{c.n}</h1>
        <div className="ap-row ap-gap8">
          <span className="ap-badge inv">{c.type}</span>
          <span className="ap-badge">{c.ev}</span>
          <span className="ap-pl ap-ml6">{stateOf(progress, c.id)}</span>
          <span className="ap-f13 ap-soft ap-ml6">◌ Sources pending verification</span>
        </div>
        <p className="ap-hook">{c.hook}</p>
      </section>

      <section className="ap-stack ap-gap10">
        <div className="ap-row ap-between ap-gap8">
          <h2 className="ap-d ap-h2">Try it</h2>
          <div className="ap-pl">Informal demonstration · nothing leaves this browser</div>
        </div>
        {Demo ? (
          <div className="ap-bench" id="ap-demo">
            <Demo />
          </div>
        ) : (
          <div className="ap-bench">
            <div className="ap-card ap-max580">
              <Eyebrow ink>Mini-demo in production</Eyebrow>
              <p className="ap-m0 ap-soft">{c.plan || ""}</p>
              <p className="ap-m0 ap-f14 ap-muted">
                Six experiments are playable in this prototype. Read on, answer the question below,
                or open a playable one.
              </p>
              <div>
                <PLink className="ap-btn ap-inline" to="lab">
                  Go to the Lab
                </PLink>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="ap-grid ap-min340 ap-gap20">
        <div className="ap-card" style={{ borderTop: `4px solid ${CATEGORIES[c.cat].c}` }}>
          <Eyebrow ink>Definition</Eyebrow>
          <p className="ap-m0 ap-f18 ap-lh15">{c.def}</p>
        </div>
        <div className="ap-card lit">
          <Eyebrow>Takeaway</Eyebrow>
          <p className="ap-d ap-take">{c.take}</p>
        </div>
      </section>

      <section className="ap-grid ap-min300 ap-gap20">
        <div className="ap-card">
          <Eyebrow ink>In interfaces</Eyebrow>
          <p className="ap-m0 ap-soft">{c.ux}</p>
        </div>
        <div className="ap-card dash">
          <Eyebrow ink>Limits &amp; misconceptions</Eyebrow>
          <p className="ap-m0 ap-soft">{c.caveat}</p>
        </div>
        {c.law && (
          <div className="ap-card ap-law">
            <Eyebrow>{c.lk === "Overlap" ? "The design rule" : "Related law"} · in UX Laws</Eyebrow>
            <div className="ap-d ap-f22">{c.law}</div>
            <p className="ap-m0 ap-f14 ap-soft">
              {c.lk === "Overlap"
                ? "How to apply it lives in UX Laws, under Water. This page covers the mind behind it."
                : "A neighbouring law in UX Laws, under Water, connected through the same mechanism."}
            </p>
            <Link className="ap-q ap-inline ap-self-start" to={`water/laws/${c.lawSlug}`}>
              Open {c.law} in UX Laws →
            </Link>
          </div>
        )}
      </section>

      <LockItIn c={c} order={rot(ci)} />

      <nav className="ap-row ap-between ap-gap12 ap-pager" aria-label="More exhibits">
        <PLink className="ap-btn ap-inline" to={prev.id}>
          ← {prev.n}
        </PLink>
        <Btn onClick={surprise}>Surprise me</Btn>
        <PLink className="ap-btnp ap-inline" to={next.id}>
          {next.n} →
        </PLink>
      </nav>
    </article>
  );
}
