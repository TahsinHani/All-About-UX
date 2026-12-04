// Search across exhibits, games and the map. Opens with the Search button, Ctrl/⌘ K, or "/".
import { useEffect, useMemo, useRef, useState } from "react";
import { EXHIBITS } from "../../../../data/water/ux-laws/exhibits";
import { GAMES } from "../../../../data/water/ux-laws/games";
import { WINGS } from "../../../../data/water/ux-laws/wings";
import { useRouter } from "../../../../app/router/useRouter";
import { Icon } from "../components/icons";
import { WingDot } from "../components/ui";
import { uxLaws } from "../uxLawsPaths";

const ENTRIES = [
  ...EXHIBITS.map((item) => ({
    to: uxLaws(item.slug),
    title: item.name,
    meta: `${item.type} · ${WINGS[item.wing].label}${item.flagship ? " · Try it" : ""}`,
    wing: item.wing,
    text: `${item.name} ${item.hook} ${item.summary} ${item.type} ${WINGS[item.wing].label} ${WINGS[item.wing].story}`,
  })),
  ...GAMES.map((item) => ({
    to: uxLaws("play", item.id),
    title: item.name,
    meta: "Game",
    text: `${item.name} ${item.blurb} game play`,
  })),
  {
    to: uxLaws("map"),
    title: "Connections map",
    meta: "Page",
    text: "map connections relations complementary overlapping competing",
  },
];

/** Best matches for `query`: every word must appear; names starting with it rank first. */
function search(query) {
  const words = query.trim().toLowerCase();
  if (!words) {
    return ENTRIES.filter((entry) => entry.meta.includes("Try it") || entry.meta === "Game").slice(
      0,
      8,
    );
  }
  const terms = words.split(/\s+/);
  return ENTRIES.map((entry) => {
    const title = entry.title.toLowerCase();
    if (!terms.every((term) => entry.text.toLowerCase().includes(term))) return null;
    return {
      entry,
      score: (title.startsWith(words) ? 3 : 0) + (title.includes(words) ? 2 : 0) + 1,
    };
  })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((match) => match.entry);
}

export function SearchDialog({ onClose }) {
  const { go } = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const results = useMemo(() => search(query), [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const open = (to) => {
    onClose();
    go(to);
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      open(results[active].to);
    } else if (event.key === "Tab") {
      // Keep focus in the search box while the dialog is open.
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="lm-search-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search UX Laws"
        className="lm-anim-drop lm-search"
        onKeyDown={onKeyDown}
      >
        <div className="lm-search-head">
          <Icon name="search" size={20} />
          <label htmlFor="lm-search-input" className="vh">
            Search UX laws, games and pages
          </label>
          <input
            id="lm-search-input"
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder="Search laws, effects, games…"
            autoComplete="off"
            role="combobox"
            aria-expanded="true"
            aria-controls="lm-search-results"
            aria-activedescendant={results[active] ? `lm-result-${active}` : undefined}
          />
          <button type="button" onClick={onClose} className="lm-icon-btn" aria-label="Close search">
            <Icon name="x" size={20} />
          </button>
        </div>
        <ul id="lm-search-results" role="listbox" className="lm-search-results">
          {!query && (
            <li className="lm-placard px-4 pb-1 pt-3" role="presentation">
              Things to try
            </li>
          )}
          {results.map((entry, index) => (
            <li
              key={entry.to}
              id={`lm-result-${index}`}
              role="option"
              aria-selected={index === active}
            >
              <button
                type="button"
                onClick={() => open(entry.to)}
                onMouseEnter={() => setActive(index)}
                tabIndex={-1}
                className={index === active ? "active" : ""}
              >
                {entry.wing ? <WingDot wing={entry.wing} /> : <Icon name="gamepad" size={14} />}
                <span className="flex min-w-0 flex-col">
                  <strong className="font-display text-[18px]">{entry.title}</strong>
                  <span className="lm-placard">{entry.meta}</span>
                </span>
              </button>
            </li>
          ))}
          {query && results.length === 0 && (
            <li className="px-4 py-6 text-ink-soft">
              Nothing matches “{query}”. Try “memory”, “buttons” or “choices”.
            </li>
          )}
        </ul>
        <div className="lm-caption lm-search-foot">↑ ↓ to move · Enter to open · Esc to close</div>
      </div>
    </div>
  );
}
