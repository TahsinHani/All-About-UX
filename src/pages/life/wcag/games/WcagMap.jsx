import { PRINCIPLES } from "../../../../data/life/wcag/content";
import { HowTo, PageHead, Tag, WLink } from "../components/ui";
import { say, useFocusNext, useKept } from "../state/wcagStore";
import { CRITERIA, GUIDELINES } from "../wcagData";
import { newMap } from "./sessions";

const G_BY_ID = Object.fromEntries(GUIDELINES.map((g) => [g.id, g]));
const criteriaOf = (gid) => CRITERIA.filter((c) => c.g === gid);

/** The four principle columns, with a slot for every guideline not placed yet. */
function Board({ placed }) {
  return (
    <div className="wp-map wp-mt20">
      {Object.entries(PRINCIPLES).map(([d, [, t, , col]]) => (
        <div key={d} className="col" style={{ borderTop: `8px solid var(${col})` }}>
          <h3>
            <span className="wp-mono">{d}</span> {t}
          </h3>
          <ul>
            {GUIDELINES.filter((g) => g.p === d).map((g) =>
              placed.includes(g.id) ? (
                <li key={g.id}>
                  <span className="wp-mono">{g.id}</span> {g.t}{" "}
                  <span className="wp-small wp-muted">({criteriaOf(g.id).length})</span>
                </li>
              ) : (
                <li key={g.id} className="slot">
                  <span className="vh">Empty slot</span>
                  <span aria-hidden="true">· · ·</span>
                </li>
              ),
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function WcagMap() {
  const [mp, setMp] = useKept("map", newMap);
  const focusNext = useFocusNext();

  let body;
  if (mp.i >= mp.q.length) {
    body = (
      <>
        <div className="wp-qcard end">
          <h2 id="wp-mp-end" tabIndex={-1}>
            Map complete{mp.miss ? "" : " — no mistakes"}
          </h2>
          <p className="wp-muted">
            {mp.miss} misplaced on the way. Notice the pattern: the guideline number always starts
            with its principle’s digit.
          </p>
          <div className="wp-btns center">
            <button
              className="wp-btn"
              type="button"
              onClick={() => {
                setMp(newMap());
                focusNext("[data-mp]");
              }}
            >
              Build it again
            </button>
            <WLink className="wp-btn sec" to="learn">
              Explore the map in Learn
            </WLink>
          </div>
        </div>
        <Board placed={mp.placed} />
      </>
    );
  } else {
    const g = G_BY_ID[mp.q[mp.i]];
    const answered = mp.pick !== null;
    const cs = criteriaOf(g.id);
    const pick = (d) => {
      if (answered) return;
      setMp({ ...mp, pick: d, miss: mp.miss + (d === g.p ? 0 : 1), placed: [...mp.placed, g.id] });
      say(
        `${d === g.p ? "Placed" : "Not quite"}: ${g.t} is guideline ${g.id}, under ${PRINCIPLES[g.p][1]}.`,
      );
      focusNext("#wp-mp-fb");
    };
    body = (
      <>
        <p className="wp-b">
          {mp.placed.length} of 13 placed · {mp.miss} misplaced
        </p>
        <div className="wp-qcard">
          <p className="wp-muted wp-small wp-m0">Which principle does this guideline belong to?</p>
          <h2 id="wp-mp-q" className="wp-mt6">
            {g.t}
          </h2>
          <div className="wp-opts p4" role="group" aria-labelledby="wp-mp-q">
            {Object.entries(PRINCIPLES).map(([d, [, t]]) => (
              <button
                key={d}
                type="button"
                className={`wp-opt ${answered ? (d === g.p ? "right" : d === mp.pick ? "wrong" : "") : ""}`}
                data-mp={d}
                aria-disabled={answered || undefined}
                onClick={() => pick(d)}
              >
                <span className="id">{d}</span>
                {t}
              </button>
            ))}
          </div>
          {answered && (
            <>
              <div className="wp-fb-panel" id="wp-mp-fb" tabIndex={-1}>
                <p>
                  {mp.pick === g.p ? (
                    <Tag kind="pass">Placed</Tag>
                  ) : (
                    <Tag kind="fail">It belongs to {PRINCIPLES[g.p][1]}</Tag>
                  )}{" "}
                  <b className="wp-mono">{g.id}</b> {g.t} — {cs.length} criteria, from {cs[0].id} to{" "}
                  {cs.at(-1).id}.
                </p>
              </div>
              <button
                className="wp-btn wp-mt14"
                type="button"
                onClick={() => {
                  setMp({ ...mp, i: mp.i + 1, pick: null });
                  focusNext(mp.i + 1 < 13 ? "[data-mp]" : "#wp-mp-end");
                }}
              >
                {mp.i === 12 ? "See the full map" : "Next guideline"}
              </button>
            </>
          )}
        </div>
        <Board placed={mp.placed} />
      </>
    );
  }

  return (
    <div className="wrap">
      <PageHead title="Build the WCAG map" crumbs="Build the WCAG map">
        <p className="wp-lead">
          Place each of the 13 guidelines under its principle. When the map is complete you’ll have
          the whole structure of WCAG in front of you.
        </p>
      </PageHead>
      <HowTo id="wp-ht-map">
        <li>Read the guideline name.</li>
        <li>Choose which of the four principles it belongs to.</li>
        <li>Its number is revealed and it joins the map.</li>
      </HowTo>
      {body}
    </div>
  );
}
