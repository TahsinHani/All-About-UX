import { DeckSeg, HowTo, Lvl, PChip, PageHead, Steps, Tag, WLink } from "../components/ui";
import { learningStore, say, useFocusNext, useKept } from "../state/wcagStore";
import { BY_ID } from "../wcagData";
import { DECK_KEY, newSort } from "./sessions";

const BINS = ["A", "AA", "AAA"];

/** The three columns, filled with every criterion answered so far. */
function Board({ so }) {
  const placed = (l) =>
    so.q
      .slice(0, so.i + (so.pick ? 1 : 0))
      .map((id) => BY_ID[id])
      .filter((c) => c.l === l);
  return (
    <div className="wp-map wp-mt20" role="group" aria-label="Sorted so far">
      {BINS.map((l) => (
        <div key={l} className="col">
          <h3>
            <Lvl level={l} /> Level {l}
          </h3>
          <ul>
            {placed(l).length ? (
              placed(l).map((c) => (
                <li key={c.id}>
                  <span className="wp-mono">{c.id}</span> {c.t}
                </li>
              ))
            ) : (
              <li className="slot">Nothing here yet</li>
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function SortByLevel() {
  const [deck, setDeck] = useKept(DECK_KEY, "ess");
  const [so, setSo] = useKept("sort", () => newSort(deck));
  const focusNext = useFocusNext();

  let body;
  if (so.i >= so.q.length) {
    const r = so.res.filter(Boolean).length;
    body = (
      <>
        <Steps results={so.res} current={99} count={12} />
        <div className="wp-qcard end">
          <h2 id="wp-so-end" tabIndex={-1}>
            {r} of 12 sorted correctly
          </h2>
          <p className="wp-muted">
            Tip: most criteria added in WCAG 2.1 and 2.2 are A or AA; the enhanced versions (like
            Contrast (Enhanced)) are AAA.
          </p>
          <div className="wp-btns center">
            <button
              className="wp-btn"
              type="button"
              onClick={() => {
                setSo(newSort(deck));
                focusNext("[data-so]");
              }}
            >
              Sort another 12
            </button>
            <WLink className="wp-btn sec" to="reference">
              See all levels in the reference
            </WLink>
          </div>
        </div>
        <Board so={so} />
      </>
    );
  } else {
    const c = BY_ID[so.q[so.i]];
    const answered = so.pick !== null;
    const pick = (l) => {
      if (answered) return;
      const ok = l === c.l;
      learningStore.grade(c.id, ok);
      const res = [...so.res];
      res[so.i] = ok;
      setSo({ ...so, pick: l, res });
      say(`${ok ? "Correct" : "Not quite"}: ${c.id} ${c.t} is level ${c.l}.`);
      focusNext("#wp-so-fb");
    };
    body = (
      <>
        <Steps results={so.res} current={so.i} count={12} />
        <div className="wp-qcard">
          <p className="wp-b">
            {so.i + 1} of 12 · <PChip p={c.p} />
          </p>
          <h2 id="wp-so-q" className="wp-mt8">
            <span className="wp-mono">{c.id}</span> {c.t}
          </h2>
          <p className="wp-muted wp-small">Which conformance level?</p>
          <div className="wp-opts three" role="group" aria-labelledby="wp-so-q">
            {BINS.map((l) => (
              <button
                key={l}
                type="button"
                className={`wp-opt level ${answered ? (l === c.l ? "right" : l === so.pick ? "wrong" : "") : ""}`}
                data-so={l}
                aria-disabled={answered || undefined}
                onClick={() => pick(l)}
              >
                {l}
              </button>
            ))}
          </div>
          {answered && (
            <>
              <div className="wp-fb-panel" id="wp-so-fb" tabIndex={-1}>
                <p>
                  {so.pick === c.l ? (
                    <Tag kind="pass">Correct</Tag>
                  ) : (
                    <Tag kind="fail">It’s {c.l}</Tag>
                  )}{" "}
                  {c.s}
                </p>
              </div>
              <button
                className="wp-btn wp-mt14"
                type="button"
                onClick={() => {
                  setSo({ ...so, i: so.i + 1, pick: null });
                  focusNext(so.i + 1 < 12 ? "[data-so]" : "#wp-so-end");
                }}
              >
                {so.i === 11 ? "See results" : "Next"}
              </button>
            </>
          )}
        </div>
        <Board so={so} />
      </>
    );
  }

  return (
    <div className="wrap">
      <PageHead title="Sort by level" crumbs="Sort by level">
        <p className="wp-lead">
          Is it A, AA or AAA? Twelve criteria. Knowing the level tells you whether it’s in the usual
          legal target (AA).
        </p>
      </PageHead>
      <HowTo id="wp-ht-so">
        <li>Read the criterion.</li>
        <li>Choose A, AA or AAA.</li>
        <li>Watch the three columns fill up as you go.</li>
      </HowTo>
      <fieldset className="wp-deck-field">
        <legend>Questions from</legend>
        <DeckSeg
          name="wp-sod"
          deck={deck}
          onChange={(d) => {
            setDeck(d);
            setSo(newSort(d));
          }}
        />
      </fieldset>
      {body}
    </div>
  );
}
