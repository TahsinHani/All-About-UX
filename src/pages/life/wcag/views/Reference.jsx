import { useState } from "react";
import { PRINCIPLES } from "../../../../data/life/wcag/content";
import { Lvl, MTag, PageHead } from "../components/ui";
import { learningStore, say, useKept, useLearning } from "../state/wcagStore";
import { CRITERIA, mstate, understandingUrl } from "../wcagData";

/** "Your learning data": the save switch and "Clear my learning…" with a confirmation. */
function LearningData() {
  const learning = useLearning();
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState("");
  const focusClear = () => requestAnimationFrame(() => document.getElementById("wp-clr")?.focus());
  return (
    <>
      <h2 className="wp-mt48" id="wp-data">
        Your learning data
      </h2>
      <div className="wp-callout wp-narrow wp-mt12">
        <label className="wp-trk">
          <input
            type="checkbox"
            checked={learning.tracking}
            onChange={(event) => {
              const on = event.target.checked;
              learningStore.setTracking(on);
              say(on ? "Saving is on." : "Saving is off. New answers won’t be saved.");
            }}
          />{" "}
          Save my learning in this browser
        </label>
        <p className="wp-small">
          Nothing is sent to a server. There’s no account. Clearing your browser data also clears
          this.
        </p>
        <button
          className="wp-btn sec"
          id="wp-clr"
          type="button"
          onClick={() => {
            setConfirming(true);
            requestAnimationFrame(() => document.getElementById("wp-clr-no")?.focus());
          }}
        >
          Clear my learning…
        </button>
        {confirming && (
          <div>
            <div className="wp-confirm">
              <span>This removes all your flashcard and game progress. It can’t be undone.</span>
              <button
                className="wp-btn"
                type="button"
                onClick={() => {
                  learningStore.clear();
                  setConfirming(false);
                  setMessage("Your learning has been cleared.");
                  focusClear();
                }}
              >
                Yes, clear it
              </button>
              <button
                className="wp-btn sec"
                type="button"
                id="wp-clr-no"
                onClick={() => {
                  setConfirming(false);
                  focusClear();
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        <p role="status" className="wp-small">
          {message}
        </p>
      </div>
    </>
  );
}

export function Reference() {
  const learning = useLearning();
  const [f, setF] = useKept("reference-filters", { q: "", p: "", l: "", v: "", m: "" });
  const set = (key) => (event) => setF({ ...f, [key]: event.target.value });
  const q = f.q.trim().toLowerCase();
  const rows = CRITERIA.filter(
    (c) =>
      (!q || `${c.id} ${c.t} ${c.s}`.toLowerCase().includes(q)) &&
      (!f.p || c.p === f.p) &&
      (!f.l || (f.l === "A+AA" ? c.l !== "AAA" : c.l === f.l)) &&
      (!f.v || c.v === f.v) &&
      (!f.m || mstate(learning, c.id) === f.m),
  );
  return (
    <div className="wrap">
      <PageHead title="WCAG 2.2 reference">
        <p className="wp-lead">
          All 86 success criteria with our plain-language summaries. The W3C text is normative —
          follow the links for the full requirement.
        </p>
      </PageHead>
      <div className="wp-filters">
        <div>
          <label htmlFor="wp-fq">Search</label>
          <input
            id="wp-fq"
            type="search"
            placeholder="e.g. focus, 1.4.3, captions"
            autoComplete="off"
            value={f.q}
            onChange={set("q")}
          />
        </div>
        <div>
          <label htmlFor="wp-fp">Principle</label>
          <select id="wp-fp" value={f.p} onChange={set("p")}>
            <option value="">All principles</option>
            {Object.entries(PRINCIPLES).map(([d, [, t]]) => (
              <option key={d} value={d}>
                {d} {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="wp-fl">Level</label>
          <select id="wp-fl" value={f.l} onChange={set("l")}>
            <option value="">All levels</option>
            <option>A</option>
            <option>AA</option>
            <option>AAA</option>
            <option value="A+AA">A and AA (usual target)</option>
          </select>
        </div>
        <div>
          <label htmlFor="wp-fv">Introduced in</label>
          <select id="wp-fv" value={f.v} onChange={set("v")}>
            <option value="">Any version</option>
            <option>2.0</option>
            <option>2.1</option>
            <option>2.2</option>
          </select>
        </div>
        <div>
          <label htmlFor="wp-fm">My mastery</label>
          <select id="wp-fm" value={f.m} onChange={set("m")}>
            <option value="">Any</option>
            <option value="new">New</option>
            <option value="learning">Learning</option>
            <option value="remembered">Remembered</option>
          </select>
        </div>
      </div>
      <p role="status" className="wp-small wp-mono wp-b">
        {rows.length} of {CRITERIA.length} criteria
      </p>
      <table className="wp-table wp-stack">
        <caption className="vh">WCAG 2.2 success criteria</caption>
        <thead>
          <tr>
            <th scope="col">Criterion</th>
            <th scope="col">Level</th>
            <th scope="col">Principle</th>
            <th scope="col">Since</th>
            <th scope="col">Mastery</th>
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((c) => (
              <tr key={c.id}>
                <td data-l="Criterion">
                  <b>
                    <span className="wp-mono">{c.id}</span> {c.t}
                  </b>
                  <br />
                  <span className="wp-small wp-muted">{c.s}</span>
                  <br />
                  <a className="wp-small" href={understandingUrl(c)}>
                    Understanding {c.id} (W3C)
                  </a>
                </td>
                <td data-l="Level">
                  <Lvl level={c.l} />
                </td>
                <td data-l="Principle">{PRINCIPLES[c.p][1]}</td>
                <td data-l="Since" className="wp-mono">
                  {c.v}
                </td>
                <td data-l="Mastery">
                  <MTag id={c.id} />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5}>No criteria match. Try fewer filters.</td>
            </tr>
          )}
        </tbody>
      </table>
      <LearningData />
    </div>
  );
}
