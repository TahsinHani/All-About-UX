import { useEffect, useRef, useState } from "react";
import { useProgress } from "../../../app/progress/useProgress";
import { Feedback } from "../../../components/ui";

// Each task names what to do, and which mock element is the right one in each version.
const TASKS = {
  cart: { ask: "Go to your basket", familiar: "cart", novel: "items" },
  home: { ask: "Go back to the home page", familiar: "logo", novel: "start" },
  search: { ask: "Search for a product", familiar: "search", novel: "discover" },
  close: { ask: "Close the pop-up", familiar: "x", novel: "later" },
};

// Mixed order, so neither version always comes second (when you’d already know the task).
const SEQUENCE = [
  ["cart", "familiar"],
  ["home", "novel"],
  ["search", "familiar"],
  ["close", "novel"],
  ["cart", "novel"],
  ["home", "familiar"],
  ["search", "novel"],
  ["close", "familiar"],
];

const average = (list) =>
  list.length ? Math.round(list.reduce((sum, value) => sum + value, 0) / list.length) : null;

export function JakobChallenge() {
  const [step, setStep] = useState(0);
  const [results, setResults] = useState([]); // { version, ms, misses }
  const [startedAt, setStartedAt] = useState(null);
  const [misses, setMisses] = useState(0);
  const [flash, setFlash] = useState("");
  const shopRef = useRef(null);
  const startRef = useRef(null);
  const { complete } = useProgress();

  const finished = step >= SEQUENCE.length;
  useEffect(() => {
    if (finished) complete("water.jakob");
  }, [finished, complete]);

  const [taskId, version] = finished ? [] : SEQUENCE[step];
  const task = taskId && TASKS[taskId];

  const begin = () => {
    setStartedAt(performance.now());
    setMisses(0);
    setFlash("");
    requestAnimationFrame(() => shopRef.current?.querySelector("button")?.focus());
  };

  const press = (id) => {
    if (startedAt === null) return;
    if (id !== task[version]) {
      setMisses((count) => count + 1);
      setFlash("Not that one.");
      return;
    }
    const ms = Math.round(performance.now() - startedAt);
    setResults((prev) => [...prev, { version, ms, misses }]);
    setStartedAt(null);
    setFlash(`Done in ${ms} ms.`);
    setStep((value) => value + 1);
    requestAnimationFrame(() => startRef.current?.focus());
  };

  const reset = () => {
    setStep(0);
    setResults([]);
    setStartedAt(null);
    setFlash("");
  };

  const familiar = results.filter((result) => result.version === "familiar");
  const novel = results.filter((result) => result.version === "novel");
  const familiarAvg = average(familiar.map((result) => result.ms));
  const novelAvg = average(novel.map((result) => result.ms));
  const missCount = (list) => list.reduce((sum, result) => sum + result.misses, 0);

  return (
    <div className="jakob">
      <div className="jakob-top">
        {finished ? (
          <p className="small">
            <b>All eight tasks done.</b>
          </p>
        ) : (
          <>
            <p className="small muted">
              Task {step + 1} of {SEQUENCE.length} · {version === "familiar" ? "Shop A" : "Shop B"}
            </p>
            <p className="jakob-ask">{task.ask}</p>
            {startedAt === null && (
              <button ref={startRef} className="btn" onClick={begin}>
                Start task
              </button>
            )}
          </>
        )}
        <p className="small" role="status">
          {flash}
        </p>
      </div>

      {!finished && (
        <div
          ref={shopRef}
          className={`jakob-shop ${startedAt === null ? "waiting" : ""}`}
          inert={startedAt === null}
        >
          {version === "familiar" ? (
            <FamiliarShop press={press} popup={taskId === "close"} />
          ) : (
            <NovelShop press={press} popup={taskId === "close"} />
          )}
        </div>
      )}

      <div className="jakob-results">
        <div className="jakob-stat">
          <span className="small muted">Shop A — follows convention</span>
          <b>{familiarAvg ? `${familiarAvg} ms` : "—"}</b>
          <span className="small muted">{missCount(familiar)} wrong clicks</span>
        </div>
        <div className="jakob-stat">
          <span className="small muted">Shop B — invents its own</span>
          <b>{novelAvg ? `${novelAvg} ms` : "—"}</b>
          <span className="small muted">{missCount(novel)} wrong clicks</span>
        </div>
      </div>
      {finished && (
        <Feedback
          ok
          title={
            familiarAvg < novelAvg
              ? `Shop B cost you ${novelAvg - familiarAvg} ms per task on average.`
              : "You were as quick on Shop B — this time."
          }
        >
          <p>
            In a real product that cost repeats on every visit, for every visitor. Shop B isn’t
            “wrong” — it just spends people’s attention on learning, not shopping. Novel patterns
            must be clearly better to earn that.
          </p>
          <button className="btn ghost" onClick={reset}>
            Try again
          </button>
        </Feedback>
      )}
    </div>
  );
}

function MockButton({ id, press, className = "", children }) {
  return (
    <button type="button" className={`jk-b ${className}`} onClick={() => press(id)}>
      {children}
    </button>
  );
}

function ProductGrid() {
  return (
    <span className="jk-grid" aria-hidden="true">
      {["Linen shirt · £38", "Canvas tote · £22", "Wool scarf · £29"].map((item) => (
        <span key={item} className="jk-card">
          <i />
          {item}
        </span>
      ))}
    </span>
  );
}

function FamiliarShop({ press, popup }) {
  return (
    <div className="mock jk-mock">
      <span className="jk-head">
        <MockButton id="logo" press={press} className="jk-logo">
          Brookline
        </MockButton>
        <span className="jk-nav">
          <MockButton id="women" press={press}>
            Women
          </MockButton>
          <MockButton id="men" press={press}>
            Men
          </MockButton>
          <MockButton id="sale" press={press}>
            Sale
          </MockButton>
        </span>
        <MockButton id="search" press={press} className="jk-search">
          🔍 Search
        </MockButton>
        <MockButton id="account" press={press}>
          👤 Account
        </MockButton>
        <MockButton id="cart" press={press}>
          🛒 Basket (2)
        </MockButton>
      </span>
      <ProductGrid />
      <span className="jk-foot">
        <MockButton id="about" press={press}>
          About
        </MockButton>
        <MockButton id="help" press={press}>
          Help
        </MockButton>
      </span>
      {popup && (
        <span className="jk-pop" role="dialog" aria-label="Newsletter">
          <MockButton id="x" press={press} className="jk-x">
            ✕<span className="vh">Close</span>
          </MockButton>
          <b>Get 10% off your first order</b>
          <span className="m-input">Your email</span>
          <MockButton id="subscribe" press={press} className="m-btn solid">
            Subscribe
          </MockButton>
        </span>
      )}
    </div>
  );
}

function NovelShop({ press, popup }) {
  return (
    <div className="mock jk-mock">
      <span className="jk-head novel">
        <span className="jk-nav">
          <MockButton id="discover" press={press}>
            Discover
          </MockButton>
          <MockButton id="collections" press={press}>
            Collections
          </MockButton>
          <MockButton id="journal" press={press}>
            Journal
          </MockButton>
        </span>
        <MockButton id="wordmark" press={press} className="jk-logo">
          Brookline
        </MockButton>
        <MockButton id="menu" press={press}>
          ☰ More
        </MockButton>
      </span>
      <ProductGrid />
      <span className="jk-foot">
        <MockButton id="start" press={press}>
          ⌂ Start
        </MockButton>
        <MockButton id="about" press={press}>
          About
        </MockButton>
        <MockButton id="help" press={press}>
          Help
        </MockButton>
      </span>
      <MockButton id="items" press={press} className="jk-float">
        ◈ Items · 2
      </MockButton>
      {popup && (
        <span className="jk-pop" role="dialog" aria-label="Newsletter">
          <b>Get 10% off your first order</b>
          <span className="m-input">Your email</span>
          <MockButton id="subscribe" press={press} className="m-btn solid">
            Subscribe
          </MockButton>
          <MockButton id="later" press={press} className="jk-later">
            maybe later
          </MockButton>
        </span>
      )}
    </div>
  );
}
