import { useEffect, useRef, useState } from "react";
import { useProgress } from "../../app/progress/useProgress";
import { Arrow } from "../ui";

/**
 * A tabbed reference: a vertical list of topics and one detail panel.
 * Reading every topic completes the fragment.
 *
 * @param {Array}    items     Topics. Each needs `name` and `short`; other keys are read via `fields`.
 * @param {Array}    fields    [{ key, label }] — which item keys to show, in order.
 *                             A key whose value is an array renders as a bullet list.
 * @param {string}   fragment  Progress fragment id completed when all topics are read.
 * @param {string}   label     Accessible name of the tab list.
 * @param {string}   idPrefix  Unique prefix for tab and panel ids.
 * @param {string}   noun      Word used on the "Next …" button, e.g. "heuristic".
 * @param {Function} badge     (item, index) → the number or symbol shown beside each topic.
 * @param {Function} footer    (item) → content shown under the fields (optional).
 */
export function Codex({
  items,
  fields,
  fragment,
  label,
  idPrefix,
  noun,
  badge = (_, index) => index + 1,
  footer,
}) {
  const [active, setActive] = useState(0);
  const [read, setRead] = useState(() => new Set([0]));
  const { complete, isDone } = useProgress();
  const tabRefs = useRef([]);
  const item = items[active];
  const last = items.length - 1;

  useEffect(() => {
    if (read.size === items.length && !isDone(fragment)) complete(fragment);
  }, [read, items.length, fragment, complete, isDone]);

  const open = (index, moveFocus = false) => {
    setActive(index);
    setRead((prev) => new Set(prev).add(index));
    if (moveFocus) tabRefs.current[index]?.focus();
  };

  const onTabKeyDown = (event) => {
    const keyTargets = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in keyTargets)) return;
    event.preventDefault();
    let next = keyTargets[event.key];
    if (next < 0) next = last;
    if (next > last) next = 0;
    open(next, true);
  };

  return (
    <div className="codex">
      <div
        className="codex-tabs"
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        onKeyDown={onTabKeyDown}
      >
        {items.map((topic, index) => (
          <button
            key={topic.name}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            role="tab"
            id={`${idPrefix}-tab-${index}`}
            aria-controls={`${idPrefix}-panel`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => open(index)}
            className={read.has(index) ? "seen" : ""}
          >
            <span className="cx-n">{badge(topic, index)}</span>
            <span className="cx-name">{topic.name}</span>
            {read.has(index) && <span className="vh">(read)</span>}
          </button>
        ))}
      </div>
      <div
        className="codex-panel"
        role="tabpanel"
        id={`${idPrefix}-panel`}
        aria-labelledby={`${idPrefix}-tab-${active}`}
        tabIndex={0}
      >
        <div className="cx-head">
          <span className="cx-big" aria-hidden="true">
            {badge(item, active)}
          </span>
          <div>
            <h3>{item.name}</h3>
            <p className="cx-short">{item.short}</p>
          </div>
        </div>
        <dl className="cx-grid">
          {fields.map(({ key, label: fieldLabel }) => (
            <div key={key}>
              <dt>{fieldLabel}</dt>
              <dd>
                {Array.isArray(item[key]) ? (
                  <ul>
                    {item[key].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  item[key]
                )}
              </dd>
            </div>
          ))}
        </dl>
        {footer && <div className="cx-foot">{footer(item)}</div>}
        <div className="cx-nav">
          <button className="btn ghost" onClick={() => open(active === 0 ? last : active - 1)}>
            ← Previous
          </button>
          <span className="small muted" aria-live="polite">
            {read.size}
            {` of ${items.length} read`}
          </span>
          <button className="btn" onClick={() => open(active === last ? 0 : active + 1)}>
            {`Next ${noun} `}
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}
