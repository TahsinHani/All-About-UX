import { MockHeading, Pin, Spinner } from "./parts";

/** A part of a specimen with a numbered pin that matches a note beside it. */
function Pinned({ n, fit, className = "", style, children }) {
  return (
    <span className={`hl-pinned ${fit ? "fit" : ""} ${className}`} style={style}>
      {children}
      <Pin n={n} />
    </span>
  );
}

function Card({ children, className = "", style }) {
  return (
    <div className="hl-m">
      <div className={`hl-m-pad ${className}`} style={style}>
        {children}
      </div>
    </div>
  );
}

const Ok = ({ children, style }) => (
  <span className="hl-m-ok" style={style}>
    {children}
  </span>
);

/** Before-and-after specimen for each lesson. `good` shows the improved version. */
export function LessonSpecimen({ id, good }) {
  return SPECIMENS[id](good);
}

// One render function per heuristic, taking `good`.
const SPECIMENS = {
  "01": (good) =>
    good ? (
      <Card className="hl-m-stack">
        <MockHeading>Upload a file</MockHeading>
        <span className="hl-m-in hl-m-line">
          <span>quarterly-report.pdf</span>
          <span>24 MB</span>
        </span>
        <Pinned n={2}>
          <span className="hl-m-bar">
            <i style={{ width: "62%" }} />
          </span>
          <small className="hl-m-line" style={{ marginTop: 4 }}>
            <span>62%</span>
            <span>About 4 seconds left</span>
          </small>
        </Pinned>
        <Pinned n={1} fit>
          <span className="hl-m-b busy">
            <Spinner light /> Uploading…
          </span>
        </Pinned>
        <Pinned n={3}>
          <Ok>
            ✓ Uploaded quarterly-report.pdf. <u>View in Shared files</u>
          </Ok>
        </Pinned>
      </Card>
    ) : (
      <Card className="hl-m-stack">
        <MockHeading>Upload</MockHeading>
        <Pinned n={2}>
          <span className="hl-m-in">Choose file</span>
        </Pinned>
        <Pinned n={1} fit>
          <span className="hl-m-b">Upload</span>
        </Pinned>
        <Pinned n={3} className="hl-m-empty">
          <small>(nothing here, ever)</small>
        </Pinned>
      </Card>
    ),

  "02": (good) => (
    <div className="hl-m">
      <Pinned n={2} className="hl-m-display">
        {good ? "Fan bake · 180 °C · Moderate oven" : "MODE 3 · E2+E3 · T=453 K"}
      </Pinned>
      <div className="hl-m-pad hl-m-stack tight">
        <Pinned n={1} className="hl-m-pair">
          {(good
            ? ["Fan bake", "Grill", "Defrost", "Keep warm"]
            : ["Mode 3 · E2+E3", "Mode 1 · E1", "Mode 5 · E0 fan", "HLD-353"]
          ).map((label) => (
            <span key={label} className="hl-m-b o" style={{ fontSize: 14 }}>
              {label}
            </span>
          ))}
        </Pinned>
        <Pinned n={3} fit>
          <span className="hl-m-b">{good ? "Start baking" : "Execute program"}</span>
        </Pinned>
      </div>
    </div>
  ),

  "03": (good) => (
    <div className="hl-m hl-m-backdrop">
      <div className="hl-m-dialog">
        <div className="hl-m-pad hl-m-stack tight">
          <Pinned n={1} className="hl-m-line">
            <b className="hl-m-strong">Welcome to Tasklane</b>
            {good ? (
              <span className="hl-m-x" aria-hidden="true">
                ×
              </span>
            ) : (
              <span />
            )}
          </Pinned>
          <small>Step 2 of 7</small>
          <MockHeading>How big is your team?</MockHeading>
          <span className="hl-m-row">
            <span className="hl-m-b o">Just me</span>
            <span className="hl-m-b o">2–10</span>
            <span className="hl-m-b o">11–50</span>
          </span>
          <Pinned n={2} className="hl-m-line">
            {good ? <span className="hl-m-b o">Back</span> : <span />}
            <span className="hl-m-row">
              {good && <span className="hl-m-b l">Skip for now</span>}
              <span className="hl-m-b">Continue</span>
            </span>
          </Pinned>
          <Pinned n={3}>
            <small>
              {good
                ? "You can change this later in Settings."
                : "These choices can’t be changed after setup."}
            </small>
          </Pinned>
        </div>
      </div>
    </div>
  ),

  "04": (good) => {
    const dialog = (question, left, right, primaryLeft) => (
      <span className="hl-m-box tight">
        <b className="hl-m-strong" style={{ fontSize: 14 }}>
          {question}
        </b>
        <span className="hl-m-row end">
          <span className={`hl-m-b sm ${primaryLeft ? "" : "o"}`}>{left}</span>
          <span className={`hl-m-b sm ${primaryLeft ? "o" : ""}`}>{right}</span>
        </span>
      </span>
    );
    return good ? (
      <Card className="hl-m-stack tight">
        <Pinned n={1}>{dialog("Save changes to “Budget”?", "Don’t save", "Save")}</Pinned>
        <Pinned n={2}>{dialog("Save changes to “Trip notes”?", "Don’t save", "Save")}</Pinned>
        <Pinned n={3}>{dialog("Save changes to “Logo”?", "Don’t save", "Save")}</Pinned>
      </Card>
    ) : (
      <Card className="hl-m-stack tight">
        <Pinned n={2}>{dialog("Save changes to “Budget”?", "Don’t save", "Save")}</Pinned>
        <Pinned n={1}>{dialog("Keep edits to “Trip notes”?", "Keep", "Discard", true)}</Pinned>
        <Pinned n={3}>{dialog("Apply changes to “Logo”?", "Apply", "Revert")}</Pinned>
      </Card>
    );
  },

  "05": (good) => (
    <Card className="hl-m-form">
      <MockHeading>Book a delivery</MockHeading>
      <Pinned n={1}>
        <span className="hl-m-lbl">Delivery date</span>
        {good ? (
          <span className="hl-m-in hl-m-line">
            <span>Thu 12 Dec</span>
            <span aria-hidden="true">▦</span>
          </span>
        ) : (
          <span className="hl-m-in">DD/MM/YYYY</span>
        )}
      </Pinned>
      <Pinned n={2}>
        <span className="hl-m-lbl">Parcels</span>
        <span className="hl-m-in hl-m-line" style={{ maxWidth: 160 }}>
          <span>{good ? "1" : "0"}</span>
          {good && <span>− +</span>}
        </span>
      </Pinned>
      <Pinned n={3} style={{ marginTop: 14 }}>
        <span className={`hl-m-row ${good ? "apart" : ""}`}>
          <span className="hl-m-b">Confirm booking</span>
          <span className={`hl-m-b ${good ? "l" : ""}`}>Cancel booking</span>
        </span>
      </Pinned>
    </Card>
  ),

  "06": (good) => (
    <Card className="hl-m-stack tight">
      <MockHeading>Reorder</MockHeading>
      {good ? (
        <>
          <Pinned n={1} className="hl-m-box">
            <small>
              <b className="hl-m-strong">Your last order · 25 Nov</b>
            </small>
            {["Oat milk", "Sourdough loaf", "Free-range eggs, 6"].map((item) => (
              <span key={item} className="hl-m-line" style={{ fontSize: 14 }}>
                {item}
                <span className="hl-m-link plain">Add</span>
              </span>
            ))}
            <span className="hl-m-b" style={{ marginTop: 6 }}>
              Add all 5
            </span>
          </Pinned>
          <Pinned n={2}>
            <span className="hl-m-in">Search</span>
            <span className="hl-m-row" style={{ marginTop: 6 }}>
              <small className="hl-m-pill">oat milk</small>
              <small className="hl-m-pill">basil</small>
            </span>
          </Pinned>
        </>
      ) : (
        <>
          <Pinned n={1}>
            <span className="hl-m-in">Search 12,000 products</span>
          </Pinned>
          <Pinned n={2}>
            <span className="hl-m-lbl first">Order number (from your email)</span>
            <span className="hl-m-in" />
          </Pinned>
        </>
      )}
      <Pinned n={3} className="hl-m-tabbar">
        {[
          ["M4 6h14l-2 9H6z", "Basket"],
          ["M5 5h12v12H5z", "Orders"],
          ["M11 3v16M3 11h16", "Offers"],
          ["M4 11a7 7 0 1014 0 7 7 0 00-14 0", "Account"],
        ].map(([path, name]) => (
          <span key={name}>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path d={path} />
            </svg>
            {good ? name : ""}
          </span>
        ))}
      </Pinned>
    </Card>
  ),

  "07": (good) => (
    <div className="hl-m">
      <div className="hl-m-top">
        <span>Inbox</span>
        <small>8 messages</small>
      </div>
      <div className="hl-m-pad hl-m-stack tighter">
        {["The Daily Fold · Your Tuesday briefing", "Priya Shah · Lunch on Thursday?"].map(
          (text, k) => {
            const row = (
              <>
                <small style={{ flex: 1, color: "#1d1f24" }}>{text}</small>
                {good && <span className="hl-m-b o sm">Archive</span>}
                <span className="hl-m-b o sm">⋯</span>
              </>
            );
            return k === 0 && good ? (
              <Pinned key={text} n={2} className="hl-m-mail">
                {row}
              </Pinned>
            ) : (
              <span key={text} className="hl-m-mail">
                {row}
              </span>
            );
          },
        )}
        <Pinned n={good ? 3 : 1} className="hl-m-menu">
          {good ? (
            <>
              <span className="hl-m-line">
                Archive<small>E</small>
              </span>
              <span>Mark as read</span>
              <span>Move to ›</span>
            </>
          ) : (
            <>
              <span>Mark as read</span>
              <span>Move to ›</span>
              <span style={{ paddingLeft: 14, color: "#5b606b" }}>Archive · Spam · Projects</span>
            </>
          )}
        </Pinned>
        <Pinned n={good ? 1 : 2}>
          <small>
            {good
              ? "Shift-click to select several · E archives them all"
              : "No shortcuts. No multi-select."}
          </small>
        </Pinned>
        {!good && (
          <Pinned n={3}>
            <span className="hl-m-in">Search mail</span>
          </Pinned>
        )}
      </div>
    </div>
  ),

  "08": (good) =>
    good ? (
      <div className="hl-m hl-m-board">
        <div className="hl-m-pad hl-m-stack tight">
          <Pinned n={1} className="hl-m-stack tight">
            {[
              ["14:07", "Leeds", 7],
              ["14:12", "York", 3],
              ["14:15", "Hull", 11],
            ].map(([time, place, platform]) => (
              <span key={place} className="hl-board-row">
                <b className="hl-board-time">{time}</b>
                <b style={{ fontSize: 20 }}>{place}</b>
                <span>
                  Platform <b style={{ fontSize: 20 }}>{platform}</b>
                </span>
              </span>
            ))}
          </Pinned>
          <Pinned n={2}>
            <small className="hl-board-soft">More departures ›</small>
          </Pinned>
          <Pinned n={3} className="hl-board-notice">
            Lift to platform 4 is out of order. Use platform 3 ramp.
          </Pinned>
        </div>
      </div>
    ) : (
      <div className="hl-m hl-m-board busy">
        <div className="hl-board-busy">
          <Pinned n={1} className="hl-board-ads">
            <span style={{ background: "#e8336d" }}>2 for 1 coffee at Platform Café</span>
            <span style={{ background: "#26b5a6" }}>Get the RailGo app · win Paris</span>
          </Pinned>
          <Pinned n={2} className="hl-board-dense">
            {[
              ["14:07", "Leeds", "Wakefield, Dewsbury, Batley", "Northline", "7"],
              ["14:12", "York", "Pontefract, Castleford", "CrossCountry", "3"],
              ["14:15", "Hull", "Selby, Howden, Brough", "TransPennine", "11"],
            ].map((row) => (
              <span key={row[1]} className="hl-board-dense-row">
                {row.map((cell, k) => (
                  <span key={k}>{cell}</span>
                ))}
              </span>
            ))}
          </Pinned>
          <Pinned n={3} className="hl-board-ticker">
            ⚠ Engineering works 23–24 Dec · Mind the gap · Weather 7 °C · Free Wi-Fi
          </Pinned>
        </div>
      </div>
    ),

  "09": (good) => (
    <Card className="hl-m-form">
      <MockHeading>Create your account</MockHeading>
      {!good && (
        <Pinned n={1} className="hl-m-alert">
          Error 0x8004: request rejected.
        </Pinned>
      )}
      <Pinned n={good ? 1 : 2}>
        <span className="hl-m-lbl">Username</span>
        <span className={`hl-m-in ${good ? "invalid" : ""}`}>{good ? "sam okafor" : ""}</span>
        {good && <span className="hl-m-err">⚠ Usernames can’t contain spaces.</span>}
      </Pinned>
      {good && (
        <Pinned n={2} fit>
          <span className="hl-m-b o sm" style={{ marginTop: 4 }}>
            Use sam_okafor
          </span>
        </Pinned>
      )}
      <Pinned n={3}>
        <span className="hl-m-lbl">Password</span>
        <span className="hl-m-in">{good ? "sunflower" : ""}</span>
        {good ? (
          <span className="hl-m-err">
            ⚠ Use at least 10 characters, including a number. You have 9, and no number yet.
          </span>
        ) : (
          <span className="hl-m-ghost-hint" />
        )}
      </Pinned>
      <span className="hl-m-b start" style={{ marginTop: 12 }}>
        Create account
      </span>
    </Card>
  ),

  10: (good) => (
    <Card className="hl-m-form">
      <MockHeading>Send a parcel abroad</MockHeading>
      <small>To: Lyon, France · 0.6 kg</small>
      <Pinned n={good ? 1 : 3}>
        <span className="hl-m-line bottom">
          <span className="hl-m-lbl">Commodity code</span>
          {good && <span className="hl-m-link">What’s this?</span>}
        </span>
        {good && (
          <small className="hl-m-tip">
            A number customs use to recognise what’s inside. Look yours up below.
          </small>
        )}
        <span className="hl-m-in">{good ? "6110.11" : ""}</span>
      </Pinned>
      {good ? (
        <Pinned n={2} className="hl-m-box flat">
          <span>
            <small>What are you sending?</small> <b>jumper</b>
          </span>
          <span className="hl-m-line">
            Jumper or cardigan, wool<b>6110.11</b>
          </span>
        </Pinned>
      ) : (
        <Pinned n={2} className="hl-m-box flat muted">
          International Shipping Guide · v4.2 · 38 pages
          <br />
          7. Tariff classification under the Harmonised System…
        </Pinned>
      )}
      <Pinned n={good ? 3 : 1} style={{ marginTop: 10 }}>
        <small>
          {good ? (
            <>
              <u className="hl-m-link">Full shipping guide</u> for anything else
            </>
          ) : (
            <>
              Questions? <u className="hl-m-link">Visit our Help centre</u>
            </>
          )}
        </small>
      </Pinned>
    </Card>
  ),
};
