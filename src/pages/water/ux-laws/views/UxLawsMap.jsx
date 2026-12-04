// The connections map: every connected exhibit in a column per category, with lines for how
// they relate. On small screens it becomes a picker plus a list of the chosen exhibit's links.
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "../../../../components/Link";
import {
  CONNECTIONS,
  CONNECTION_KINDS,
  CONNECTION_ORDER,
} from "../../../../data/water/ux-laws/connections";
import { EXHIBITS } from "../../../../data/water/ux-laws/exhibits";
import { WINGS, WING_ORDER } from "../../../../data/water/ux-laws/wings";
import { Icon } from "../components/icons";
import { ConnectionLine, Switch, WingDot } from "../components/ui";
import { connectionsOf, exhibit, exhibitLabel, mapName } from "../uxLawsData";
import { uxLaws } from "../uxLawsPaths";
import { useUxLaws } from "../state/uxLawsStore";

const ROW_HEIGHT = 46;
const HEADER_HEIGHT = 70;
const CONNECTED = new Set(CONNECTIONS.flatMap((link) => [link.a, link.b]));

/** A ref for an element plus its current width, kept up to date as it resizes. */
function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(1200);
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    setWidth(element.clientWidth);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}

/** The chosen exhibit and its connections; shown beside the map, or under the picker. */
function FocusPanel({ item, links, kinds, onPick }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="lm-placard flex items-center gap-2">
        <WingDot wing={item.wing} />
        {exhibitLabel(item)} · {WINGS[item.wing].label}
      </span>
      <h2 className="lm-h1-panel">{item.name}</h2>
      <p className="text-[16px] text-ink-soft">{item.hook}</p>
      <span className="lm-placard">
        {links.length} connection{links.length === 1 ? "" : "s"} shown
      </span>
      <ul className="lm-focus-list">
        {CONNECTION_ORDER.filter((kind) => kinds.includes(kind))
          .flatMap((kind) => links.filter((link) => link.type === kind))
          .map((link) => (
            <li key={link.other}>
              <button type="button" onClick={() => onPick(link.other)}>
                <span className="lm-placard flex items-center gap-2 text-signal-text">
                  <ConnectionLine
                    width={26}
                    kind={link.type}
                    dash={CONNECTION_KINDS[link.type].dash}
                  />
                  {CONNECTION_KINDS[link.type].label}
                </span>
                <strong className="font-display text-[19px]">{exhibit(link.other).name}</strong>
                <span className="text-[14px] leading-snug text-ink-soft">{link.note}</span>
              </button>
            </li>
          ))}
      </ul>
      <Link to={uxLaws(item.slug)} className="lm-btn lm-btn-ink self-start">
        Open this exhibit
        <Icon name="arrowRight" size={18} />
      </Link>
    </div>
  );
}

export function UxLawsMap({ focus }) {
  const { visited } = useUxLaws();
  const [selected, setSelected] = useState(exhibit(focus) ? focus : "hicks-law");
  const [kinds, setKinds] = useState(CONNECTION_ORDER);
  const [onlyFlagships, setOnlyFlagships] = useState(false);
  const [boardRef, boardWidth] = useWidth();

  // Follow the URL when it names another exhibit ("water/laws/map/<slug>").
  const [lastFocus, setLastFocus] = useState(focus);
  if (focus !== lastFocus) {
    setLastFocus(focus);
    if (exhibit(focus)) setSelected(focus);
  }

  const shown = useMemo(
    () =>
      EXHIBITS.filter(
        (item) =>
          CONNECTED.has(item.slug) && (!onlyFlagships || item.flagship || item.slug === selected),
      ),
    [onlyFlagships, selected],
  );
  const columnWidth = boardWidth / WING_ORDER.length;
  const columns = WING_ORDER.map((wing) => shown.filter((item) => item.wing === wing));
  const positions = {};
  columns.forEach((items, column) =>
    items.forEach((item, row) => {
      positions[item.slug] = {
        x: (column + 0.5) * columnWidth,
        y: HEADER_HEIGHT + row * ROW_HEIGHT + ROW_HEIGHT / 2,
      };
    }),
  );
  const boardHeight =
    HEADER_HEIGHT + Math.max(...columns.map((items) => items.length)) * ROW_HEIGHT + 24;
  const lines = CONNECTIONS.filter(
    (link) => kinds.includes(link.type) && positions[link.a] && positions[link.b],
  );
  const links = connectionsOf(selected).filter((link) => kinds.includes(link.type));
  const linked = new Set(links.map((link) => link.other));
  const item = exhibit(selected);

  const toggleKind = (kind) =>
    setKinds((list) =>
      list.includes(kind) ? list.filter((other) => other !== kind) : [...list, kind],
    );

  const panel = <FocusPanel item={item} links={links} kinds={kinds} onPick={setSelected} />;

  return (
    <div className="flex flex-col gap-6 pb-20 pt-10">
      <div className="lm-wrap flex flex-col gap-4">
        <span className="lm-placard">Connections map · the floor plan</span>
        <h1 className="lm-h1-page">How the laws relate</h1>
        <p className="max-w-[40em] text-[18px] text-ink-soft">
          Some principles work together, some share ground and get confused, and some pull in
          opposite directions. Pick any exhibit to see its relationships.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Show relationship types">
            {CONNECTION_ORDER.map((kind) => (
              <button
                key={kind}
                type="button"
                className="lm-chip lm-chip-kind"
                aria-pressed={kinds.includes(kind)}
                onClick={() => toggleKind(kind)}
              >
                <ConnectionLine
                  width={34}
                  kind={kind}
                  dash={CONNECTION_KINDS[kind].dash}
                  strokeWidth={CONNECTION_KINDS[kind].width}
                />
                {CONNECTION_KINDS[kind].label}{" "}
                <span className="hidden text-ink-muted sm:inline">
                  · {CONNECTION_KINDS[kind].short.toLowerCase()}
                </span>
              </button>
            ))}
          </div>
          <Switch checked={onlyFlagships} onChange={setOnlyFlagships}>
            Only the 12 flagships
          </Switch>
        </div>
      </div>

      {/* Small screens: a picker and the chosen exhibit's connections. */}
      <div className="lm-wrap flex flex-col gap-4 lg:hidden">
        <label className="flex flex-col gap-1.5 text-[14px] font-semibold">
          Jump to an exhibit
          <select
            className="lm-field"
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
          >
            {WING_ORDER.map((wing) => (
              <optgroup key={wing} label={WINGS[wing].label}>
                {shown
                  .filter((other) => other.wing === wing)
                  .map((other) => (
                    <option key={other.slug} value={other.slug}>
                      {other.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="lm-panel">{panel}</div>
      </div>

      {/* Large screens: the full map with the panel beside it. */}
      <div className="lm-wrap hidden gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_340px]">
        <div ref={boardRef} className="lm-map-board" style={{ height: boardHeight }}>
          {WING_ORDER.map((wing, column) => (
            <div
              key={wing}
              className="lm-map-column"
              style={{ left: column * columnWidth, width: columnWidth }}
            >
              <span className="flex items-center gap-1.5 text-[12px] font-semibold leading-tight">
                <WingDot wing={wing} />
                {WINGS[wing].label}
              </span>
            </div>
          ))}
          <svg
            className="pointer-events-none absolute inset-0"
            width={boardWidth}
            height={boardHeight}
            aria-hidden="true"
          >
            {lines.map((link, index) => {
              const from = positions[link.a];
              const to = positions[link.b];
              const active = link.a === selected || link.b === selected;
              const kind = CONNECTION_KINDS[link.type];
              // Links within one column bow out sideways so they don't run along the column.
              const bow = Math.abs(to.x - from.x) < 1 ? 60 : 0;
              const midX = from.x + (to.x - from.x) / 2 + bow;
              return (
                <path
                  key={index}
                  d={`M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`}
                  fill="none"
                  stroke={`var(--lm-rel-${link.type})`}
                  strokeWidth={active ? kind.width + 0.5 : 1.25}
                  strokeDasharray={kind.dash}
                  strokeLinecap="round"
                  opacity={active ? 1 : 0.16}
                  style={{ transition: "opacity 200ms" }}
                />
              );
            })}
          </svg>
          {shown.map((other) => {
            const at = positions[other.slug];
            if (!at) return null;
            const isSelected = other.slug === selected;
            return (
              <button
                key={other.slug}
                type="button"
                onClick={() => setSelected(other.slug)}
                aria-pressed={isSelected}
                title={other.name}
                className={`lm-map-node ${other.flagship ? "flagship" : ""}`}
                style={{
                  left: at.x,
                  top: at.y,
                  maxWidth: columnWidth - 8,
                  opacity: isSelected || linked.has(other.slug) ? 1 : 0.55,
                }}
              >
                {mapName(other.slug)}
                {visited.includes(other.slug) ? " ·" : ""}
              </button>
            );
          })}
        </div>
        <aside className="lm-panel self-start lg:sticky lg:top-24">{panel}</aside>
      </div>
      <p className="lm-wrap lm-caption">
        Bold names have a full interactive exhibit. A dot after a name means you’ve visited it.
      </p>
    </div>
  );
}
