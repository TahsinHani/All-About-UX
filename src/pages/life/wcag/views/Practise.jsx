import { BARRIERS, EXPERIMENTS } from "../../../../data/life/wcag/content";
import { PageHead, Tag, Term } from "../components/ui";
import { useKept } from "../state/wcagStore";

/** "Break this card": a sign-up card plus four switches that each introduce a barrier. */
function BreakCard() {
  const [on, setOn] = useKept("break-card", []);
  const active = BARRIERS.filter((b) => on.includes(b.k));
  const toggle = (k) => setOn(on.includes(k) ? on.filter((x) => x !== k) : [...on, k]);
  return (
    <div className={`wp-frame ${on.length ? "barrier" : ""}`}>
      <div className="fh">
        <span className="kind">{on.length ? "⚠ Barrier demo" : "⚗ Experiment"}</span>
        <h3>Break this card</h3>
      </div>
      <div className="fb">
        <div
          className={`wp-spec ${BARRIERS.filter((b) => on.includes(b.k))
            .map((b) => `b-${b.k}`)
            .join(" ")}`}
        >
          <strong className="wp-spec-h">Join the beta</strong>
          <span className="lbl" id="wp-break-l">
            Email address
          </span>
          <input
            className="in"
            aria-labelledby="wp-break-l"
            placeholder="name@example.com"
            autoComplete="off"
          />
          <div className="row">
            <button className="ic" type="button" aria-label="Like">
              ♥
            </button>
            <button className="ic" type="button" aria-label="Share">
              ⇪
            </button>
            <button className="ic" type="button" aria-label="Save">
              ★
            </button>
          </div>
          <button className="go" type="button">
            Request access
          </button>
        </div>
        <fieldset className="wp-mt14">
          <legend>Introduce a barrier</legend>
          <div className="wp-toggles">
            {BARRIERS.map((b) => (
              <label key={b.k} className="wp-tg">
                <input type="checkbox" checked={on.includes(b.k)} onChange={() => toggle(b.k)} />
                <span>
                  <b>{b.t}</b> <span className="wp-mono wp-small">({b.sc})</span>
                  <br />
                  <span className="wp-small wp-muted">{b.d}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="wp-small wp-muted wp-mt10" aria-live="polite">
          {active.length
            ? `Active: ${active.map((b) => `${b.t} (${b.sc})`).join(", ")}.`
            : "No barriers active."}
        </p>
      </div>
    </div>
  );
}

export function Practise() {
  return (
    <div className="wrap">
      <PageHead title="Practise with real interfaces">
        <p className="wp-lead">
          Each experiment lets you experience a barrier, fix it yourself, and connect it to the{" "}
          <Term term="success criterion">success criteria</Term> behind it.
        </p>
      </PageHead>
      <div className="wp-cols c4 wp-mt18">
        {EXPERIMENTS.map(([t, sc, built]) => (
          <article key={t} className={`wp-card ${built ? "" : "dashed"}`}>
            {built ? (
              <Tag kind="pass">Built in the app</Tag>
            ) : (
              <Tag kind="lock">In development</Tag>
            )}
            <h3 className="wp-mt8">{t}</h3>
            <p className="wp-mono wp-small">{sc}</p>
          </article>
        ))}
      </div>
      <h2 className="wp-mt44">Quick experiment: break this card</h2>
      <div className="wp-mt14 wp-max620">
        <BreakCard />
      </div>
    </div>
  );
}
