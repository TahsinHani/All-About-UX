import { DETECTIVE_SPOTS } from "../../../../data/life/wcag/games";
import { HowTo, Lvl, PageHead, Tag, WLink } from "../components/ui";
import { learningStore, say, useFocusNext, useKept } from "../state/wcagStore";
import { BY_ID } from "../wcagData";
import { DETECTIVE_ISSUES, newDetective } from "./sessions";

const SPOT = Object.fromEntries(DETECTIVE_SPOTS.map((s) => [s.id, s]));

/** One barrier in the case file. */
function CaseItem({ spot, n }) {
  const c = BY_ID[spot.issue.sc];
  return (
    <li>
      <p className="wp-case-top">
        {n ? <b className="wp-mono">#{n}</b> : null}
        <Tag kind="fail">
          {c.id} {c.t}
        </Tag>
        <Lvl level={c.l} />
      </p>
      <p className="wp-case-why">
        <b>{spot.name}.</b> {spot.issue.why}
      </p>
      <p className="wp-small">
        <b>Fix:</b> {spot.issue.fix}
      </p>
    </li>
  );
}

/** A part of the fictional page you can inspect. */
function Spot({ id, d, onInspect, children }) {
  const s = SPOT[id];
  const n = d.found.indexOf(id) + 1;
  const st = n ? "found" : d.wrong.includes(id) ? "wrong" : "";
  return (
    <button
      type="button"
      className={`wp-spot ${st} ${d.hint === id ? "hinted" : ""}`}
      data-spot={id}
      aria-label={`Inspect ${s.name}. Screen reader hears ${s.sr}${
        st === "found" ? ". Flagged as a barrier" : st === "wrong" ? ". Checked: no barrier" : ""
      }`}
      onClick={() => onInspect(id)}
    >
      {n ? (
        <span className="pin" aria-hidden="true">
          #{n}
        </span>
      ) : null}
      {children}
    </button>
  );
}

export function Detective() {
  const [d, setD] = useKept("detective", newDetective);
  const focusNext = useFocusNext();

  const restart = () => {
    setD(newDetective());
    focusNext(".wp h1");
  };

  const inspect = (id) => {
    const s = SPOT[id];
    if (d.done || d.found.includes(id) || d.wrong.includes(id)) return;
    let next;
    if (s.issue) {
      next = { ...d, found: [...d.found, id], hint: null };
      learningStore.grade(s.issue.sc, true);
      say(`Barrier found: ${s.name} fails ${s.issue.sc} ${BY_ID[s.issue.sc].t}. ${s.issue.why}`);
    } else {
      next = { ...d, wrong: [...d.wrong, id] };
      say(`${s.name}: no barrier here.`);
    }
    if (next.found.length === DETECTIVE_ISSUES) {
      next.done = true;
      say("Case solved! You found all six barriers.", true);
    }
    setD(next);
    focusNext(next.done ? "#wp-det-end" : `[data-spot="${id}"]`);
  };
  const sp = { d, onInspect: inspect };

  const hud = (
    <div className="wp-game-top">
      <p className="wp-mono wp-b wp-m0">
        Found {d.found.length} of {DETECTIVE_ISSUES} · {d.wrong.length} false alarms · {d.hints}{" "}
        hints
      </p>
      <div className="wp-btns wp-m0">
        {!d.done && (
          <>
            <button
              className="wp-btn sec"
              type="button"
              onClick={() => {
                const n = DETECTIVE_SPOTS.find((s) => s.issue && !d.found.includes(s.id));
                setD({ ...d, hints: d.hints + 1, hint: n.id });
                say(`Hint: ${n.issue.hint}`, true);
              }}
            >
              Get a hint
            </button>
            <button
              className="wp-btn ghost"
              type="button"
              onClick={() => {
                setD({ ...d, revealed: true, done: true });
                focusNext("#wp-det-end");
              }}
            >
              Reveal all
            </button>
          </>
        )}
        <button className="wp-btn ghost" type="button" onClick={restart}>
          Restart
        </button>
      </div>
    </div>
  );

  let body;
  if (d.done) {
    body = (
      <div className="wp-qcard end">
        {d.revealed ? <Tag kind="warn">Case revealed</Tag> : <Tag kind="pass">Case solved</Tag>}
        <h2 id="wp-det-end" tabIndex={-1} className="wp-mt10">
          {d.revealed ? "All six barriers" : "You found all six barriers"}
        </h2>
        <ol className="wp-log wp-end-log">
          {DETECTIVE_SPOTS.filter((s) => s.issue).map((s) => (
            <CaseItem key={s.id} spot={s} />
          ))}
        </ol>
        <div className="wp-btns center">
          <button className="wp-btn" type="button" onClick={restart}>
            Play again
          </button>
          <WLink className="wp-btn sec" to="flashcards">
            Study these criteria
          </WLink>
        </div>
        <p className="wp-small wp-muted wp-mt14">
          Real audits combine automated tools, manual checks and testing with disabled people. A
          game covers only a slice.
        </p>
      </div>
    );
  } else {
    body = (
      <div className="wp-det-grid">
        <div className="wp-frame barrier">
          <div className="fh">
            <span className="kind">⚠ Barrier demo</span>
            <h3>brightside-travel.example</h3>
          </div>
          <div className="fb wp-fb-alt">
            <div className="wp-site">
              <div className="s-nav">
                <Spot id="logo" {...sp}>
                  <b className="s-logo">Brightside</b>
                </Spot>
                <Spot id="menu" {...sp}>
                  <span aria-hidden="true" className="s-menu">
                    ☰
                  </span>
                </Spot>
              </div>
              <div className="s-hero">
                <Spot id="img" {...sp}>
                  <svg viewBox="0 0 200 110" width="100%" aria-hidden="true" className="s-img">
                    <rect width="200" height="110" fill="#f6c27a" />
                    <circle cx="150" cy="38" r="16" fill="#fff3d6" />
                    <path d="M0 110 60 40 95 78 125 50 200 110Z" fill="#5d6e8c" />
                    <path d="M60 40 72 54 50 54Z M125 50 135 60 115 60Z" fill="#fff" />
                    <path d="M0 110 40 82 90 110Z" fill="#3c4a63" />
                  </svg>
                </Spot>
                <div>
                  <Spot id="head" {...sp}>
                    <b className="s-head">Find your next escape</b>
                  </Spot>
                  <Spot id="promo" {...sp}>
                    <span className="s-promo">Members save 15% on stays over 3 nights</span>
                  </Spot>
                </div>
              </div>
              <div className="s-form">
                <Spot id="dest" {...sp}>
                  <span className="s-label">Destination</span>
                  <span className="s-field">Lisbon</span>
                </Spot>
                <Spot id="date" {...sp}>
                  <span className="s-field s-field-red">12 – 15 May</span>
                </Spot>
                <Spot id="search" {...sp}>
                  <span className="s-btn">Search</span>
                </Spot>
              </div>
              <div className="s-deals">
                <Spot id="links" {...sp}>
                  <b className="s-block s-mb4">Weekend deals</b>
                  <span className="s-block">
                    Lisbon from €89 — <u>click here</u>
                  </span>
                  <span className="s-block">
                    Porto from €74 — <u>click here</u>
                  </span>
                  <span className="s-block">
                    Seville from €95 — <u>click here</u>
                  </span>
                </Spot>
              </div>
              <div className="s-cookie">
                <span>We use cookies to improve your trip.</span>
                <Spot id="cookie" {...sp}>
                  <span aria-hidden="true" className="s-x">
                    ×
                  </span>
                </Spot>
              </div>
              <div className="s-foot">
                <Spot id="foot" {...sp}>
                  © Brightside Travel · <u>Privacy</u> · <u>Accessibility</u>
                </Spot>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="wp-case-h">Case file</h2>
          <ol className="wp-log wp-mt10">
            {d.found.length ? (
              d.found.map((id, k) => <CaseItem key={id} spot={SPOT[id]} n={k + 1} />)
            ) : (
              <li className="wp-muted empty">No barriers flagged yet.</li>
            )}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <PageHead title="Accessibility Detective" crumbs="Accessibility Detective">
        <p className="wp-lead">
          This travel site has six barriers. Select any part of the page to inspect it. Each part
          also tells you what a screen reader would announce, so you can play without seeing the
          page.
        </p>
      </PageHead>
      <HowTo id="wp-ht-det">
        <li>Select any part of the fictional page to inspect it.</li>
        <li>If it has a barrier, it’s added to your case file with an explanation.</li>
        <li>
          Stuck? Use <b>Get a hint</b>. There’s no time limit.
        </li>
      </HowTo>
      {hud}
      {body}
    </div>
  );
}
