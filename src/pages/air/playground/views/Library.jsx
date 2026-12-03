import { CATEGORIES, CONCEPTS } from "../../../../data/air/playground/content";
import { Dot, PLink } from "../components/ui";
import { LIBRARY_KEY, stateOf } from "../playgroundData";
import { useKept, useProgress } from "../state/playgroundStore";

export function Library() {
  const progress = useProgress();
  const [lib, setLib] = useKept(LIBRARY_KEY, { filt: -1, query: "" });
  const q = lib.query.toLowerCase();
  const list = CONCEPTS.filter(
    (c) =>
      (lib.filt < 0 || c.cat === lib.filt) &&
      (!q || `${c.n} ${c.take} ${c.def} ${CATEGORIES[c.cat].n}`.toLowerCase().includes(q)),
  );
  const filters = [{ n: "All", i: -1 }, ...CATEGORIES.map((c, i) => ({ n: c.n, i }))];
  return (
    <div className="ap-stack ap-gap22">
      <div className="ap-row ap-between ap-end ap-gap16">
        <div className="ap-stack ap-gap8">
          <h1 className="ap-d ap-h1">Psychology Library</h1>
          <p className="ap-p">
            24 concepts in six categories. The categories organise the library; they don&apos;t
            claim a concept belongs to only one field.
          </p>
        </div>
        <label className="ap-stack ap-gap6 ap-search">
          Search
          <input
            className="ap-in"
            type="search"
            value={lib.query}
            placeholder="e.g. memory, choice"
            onChange={(e) => setLib({ ...lib, query: e.target.value })}
          />
        </label>
      </div>
      <div className="ap-row ap-gap8" role="group" aria-label="Filter by category">
        {filters.map((x) => (
          <button
            key={x.i}
            type="button"
            className="ap-chip"
            aria-pressed={lib.filt === x.i}
            onClick={() => setLib({ ...lib, filt: x.i })}
          >
            {x.i >= 0 && <Dot cat={x.i} />}
            {x.n}
          </button>
        ))}
      </div>
      <div>
        <div className="ap-pl ap-mb12">{list.length} of 24 concepts</div>
        {list.length ? (
          <div className="ap-grid">
            {list.map((c) => {
              const rem = progress.prog[c.id]?.rem;
              return (
                <PLink key={c.id} className={`ap-tile ${rem ? "rem" : ""}`} to={c.id}>
                  <span className="ap-row ap-between ap-gap8">
                    <span className="ap-pl ap-row ap-gap6">
                      <Dot cat={c.cat} />
                      {CATEGORIES[c.cat].n}
                    </span>
                    <span className="ap-pl ink">{stateOf(progress, c.id)}</span>
                  </span>
                  <span className="ap-d ap-f22">{c.n}</span>
                  <span className="ap-f14 ap-soft ap-lh145">{c.take}</span>
                  <span className="ap-row ap-gap6">
                    <span className="ap-badge">{c.type}</span>
                    <span className="ap-badge">{c.ev}</span>
                    {c.demo && <span className="ap-badge lit">Playable</span>}
                  </span>
                </PLink>
              );
            })}
          </div>
        ) : (
          <div className="ap-card">
            <p className="ap-m0">
              Nothing matches &quot;{lib.query}&quot;. Try &quot;memory&quot;, &quot;choice&quot; or
              &quot;attention&quot;.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
