import { useState } from "react";
import { BADGES, CATEGORIES, CONCEPTS } from "../../../../data/air/playground/content";
import { Btn, Dot, PLink } from "../components/ui";
import { BY_ID, dueIds, rot, stateOf } from "../playgroundData";
import { playgroundStore, useKept, useProgress } from "../state/playgroundStore";

const MAP_CLASS = { New: "m0", Seen: "m1", Learned: "m2", Remembered: "m3" };

/** The Review Deck: the first due concept's question, with the answer order rotated. */
function ReviewDeck() {
  const progress = useProgress();
  const [rv, setRv] = useKept("review", { pick: null, id: null });
  const due = dueIds(progress);
  const learned = CONCEPTS.filter((c) => progress.prog[c.id]?.learned).length;
  const showId = rv.pick !== null && rv.id ? rv.id : due[0];
  const rc = BY_ID[showId];
  return (
    <section className="ap-bench" aria-labelledby="ap-rvt">
      <div className="ap-row ap-between ap-gap10">
        <h2 id="ap-rvt" className="ap-d ap-h2">
          Review Deck
        </h2>
        <div className="ap-row ap-gap10">
          <span className="ap-pl ink">Day {progress.day}</span>
          <Btn
            onClick={() => {
              setRv({ pick: null, id: null });
              playgroundStore.nextDay();
            }}
          >
            Prototype: skip to tomorrow
          </Btn>
        </div>
      </div>
      {rc ? (
        <div className="ap-card ap-max760">
          <div className="ap-pl">
            {CATEGORIES[rc.cat].n} · review {(progress.prog[rc.id]?.box || 0) + 1} of 3 ·{" "}
            {due.length} due
          </div>
          <p className="ap-d ap-f22 ap-lh13">{rc.q[0]}</p>
          {rot(CONCEPTS.indexOf(rc) + 1).map((oi) => (
            <button
              key={oi}
              type="button"
              className={`ap-opt ${rv.pick !== null && oi === 0 ? "right" : ""} ${rv.pick === oi && oi !== 0 ? "on" : ""}`}
              disabled={rv.pick !== null}
              onClick={() => {
                const id = playgroundStore.review(oi);
                if (id) setRv({ pick: oi, id });
              }}
            >
              {rc.q[oi + 1]}
            </button>
          ))}
          {rv.pick !== null && (
            <>
              <p role="status" className="ap-m0">
                <strong>
                  {rv.pick === 0 ? "Right. +10 IP" : "Not this time — it comes back tomorrow."}
                </strong>{" "}
                {rc.why}
              </p>
              <div>
                <Btn primary onClick={() => setRv({ pick: null, id: null })}>
                  Next card
                </Btn>
              </div>
            </>
          )}
        </div>
      ) : (
        <p className="ap-m0 ap-max44em">
          {learned
            ? "Nothing due today. Come back tomorrow, or use the prototype button to skip ahead a day."
            : 'Answer an exhibit\'s "Lock it in" question correctly and it joins your deck. Reviews come back after 1, 3 and 7 days.'}
        </p>
      )}
      <p className="ap-pl ap-plain ap-m0">
        Spacing: a concept comes back after 1, 3 and 7 days. Three correct reviews in a row mark it
        Remembered; a miss sends it back to day 1.
      </p>
    </section>
  );
}

function Wipe() {
  const [confirming, setConfirming] = useState(false);
  const focus = (selector) =>
    requestAnimationFrame(() => document.querySelector(selector)?.focus());
  return confirming ? (
    <div className="ap-card dash ap-max560">
      <p className="ap-m0">
        Wipe all progress, points, badges and bookmarks in this browser? This can&apos;t be undone.
      </p>
      <div className="ap-row ap-gap10">
        <Btn
          primary
          onClick={() => {
            playgroundStore.wipe();
            setConfirming(false);
            focus("#ap-wipe-ask");
          }}
        >
          Yes, wipe it
        </Btn>
        <Btn
          id="ap-wipe-no"
          onClick={() => {
            setConfirming(false);
            focus("#ap-wipe-ask");
          }}
        >
          Keep my progress
        </Btn>
      </div>
    </div>
  ) : (
    <button
      type="button"
      className="ap-q"
      id="ap-wipe-ask"
      onClick={() => {
        setConfirming(true);
        focus("#ap-wipe-no");
      }}
    >
      Wipe all progress in this browser
    </button>
  );
}

export function Notebook() {
  const progress = useProgress();
  const count = (test) => CONCEPTS.filter((c) => test(progress.prog[c.id])).length;
  const stats = [
    ["Insight points", progress.ip],
    ["Seen", `${count((x) => x?.seen)} / 24`],
    ["Learned", count((x) => x?.learned)],
    ["Remembered", count((x) => x?.rem)],
  ];
  const bookmarks = CONCEPTS.filter((c) => progress.bm[c.id]);
  return (
    <div className="ap-stack ap-gap32">
      <div className="ap-stack ap-gap8">
        <h1 className="ap-d ap-h1">Your Notebook</h1>
        <p className="ap-p">
          Progress lives only in this browser. No account, no streaks, nothing sent anywhere.
        </p>
      </div>
      <div className="ap-grid ap-min170">
        {stats.map(([label, value]) => (
          <div key={label} className="ap-card">
            <div className="ap-pl">{label}</div>
            <div className="ap-d ap-f40">{value}</div>
          </div>
        ))}
      </div>

      <ReviewDeck />

      <section className="ap-stack ap-gap14">
        <h2 className="ap-d ap-h2">Exploration map</h2>
        <div className="ap-row ap-gap14 ap-f13">
          {Object.entries({ m0: "Not seen", m1: "Seen", m2: "Learned", m3: "Remembered" }).map(
            ([cls, label]) => (
              <span key={cls} className="ap-row ap-gap6">
                <span className={`${cls} ap-key`} />
                {label}
              </span>
            ),
          )}
        </div>
        <div className="ap-grid ap-min170 ap-gap8">
          {CONCEPTS.map((c) => {
            const s = stateOf(progress, c.id);
            return (
              <PLink
                key={c.id}
                className={`ap-map ${MAP_CLASS[s]}`}
                to={c.id}
                aria-label={`${c.n}: ${s}`}
              >
                <Dot cat={c.cat} />
                {c.n}
              </PLink>
            );
          })}
        </div>
      </section>

      <section className="ap-stack ap-gap14">
        <h2 className="ap-d ap-h2">Badges</h2>
        <p className="ap-p ap-f15">
          Optional. Earned by exploring and remembering, never by time spent.
        </p>
        <div className="ap-grid ap-min240 ap-gap12">
          {BADGES.map(([id, name, how]) => {
            const on = !!progress.badges[id];
            return (
              <div key={id} className={`ap-badge-card ${on ? "on" : ""}`}>
                <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                  <circle
                    cx="20"
                    cy="20"
                    r="17"
                    fill={on ? "var(--accent)" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={on ? "0" : "4 3"}
                  />
                  <path
                    d="M20 11v18M11 20h18"
                    stroke={on ? "var(--on-accent)" : "currentColor"}
                    strokeWidth="2"
                  />
                </svg>
                <span className="ap-stack ap-gap2">
                  <span className="ap-b">
                    {name}
                    {on ? "" : <span className="ap-pl"> locked</span>}
                  </span>
                  <span className="ap-f13 ap-soft">{how}</span>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="ap-stack ap-gap12">
        <h2 className="ap-d ap-h2">Bookmarks</h2>
        {bookmarks.length ? (
          <div className="ap-row ap-gap8">
            {bookmarks.map((c) => (
              <PLink key={c.id} className="ap-chip" to={c.id}>
                {c.n}
              </PLink>
            ))}
          </div>
        ) : (
          <p className="ap-m0 ap-soft">Star any exhibit to keep it here.</p>
        )}
      </section>

      <div>
        <Wipe />
      </div>
    </div>
  );
}
