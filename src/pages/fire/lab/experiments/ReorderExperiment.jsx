// 06 · Recognition Rather than Recall: reorder groceries from memory vs from a "Buy again" list.
import { useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { plural, secs } from "../labUtils";
import { MockHeading } from "../specimens/parts";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

// [name, what counts as typing it, price]
const ITEMS = [
  ["Oat milk", /oat/, "£1.80"],
  ["Sourdough loaf", /sour|bread|loaf/, "£3.20"],
  ["Free-range eggs, 6", /egg/, "£2.10"],
  ["Cherry tomatoes", /tom/, "£1.50"],
  ["Fresh basil", /basil/, "£0.90"],
];
const MODES = [
  ["recall", "A · Reorder from memory"],
  ["recog", "B · “Buy again” list"],
];
const SLOTS = ["Mon 8–10 am", "Wed 12–2 pm", "Sat 9–11 am"];
const TIPS = {
  glance: "Take a look at what you ordered. You’ll need it in a moment.",
  slot: "An interruption, like real life.",
  recall: "Type each item and press Add. No peeking back.",
  recog: "Same task, but the app shows you what you bought.",
};

const matches = (entry) => ITEMS.some(([, pattern]) => pattern.test(entry.toLowerCase()));
const isIn =
  (basket) =>
  ([, pattern]) =>
    basket.some((entry) => pattern.test(entry.toLowerCase()));

export function ReorderExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("recall");
  const [phase, setPhase] = useState("glance"); // glance → slot → shop → done
  const [basket, setBasket] = useState([]);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState(null);
  const [results, setResults] = useState({}); // mode → { n, acts, time }
  const actions = useRef(0);
  const startedAt = useRef(0);
  const screenRef = useRef(null);

  const start = (nextMode) => {
    setMode(nextMode);
    setPhase("glance");
    setBasket([]);
    setQuery("");
    setMessage(null);
    actions.current = 0;
    startedAt.current = 0;
  };

  const act = () => {
    if (!startedAt.current) startedAt.current = performance.now();
    actions.current += 1;
  };

  const add = (entries) => {
    act();
    setBasket((prev) => [
      ...prev,
      ...entries.filter((entry) => !prev.includes(entry) || mode === "recall"),
    ]);
  };

  const finish = () => {
    act();
    const got = ITEMS.filter(isIn(basket));
    const missing = ITEMS.filter((item) => !isIn(basket)(item)).map(([name]) => name);
    const run = {
      n: got.length,
      acts: actions.current,
      time: performance.now() - startedAt.current,
    };
    const next = { ...results, [mode]: run };
    setResults(next);
    setPhase("done");
    const title = `${run.n} of 5 items back in your basket.`;
    const text = missing.length ? `Missing: ${missing.join(", ")}.` : "";
    setMessage({ ok: run.n === 5, title, text });
    say(`${title} ${text}`);
    if (Object.keys(next).length === MODES.length) finishExperiment(hid);
  };

  const done = phase === "done";
  const count = Object.keys(results).length;
  const basketList = (
    <span className="hl-m-basket">
      <b className="hl-m-strong">Basket ({basket.length})</b>
      {basket.length ? (
        basket.map((entry, i) => (
          <small key={i} className="hl-m-line">
            <span>{entry}</span>
            <span>{matches(entry) ? "" : "not in last order"}</span>
          </small>
        ))
      ) : (
        <small>Empty</small>
      )}
    </span>
  );
  const checkout = (
    <button type="button" className="hl-m-b start" disabled={done} onClick={finish}>
      Go to checkout
    </button>
  );

  let screen;
  if (phase === "glance") {
    screen = (
      <div className="hl-m-pad hl-m-stack tight">
        <small>Order delivered · Tue 25 Nov</small>
        <MockHeading>Your groceries arrived</MockHeading>
        <span className="hl-m-receipt">
          {ITEMS.map(([name, , price]) => (
            <span key={name} className="hl-m-line">
              <span>{name}</span>
              <span>{price}</span>
            </span>
          ))}
        </span>
        <button
          type="button"
          className="hl-m-b start"
          onClick={() => {
            setPhase("slot");
            focusIn(screenRef, "button");
          }}
        >
          Thanks, close
        </button>
      </div>
    );
  } else if (phase === "slot") {
    screen = (
      <div className="hl-m-pad hl-m-stack tight">
        <small>A week later…</small>
        <MockHeading>Quick: when should we deliver next?</MockHeading>
        <small>Pick a slot to carry on.</small>
        <span className="hl-m-row">
          {SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              className="hl-m-b o"
              onClick={() => {
                setPhase("shop");
                setMessage(null);
                focusIn(screenRef, "input, [data-add]");
              }}
            >
              {slot}
            </button>
          ))}
        </span>
      </div>
    );
  } else if (mode === "recall") {
    screen = (
      <form
        className="hl-m-pad hl-m-stack tight"
        onSubmit={(event) => {
          event.preventDefault();
          const value = query.trim();
          if (!value) return;
          add([value.slice(0, 40)]);
          setQuery("");
        }}
      >
        <MockHeading>Reorder your usual</MockHeading>
        <small>Add the five things you bought last time.</small>
        <span className="hl-m-row nowrap">
          <label className="vh" htmlFor="hl-ro-q">
            Search products
          </label>
          <input
            className="hl-m-field grow"
            id="hl-ro-q"
            type="text"
            autoComplete="off"
            placeholder="Search 12,000 products"
            value={query}
            disabled={done}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit" className="hl-m-b" disabled={done}>
            Add
          </button>
        </span>
        {basketList}
        {checkout}
      </form>
    );
  } else {
    screen = (
      <div className="hl-m-pad hl-m-stack tight">
        <MockHeading>Reorder your usual</MockHeading>
        <span className="hl-m-box tight">
          <small>
            <b className="hl-m-strong">Buy again · your order on 25 Nov</b>
          </small>
          {ITEMS.map(([name]) => (
            <span key={name} className="hl-m-line center">
              <span>{name}</span>
              {basket.includes(name) ? (
                <small>Added ✓</small>
              ) : (
                <button
                  type="button"
                  data-add
                  className="hl-m-b l sm"
                  disabled={done}
                  onClick={() => add([name])}
                >
                  Add
                </button>
              )}
            </span>
          ))}
          <button
            type="button"
            className="hl-m-b"
            style={{ marginTop: 6 }}
            disabled={done || basket.length === 5}
            onClick={() => add(ITEMS.map(([name]) => name))}
          >
            Add all 5
          </button>
        </span>
        {basketList}
        {checkout}
      </div>
    );
  }

  const tip = phase === "shop" ? TIPS[mode] : TIPS[phase];

  return (
    <ExperimentFrame
      number="06"
      name="Grocery reorder"
      onReset={() => {
        setResults({});
        start("recall");
      }}
      switcher={<ModeSwitch modes={MODES} mode={mode} done={results} onChange={start} />}
      screen={
        <div className="hl-m" ref={screenRef}>
          {screen}
        </div>
      }
    >
      {tip && <p className="hl-soft">{tip}</p>}
      {message && (
        <Note ok={message.ok} title={message.title}>
          {message.text}
        </Note>
      )}
      {count > 0 && (
        <ResultsTable
          heads={["Version", "Items back", "Actions", "Time"]}
          rows={MODES.filter(([id]) => results[id]).map(([id, name]) => [
            name,
            `${results[id].n} of 5`,
            results[id].acts,
            secs(results[id].time),
          ])}
        />
      )}
      {count === 2 ? (
        <Note ok title="What just happened">
          From memory you got {results.recall.n} of 5 back
          {results.recall.n === 5 ? ", impressive, but notice how hard you had to think" : ""}. From
          the list you got {results.recog.n} of 5 in {plural(results.recog.acts, "tap")}. One short
          interruption is enough to empty short-term memory; a list you can recognise from never
          empties.
        </Note>
      ) : (
        count === 1 && done && <p className="hl-caption">Now try the other version.</p>
      )}
    </ExperimentFrame>
  );
}
