// The collection: every exhibit, with search, category, kind and sort filters.
import { useMemo, useState } from "react";
import { EXHIBITS } from "../../../../data/water/ux-laws/exhibits";
import { KINDS, WINGS, WING_ORDER } from "../../../../data/water/ux-laws/wings";
import { ExhibitCard, Switch, WingDot } from "../components/ui";
import { useUxLaws } from "../state/uxLawsStore";

export function Collection({ initialWing }) {
  const { visited, bookmarks } = useUxLaws();
  const [wing, setWing] = useState(WINGS[initialWing] ? initialWing : "all");
  const [kind, setKind] = useState("all");
  const [query, setQuery] = useState("");
  const [onlyExperiments, setOnlyExperiments] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [sort, setSort] = useState("number");

  const shown = useMemo(() => {
    const words = query.trim().toLowerCase();
    let list = EXHIBITS.filter(
      (item) =>
        (wing === "all" || item.wing === wing) &&
        (kind === "all" || item.type === kind) &&
        (!onlyExperiments || item.flagship) &&
        (!onlySaved || bookmarks.includes(item.slug)) &&
        (!words ||
          `${item.name} ${item.hook} ${item.summary} ${item.type} ${WINGS[item.wing].label}`
            .toLowerCase()
            .includes(words)),
    );
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "unseen") {
      list = [...list].sort(
        (a, b) => Number(visited.includes(a.slug)) - Number(visited.includes(b.slug)),
      );
    }
    return list;
  }, [wing, kind, query, onlyExperiments, onlySaved, sort, bookmarks, visited]);

  const clearFilters = () => {
    setWing("all");
    setKind("all");
    setQuery("");
    setOnlyExperiments(false);
    setOnlySaved(false);
  };

  return (
    <div className="lm-wrap flex flex-col gap-8 pb-20 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <span className="lm-placard">
            The collection · {wing === "all" ? "seven categories" : WINGS[wing].story}
          </span>
          <h1 className="lm-h1-page">{wing === "all" ? "UX Laws" : WINGS[wing].label}</h1>
          <p className="max-w-[34em] text-[18px] text-ink-soft">
            Laws, principles, effects and rules of thumb — each labelled for what kind of claim it
            really is.{" "}
            {visited.length > 0 && `You’ve seen ${visited.length} of ${EXHIBITS.length}.`}
          </p>
        </div>
        <div className="flex w-full max-w-[360px] flex-col gap-1.5">
          <label htmlFor="lm-collection-search" className="text-[14px] font-semibold">
            Search the collection
          </label>
          <input
            id="lm-collection-search"
            type="search"
            className="lm-field"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. memory, buttons, Fitts"
          />
        </div>
      </div>

      <div className="lm-rule-top flex flex-col gap-4 pt-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            className="lm-chip"
            aria-pressed={wing === "all"}
            onClick={() => setWing("all")}
          >
            All
          </button>
          {WING_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              className="lm-chip"
              aria-pressed={wing === id}
              onClick={() => setWing(id)}
            >
              <WingDot wing={id} />
              {WINGS[id].label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <label className="flex items-center gap-2 text-[14px] font-semibold">
            Kind
            <select
              className="lm-field lm-field-inline"
              value={kind}
              onChange={(event) => setKind(event.target.value)}
            >
              <option value="all">All kinds</option>
              {KINDS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-[14px] font-semibold">
            Sort
            <select
              className="lm-field lm-field-inline"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="number">Exhibit number</option>
              <option value="az">A–Z</option>
              <option value="unseen">Not seen yet first</option>
            </select>
          </label>
          <Switch checked={onlyExperiments} onChange={setOnlyExperiments}>
            Only exhibits with an experiment
          </Switch>
          <Switch checked={onlySaved} onChange={setOnlySaved}>
            Saved ({bookmarks.length})
          </Switch>
        </div>
        <span aria-live="polite" className="lm-placard">
          {shown.length} {shown.length === 1 ? "exhibit" : "exhibits"}
        </span>
      </div>

      {shown.length === 0 ? (
        <div className="lm-empty">
          <strong className="font-display text-2xl">
            Huh. Nothing matches{query ? ` “${query}”` : ""}.
          </strong>
          <p className="text-ink-soft">
            {onlySaved && bookmarks.length === 0
              ? "You haven’t saved any exhibits yet — use Save on any exhibit page."
              : "Try fewer filters or a different word."}
          </p>
          <button type="button" className="lm-btn lm-btn-ink" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="lm-card-grid">
          {shown.map((item) => (
            <ExhibitCard key={item.slug} item={item} seen={visited.includes(item.slug)} />
          ))}
        </div>
      )}
    </div>
  );
}
