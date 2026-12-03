// Building blocks shared by the Heuristics Lab pages, experiments and games.
import { Link } from "../../../../components/Link";
import { LEVELS, heuristic, lab, level } from "../labUtils";
import { useLab } from "../state/LabContext";

/** Graph-paper "light table" that holds a specimen, experiment or game screen. */
export function Stage({ title, action, children, className = "" }) {
  return (
    <div className={`hl-stage ${className}`}>
      {(title || action) && (
        <div className="hl-stage-h">
          <span className="hl-placard">{title}</span>
          {action}
        </div>
      )}
      <div className="hl-stage-b">{children}</div>
    </div>
  );
}

/** Result message: `ok` for right answers, otherwise a softer "not quite". */
export function Note({ ok, title, children }) {
  return (
    <div className={`feedback hl-note ${ok ? "good" : ""}`}>
      <strong>{title}</strong>
      {children && <span className="hl-soft">{children}</span>}
    </div>
  );
}

export function ResetButton({ onClick }) {
  return (
    <button type="button" className="btn quiet sm" onClick={onClick}>
      Reset
    </button>
  );
}

/** Segmented switch between the versions of an experiment. `done` marks finished versions. */
export function ModeSwitch({ modes, mode, done = {}, onChange, disabled, label = "Version" }) {
  return (
    <div className="hl-seg" role="group" aria-label={label}>
      {modes.map(([id, name]) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === mode}
          disabled={disabled}
          onClick={() => onChange(id)}
        >
          {name}
          {done[id] !== undefined && " ✓"}
        </button>
      ))}
    </div>
  );
}

export function ResultsTable({ heads, rows }) {
  return (
    <div className="hl-scroll">
      <table className="hl-table">
        <thead>
          <tr>
            {heads.map((head) => (
              <th key={head} scope="col">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Three bars that fill as a heuristic goes from Seen to Practised to Strong. */
export function Meter({ value }) {
  return (
    <span className="hl-meter" aria-hidden="true">
      {[1, 2, 3].map((step) => (
        <i key={step} className={step <= value ? "on" : ""} />
      ))}
    </span>
  );
}

/** "03 User Control and Freedom" as a link to its lesson. */
export function HeuristicChip({ id }) {
  const item = heuristic(id);
  if (!item.pub) {
    return (
      <span className="hl-chip dim">
        {id} {item.name} <span className="hl-soon">Soon</span>
      </span>
    );
  }
  return (
    <Link to={lab(id)} className="hl-chip">
      {id} {item.name}
    </Link>
  );
}

export function HeuristicCard({ item }) {
  const { state } = useLab();
  if (!item.pub) {
    return (
      <div className="hl-card dim">
        <span className="hl-num">{item.id}</span>
        <h3>{item.name}</h3>
        <p className="hl-soft">“{item.handle}”</p>
        <span className="hl-soon">Coming soon</span>
      </div>
    );
  }
  const value = level(state, item.id);
  return (
    <Link to={lab(item.id)} className="hl-card">
      <span className="hl-num">{item.id}</span>
      <h3>{item.name}</h3>
      <p className="hl-soft">“{item.handle}”</p>
      <span className="hl-card-foot">
        <span className="hl-placard">{LEVELS[value]}</span>
        <Meter value={value} />
      </span>
    </Link>
  );
}

/** Card for a game or case study that isn't built yet. */
export function SoonCard({ kicker, title, children }) {
  return (
    <div className="hl-card dim">
      {kicker ? (
        <span className="hl-placard">{kicker}</span>
      ) : (
        <span className="hl-soon">Coming soon</span>
      )}
      <h3>{title}</h3>
      {children}
    </div>
  );
}

/** Page header used by every Lab page except the Lab home. */
export function LabHero({ crumb, title, children }) {
  return (
    <section className="hl-hero wrap">
      {crumb && <p className="hl-placard">{crumb}</p>}
      <h1>{title}</h1>
      {children}
    </section>
  );
}
