// 07 · Flexibility and Efficiency of Use: archive newsletters with menus only vs with shortcuts.
import { useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { secs } from "../labUtils";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

// [from, subject, is a newsletter]
const MAIL = [
  ["Priya Shah", "Lunch on Thursday?", false],
  ["The Daily Fold", "Your Tuesday briefing", true],
  ["Rent Ltd", "December invoice", false],
  ["Gadget Weekly", "10 desk lamps we love", true],
  ["Sam Okafor", "Slides for Friday", false],
  ["Bloom & Co", "Last chance: 20% off bulbs", true],
  ["Dentist", "Reminder: 9 Dec, 10:30", false],
  ["Trailhead Club", "November trail news", true],
];
const MODES = [
  ["menu", "A · Menus only"],
  ["fast", "B · Shortcuts on"],
];
const freshInbox = () =>
  MAIL.map(([from, subject, newsletter], id) => ({ id, from, subject, newsletter }));

function MenuItem({ label, shortcut, onClick }) {
  return (
    <button type="button" className="hl-m-menu-item" onClick={onClick}>
      {label}
      {shortcut && <small>{shortcut}</small>}
    </button>
  );
}

const ArchiveIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="hl-m-icon">
    <path d="M2 4h14v3H2zM3 7v8h12V7M7 10h4" />
  </svg>
);

export function InboxExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("menu");
  const [inbox, setInbox] = useState(freshInbox);
  const [open, setOpen] = useState(null); // id of the message whose menu is open
  const [submenu, setSubmenu] = useState(false);
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState(null);
  const [actions, setActions] = useState(0);
  const [results, setResults] = useState({}); // mode → { time, acts }
  const startedAt = useRef(0);
  const finished = useRef(false);
  const listRef = useRef(null);

  const refill = () => {
    setInbox(freshInbox());
    setOpen(null);
    setSubmenu(false);
    setSelected([]);
    setMessage(null);
    setActions(0);
    startedAt.current = 0;
    finished.current = false;
  };
  const start = (nextMode) => {
    setMode(nextMode);
    refill();
  };

  const tick = () => {
    if (!startedAt.current) startedAt.current = performance.now();
    setActions((count) => count + 1);
    return actions + 1;
  };

  /** Archive messages; only newsletters actually go. Counts as one action. */
  const archive = (ids) => {
    const acts = tick();
    const wrong = inbox.filter((mail) => ids.includes(mail.id) && !mail.newsletter);
    const next = inbox.filter((mail) => !(ids.includes(mail.id) && mail.newsletter));
    setInbox(next);
    setSelected((prev) => prev.filter((id) => next.some((mail) => mail.id === id)));
    setOpen(null);
    setSubmenu(false);
    setMessage(
      wrong.length
        ? {
            ok: false,
            title: "Not a newsletter.",
            text: `${wrong.map((mail) => mail.from).join(", ")} stays in your inbox.`,
          }
        : null,
    );
    if (!next.some((mail) => mail.newsletter) && !finished.current) {
      finished.current = true;
      const run = { time: performance.now() - startedAt.current, acts };
      const all = { ...results, [mode]: run };
      setResults(all);
      setMessage({
        ok: true,
        title: "Inbox clear.",
        text: `${secs(run.time)}, ${run.acts} actions.`,
      });
      say(`Inbox clear. ${secs(run.time)}, ${run.acts} actions.`);
      if (Object.keys(all).length === MODES.length) finishExperiment(hid);
    }
    return next;
  };

  const left = inbox.filter((mail) => mail.newsletter).length;
  const count = Object.keys(results).length;
  const fast = mode === "fast";

  const openSubmenu = () => {
    tick();
    setSubmenu(true);
    focusIn(listRef, ".hl-m-menu-item");
  };

  // Version B only: J/K or arrows move between messages, E archives the focused one.
  function onRowKeyDown(event, id) {
    if (!fast) return;
    const rows = [...listRef.current.querySelectorAll("[data-row]")];
    const k = rows.indexOf(event.currentTarget);
    if (event.key === "j" || event.key === "ArrowDown") {
      event.preventDefault();
      rows[k + 1]?.focus();
    }
    if (event.key === "k" || event.key === "ArrowUp") {
      event.preventDefault();
      rows[k - 1]?.focus();
    }
    if (event.key === "e" || event.key === "E") {
      event.preventDefault();
      archive([id]);
      // Keep focus in the list, on the row that takes this one’s place.
      requestAnimationFrame(() => {
        const remaining = listRef.current?.querySelectorAll("[data-row]") ?? [];
        remaining[Math.min(k, remaining.length - 1)]?.focus();
      });
    }
  }

  const notArchived = () => {
    tick();
    setOpen(null);
    setMessage({ ok: false, title: "That didn’t archive it." });
  };

  return (
    <ExperimentFrame
      number="07"
      name="Inbox clean-up"
      onReset={() => {
        setResults({});
        start("menu");
      }}
      switcher={<ModeSwitch modes={MODES} mode={mode} done={results} onChange={start} />}
      screen={
        <div className="hl-m" ref={listRef}>
          <div className="hl-m-top">
            <span>Inbox</span>
            <small>{inbox.length} messages</small>
          </div>
          {fast && (
            <div className="hl-m-toolbar">
              <small>Tick rows to select several. On a keyboard: J and K move, E archives.</small>
              {selected.length > 0 && (
                <button type="button" className="hl-m-b sm" onClick={() => archive(selected)}>
                  Archive {selected.length} selected
                </button>
              )}
            </div>
          )}
          {!left && (
            <div className="hl-m-pad hl-m-center">
              <b className="hl-m-good">No newsletters left.</b>
            </div>
          )}
          <div>
            {inbox.map((mail) => (
              <div key={mail.id}>
                <div className="hl-m-mail-row">
                  {fast && (
                    <input
                      type="checkbox"
                      aria-label={`Select ${mail.subject}`}
                      checked={selected.includes(mail.id)}
                      onChange={(event) => {
                        tick();
                        setSelected((prev) =>
                          event.target.checked
                            ? [...prev, mail.id]
                            : prev.filter((id) => id !== mail.id),
                        );
                      }}
                    />
                  )}
                  <button
                    type="button"
                    className="hl-z hl-m-mail-open"
                    data-row={mail.id}
                    onKeyDown={(event) => onRowKeyDown(event, mail.id)}
                  >
                    <b>{mail.from}</b>
                    <small>{mail.subject}</small>
                  </button>
                  {fast && (
                    <button
                      type="button"
                      className="hl-m-b o sm"
                      aria-label={`Archive: ${mail.subject}`}
                      title="Archive (E)"
                      onClick={() => archive([mail.id])}
                    >
                      <ArchiveIcon />
                    </button>
                  )}
                  <button
                    type="button"
                    className="hl-m-b o sm"
                    aria-label={`More actions: ${mail.subject}`}
                    aria-expanded={open === mail.id}
                    onClick={() => {
                      tick();
                      setOpen(open === mail.id ? null : mail.id);
                      setSubmenu(false);
                      focusIn(listRef, ".hl-m-menu-item");
                    }}
                  >
                    ⋯
                  </button>
                </div>
                {open === mail.id && (
                  <div className="hl-m-popover">
                    {submenu ? (
                      <>
                        <MenuItem label="Archive" onClick={() => archive([mail.id])} />
                        <MenuItem label="Spam" onClick={notArchived} />
                        <MenuItem label="Projects" onClick={notArchived} />
                      </>
                    ) : (
                      <>
                        {fast && (
                          <MenuItem
                            label="Archive"
                            shortcut="E"
                            onClick={() => archive([mail.id])}
                          />
                        )}
                        <MenuItem label="Mark as read" onClick={notArchived} />
                        <MenuItem label="Move to ›" onClick={openSubmenu} />
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      }
    >
      <div className="hl-card hl-job">
        <span className="hl-placard">Your job</span>
        <b>Archive the four newsletters. Keep the rest.</b>
        <span className="hl-caption">
          {left} left · {actions} actions
        </span>
      </div>
      {message && (
        <Note ok={message.ok} title={message.title}>
          {message.text}
        </Note>
      )}
      {count > 0 && (
        <ResultsTable
          heads={["Version", "Time", "Actions"]}
          rows={MODES.filter(([id]) => results[id]).map(([id, name]) => [
            name,
            secs(results[id].time),
            results[id].acts,
          ])}
        />
      )}
      {!left && (
        <button type="button" className="btn ghost sm hl-start" onClick={refill}>
          Refill the inbox
        </button>
      )}
      {count === 2 ? (
        <Note ok title="What just happened">
          Menus only: {secs(results.menu.time)} and {results.menu.acts} actions. With shortcuts:{" "}
          {secs(results.fast.time)} and {results.fast.acts}. The slow route was still there in B, so
          a newcomer loses nothing, while a regular saves time on every message, every day.
        </Note>
      ) : (
        count === 1 && !left && <p className="hl-caption">Now try the other version.</p>
      )}
    </ExperimentFrame>
  );
}
