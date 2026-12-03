import { Spinner } from "./parts";

const ICONS = [
  ["Trips", <path key="p" d="M3 8h16v10H3zM8 8V5h6v3" />],
  [
    "Search",
    <>
      <circle cx="9.5" cy="9.5" r="5.5" />
      <path d="M14 14l5 5" />
    </>,
  ],
  ["Saved", <path key="p" d="M6 3h10v16l-5-4-5 4z" />],
  ["Alerts", <path key="p" d="M6 16V10a5 5 0 0110 0v6l2 2H4z" />],
  [
    "Account",
    <>
      <circle cx="11" cy="8" r="4" />
      <path d="M3 20a8 8 0 0116 0" />
    </>,
  ],
];

const Icon = ({ children }) => (
  <svg className="hl-m-icon" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
    {children}
  </svg>
);

const ALL_SETTINGS = [
  "Exposure",
  "Contrast",
  "Highlights",
  "Shadows",
  "Whites",
  "Blacks",
  "Texture",
  "Clarity",
  "Dehaze",
  "Vibrance",
  "Saturation",
  "Tone curve",
  "HSL",
  "Split tone",
  "Sharpen",
  "Noise",
  "Lens",
  "Geometry",
];

/** One of the two designs in a Usability Showdown round, by design id. */
export function ShowdownSpecimen({ design }) {
  return <div className="hl-m hl-m-show">{DESIGNS[design]?.()}</div>;
}

const DESIGNS = {
  confirm: () => (
    <div className="hl-m-box narrow">
      <b>Delete this draft?</b>
      <span className="hl-m-row end">
        <span className="hl-m-b o">Cancel</span>
        <span className="hl-m-b">Delete</span>
      </span>
    </div>
  ),
  undo: () => (
    <div className="hl-m-fill hl-m-stack tighter">
      <small style={{ textDecoration: "line-through" }}>Re: Friday plans</small>
      <div className="hl-m-snackbar">
        Draft deleted <u>Undo</u>
      </div>
    </div>
  ),
  typed: () => (
    <div className="hl-m-box">
      <b>Delete “Atlas redesign”?</b>
      <small>Removes 2,318 files for 40 people.</small>
      <span className="hl-m-in">Type Atlas redesign to confirm</span>
      <span className="hl-m-b busy">Delete project</span>
    </div>
  ),
  spin: () => (
    <div className="hl-m-center">
      <Spinner size={30} />
      <small>Uploading…</small>
    </div>
  ),
  bar: () => (
    <div className="hl-m-fill hl-m-stack tighter">
      <small>holiday-film.mp4</small>
      <span className="hl-m-bar">
        <i style={{ width: "38%" }} />
      </span>
      <small className="hl-m-line">
        <span>0.8 of 2 GB</span>
        <span>About 9 min left</span>
      </small>
    </div>
  ),
  all: () => (
    <div className="hl-m-settings">
      {ALL_SETTINGS.map((name) => (
        <span key={name}>
          {name}
          <span>0</span>
        </span>
      ))}
      <small>…and 22 more</small>
    </div>
  ),
  adv: () => (
    <div className="hl-m-settings few">
      {["Exposure", "Contrast", "Saturation", "Crop"].map((name) => (
        <span key={name}>
          {name}
          <span>0</span>
        </span>
      ))}
      <span className="hl-m-link plain">Advanced settings ›</span>
    </div>
  ),
  icons: () => (
    <div className="hl-m-row wide">
      {ICONS.map(([name, shape]) => (
        <Icon key={name}>{shape}</Icon>
      ))}
    </div>
  ),
  labels: () => (
    <div className="hl-m-row">
      {ICONS.map(([name, shape]) => (
        <span key={name} className="hl-m-labelled">
          <Icon>{shape}</Icon>
          {name}
        </span>
      ))}
    </div>
  ),
  code: () => <div className="hl-m-code-error">Error 402: TRANSACTION_FAILED</div>,
  plain: () => (
    <div className="hl-m-box danger">
      <b>Your bank declined this card.</b>
      <small>Try another card, or contact your bank.</small>
      <span className="hl-m-b o">Use another card</span>
    </div>
  ),
};
