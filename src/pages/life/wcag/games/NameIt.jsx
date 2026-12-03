import { DeckSeg, HowTo, Lvl, MTag, PChip, PageHead, Steps, Tag, WLink } from "../components/ui";
import { learningStore, say, useFocusNext, useKept } from "../state/wcagStore";
import { BY_ID } from "../wcagData";
import { DECK_KEY, newNameIt } from "./sessions";

const verdict = (r) =>
  r >= 8 ? " — excellent" : r >= 5 ? " — good progress" : " — every round helps you remember";

export function NameIt() {
  const [deck, setDeck] = useKept(DECK_KEY, "ess");
  const [ni, setNi] = useKept("name-it", () => newNameIt(deck));
  const focusNext = useFocusNext();

  const restart = (d = deck) => {
    setNi(newNameIt(d));
    focusNext("[data-ni]");
  };

  let body;
  if (ni.i >= ni.q.length) {
    const r = ni.res.filter(Boolean).length;
    body = (
      <>
        <Steps results={ni.res} current={99} count={10} />
        <div className="wp-qcard end">
          <h2 id="wp-ni-end" tabIndex={-1}>
            {r} of 10 correct{verdict(r)}
          </h2>
          <table className="wp-table wp-stack wp-end-table wp-max680">
            <thead>
              <tr>
                <th scope="col">Criterion</th>
                <th scope="col">Result</th>
                <th scope="col">Mastery now</th>
              </tr>
            </thead>
            <tbody>
              {ni.q.map((x, k) => (
                <tr key={x.id}>
                  <td data-l="Criterion">
                    <span className="wp-mono">{x.id}</span> {BY_ID[x.id].t}
                  </td>
                  <td data-l="Result">
                    {ni.res[k] ? <Tag kind="pass">Right</Tag> : <Tag kind="fail">Missed</Tag>}
                  </td>
                  <td data-l="Mastery">
                    <MTag id={x.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="wp-btns center">
            <button className="wp-btn" type="button" onClick={() => restart()}>
              Play again
            </button>
            <WLink className="wp-btn sec" to="flashcards">
              Review with flashcards
            </WLink>
          </div>
        </div>
      </>
    );
  } else {
    const x = ni.q[ni.i];
    const c = BY_ID[x.id];
    const answered = ni.pick !== null;
    const pick = (id) => {
      if (answered) return;
      const ok = id === c.id;
      learningStore.grade(c.id, ok);
      const res = [...ni.res];
      res[ni.i] = ok;
      setNi({ ...ni, pick: id, res });
      say(`${ok ? "Correct" : "Not quite"}. ${c.id} is ${c.t}.`);
      focusNext("#wp-ni-fb");
    };
    const next = () => {
      setNi({ ...ni, i: ni.i + 1, pick: null });
      focusNext(ni.i + 1 < 10 ? "[data-ni]" : "#wp-ni-end");
    };
    body = (
      <>
        <Steps results={ni.res} current={ni.i} count={10} />
        <div className="wp-qcard">
          <p className="wp-b">
            Round {ni.i + 1} of 10 · <PChip p={c.p} />
          </p>
          <h2 id="wp-ni-q" className="wp-q-big">
            {x.dir === "num" ? (
              <>
                What is <span className="wp-mono">{c.id}</span>?
              </>
            ) : (
              `What number is “${c.t}”?`
            )}
          </h2>
          <div className="wp-opts" role="group" aria-labelledby="wp-ni-q">
            {x.options.map((id) => {
              const o = BY_ID[id];
              const state = answered ? (id === c.id ? "right" : id === ni.pick ? "wrong" : "") : "";
              return (
                <button
                  key={id}
                  type="button"
                  className={`wp-opt ${state}`}
                  data-ni={id}
                  aria-disabled={answered || undefined}
                  onClick={() => pick(id)}
                >
                  {x.dir === "num" ? <span>{o.t}</span> : <span className="id">{o.id}</span>}
                  {answered && id === c.id && (
                    <>
                      {" "}
                      <Tag kind="pass">Answer</Tag>
                    </>
                  )}
                  {answered && id !== c.id && id === ni.pick && (
                    <>
                      {" "}
                      <Tag kind="fail">Your pick</Tag>
                    </>
                  )}
                </button>
              );
            })}
          </div>
          {answered && (
            <>
              <div className="wp-fb-panel" id="wp-ni-fb" tabIndex={-1}>
                <p>
                  {ni.pick === c.id ? (
                    <Tag kind="pass">Correct</Tag>
                  ) : (
                    <Tag kind="fail">Not quite</Tag>
                  )}{" "}
                  <b className="wp-mono">{c.id}</b> <b>{c.t}</b> · <Lvl level={c.l} />
                </p>
                <p className="wp-small">{c.s}</p>
              </div>
              <button className="wp-btn wp-mt14" type="button" onClick={next}>
                {ni.i === 9 ? "See results" : "Next"}
              </button>
            </>
          )}
        </div>
      </>
    );
  }

  return (
    <div className="wrap">
      <PageHead title="Name that criterion" crumbs="Name that criterion">
        <p className="wp-lead">
          Ten quick rounds. Match numbers to names and names to numbers. Criteria you haven’t
          mastered come up more often.
        </p>
      </PageHead>
      <HowTo id="wp-ht-ni">
        <li>Read the number or name.</li>
        <li>Choose the matching answer from four options.</li>
        <li>Read the short explanation, then go to the next round.</li>
      </HowTo>
      <fieldset className="wp-deck-field">
        <legend>Questions from</legend>
        <DeckSeg
          name="wp-nid"
          deck={deck}
          onChange={(d) => {
            setDeck(d);
            setNi(newNameIt(d));
          }}
        />
      </fieldset>
      {body}
    </div>
  );
}
