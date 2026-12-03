// 10 · Help and Documentation: find a customs code in a help-centre guide vs help beside the field.
import { useRef, useState } from "react";
import { ExperimentFrame } from "../components/ExperimentFrame";
import { ModeSwitch, Note, ResultsTable } from "../components/ui";
import { secs } from "../labUtils";
import { MockHeading } from "../specimens/parts";
import { useLab } from "../state/LabContext";
import { focusIn } from "../useTimers";

const TARIFF = [
  ["4202.32", "Articles of a kind normally carried in the pocket or handbag"],
  ["4901.99", "Printed books, brochures, leaflets and similar printed matter"],
  ["6109.10", "T-shirts, singlets and other vests, knitted or crocheted, of cotton"],
  ["6110.20", "Jerseys, pullovers, cardigans, waistcoats and similar articles, knitted, of cotton"],
  ["6110.11", "Jerseys, pullovers, cardigans, waistcoats and similar articles, knitted, of wool"],
  ["6912.00", "Ceramic tableware, kitchenware, other household articles"],
  ["9503.00", "Tricycles, scooters, dolls and other toys"],
];
const TARIFF_CHAPTER = 6;
const CHAPTERS = [
  [
    "1. About this guide",
    "This guide explains our international shipping services, terms and customs requirements for all destinations.",
  ],
  [
    "2. Service levels",
    "Economy (6–10 working days), Standard (4–6) and Express (1–3). Express is not available to all destinations.",
  ],
  ["3. Packaging requirements", "Use a rigid outer box. Parcels over 30 kg must be palletised."],
  [
    "4. Prohibited and restricted items",
    "Aerosols, loose lithium batteries, perishable food and high-value items need special handling.",
  ],
  [
    "5. Customs declarations (CN22/CN23)",
    "Parcels leaving the customs territory need an electronic declaration. Classification is covered in a later chapter.",
  ],
  [
    "6. Duties and taxes",
    "Recipients may be charged import VAT and duty. Delivered Duty Paid is available for selected countries.",
  ],
  ["7. Tariff classification", null],
  [
    "8. Insurance and compensation",
    "Standard cover is £50. Extra cover can be bought up to £2,500.",
  ],
  ["9. Tracking", "Tracking events appear within 24 hours of collection."],
  ["10. Contact", "Our customs team is available Monday to Friday, 9:00–17:00."],
];
// The lookup beside the field: [plain name, code, words that find it]
const LOOKUP = [
  ["Jumper or cardigan, wool", "6110.11", /jump|sweat|cardi|pullover|jersey|knit|wool/],
  ["Jumper or cardigan, cotton", "6110.20", /jump|sweat|cardi|pullover|jersey|knit|cotton/],
  ["T-shirt, cotton", "6109.10", /t-?shirt|tee|top|cotton/],
  ["Book", "4901.99", /book|novel|print/],
  ["Mug or plate", "6912.00", /mug|cup|plate|bowl|ceramic/],
  ["Toy", "9503.00", /toy|doll|game/],
  ["Wallet or purse", "4202.32", /wallet|purse|case/],
];
const MODES = [
  ["guide", "A · Help centre guide"],
  ["inline", "B · Help beside the field"],
];

export function ParcelExperiment({ hid }) {
  const { say, finishExperiment } = useLab();
  const [mode, setMode] = useState("guide");
  const [helpOpen, setHelpOpen] = useState(false);
  const [chapters, setChapters] = useState([]);
  const [query, setQuery] = useState("");
  const [code, setCode] = useState("");
  const [actions, setActions] = useState(0);
  const [status, setStatus] = useState(null); // { ok, text }
  const [done, setDone] = useState(false);
  const [results, setResults] = useState({}); // mode → { time, acts }
  const startedAt = useRef(0);
  const formRef = useRef(null);

  const start = (nextMode) => {
    setMode(nextMode);
    setHelpOpen(false);
    setChapters([]);
    setQuery("");
    setCode("");
    setActions(0);
    setStatus(null);
    setDone(false);
    startedAt.current = 0;
  };
  const begin = () => {
    if (!startedAt.current) startedAt.current = performance.now();
  };
  const tick = () => {
    begin();
    setActions((count) => count + 1);
    return actions + 1;
  };

  const submit = (event) => {
    event.preventDefault();
    if (done) return;
    const acts = tick();
    const digits = code.replace(/\D/g, "");
    if (digits === "611011") {
      const run = { time: performance.now() - startedAt.current, acts };
      const next = { ...results, [mode]: run };
      setResults(next);
      setDone(true);
      setStatus({ ok: true, text: "✓ Code accepted: 6110.11, knitted wool jumper." });
      say("Code accepted.");
      if (Object.keys(next).length === MODES.length) finishExperiment(hid);
    } else {
      setStatus({
        ok: false,
        text: digits
          ? "That code isn’t for a knitted wool jumper."
          : "Enter a commodity code to continue.",
      });
    }
  };

  const inline = mode === "inline";
  const search = query.trim().toLowerCase();
  const matches = search.length < 2 ? null : LOOKUP.filter(([, , words]) => words.test(search));
  const count = Object.keys(results).length;

  const form = (
    <form className="hl-m" noValidate onSubmit={submit} ref={formRef}>
      <div className="hl-m-pad hl-m-form">
        <MockHeading>Send a parcel abroad</MockHeading>
        <small>To: Lyon, France · 0.6 kg</small>
        <span className="hl-m-lbl">Contents</span>
        <span className="hl-m-in">Knitted wool jumper (a gift)</span>
        <span className="hl-m-line bottom">
          <label className="hl-m-lbl" htmlFor="hl-pc-c">
            Commodity code
          </label>
          {inline && (
            <button
              type="button"
              className="hl-m-b l sm"
              aria-expanded={helpOpen}
              disabled={done}
              onClick={() => {
                tick();
                setHelpOpen(!helpOpen);
                focusIn(formRef, "#hl-pc-q");
              }}
            >
              What’s this?
            </button>
          )}
        </span>
        {inline && helpOpen && (
          <div className="hl-m-tip hl-m-stack tighter">
            <small>
              A number customs use to recognise what’s inside your parcel. Look yours up:
            </small>
            <label className="vh" htmlFor="hl-pc-q">
              What are you sending?
            </label>
            <input
              className="hl-m-field"
              id="hl-pc-q"
              type="text"
              autoComplete="off"
              placeholder="What are you sending?"
              value={query}
              onChange={(event) => {
                begin();
                setQuery(event.target.value);
              }}
            />
            <div aria-live="polite">
              {matches === null ? (
                <small>Try “jumper”, “book” or “mug”.</small>
              ) : matches.length ? (
                matches.map(([name, value]) => (
                  <span key={value} className="hl-m-line center hl-m-result">
                    <span>
                      {name} <b>{value}</b>
                    </span>
                    <button
                      type="button"
                      className="hl-m-b o sm"
                      disabled={done}
                      onClick={() => {
                        tick();
                        setCode(value);
                        focusIn(formRef, "#hl-pc-c");
                      }}
                    >
                      Use
                    </button>
                  </span>
                ))
              ) : (
                <small>No match. Try a simpler word, like “jumper”.</small>
              )}
            </div>
          </div>
        )}
        <input
          className="hl-m-field"
          id="hl-pc-c"
          type="text"
          autoComplete="off"
          inputMode="decimal"
          value={code}
          disabled={done}
          onChange={(event) => {
            begin();
            setCode(event.target.value);
          }}
        />
        <button type="submit" className="hl-m-b start" style={{ marginTop: 14 }} disabled={done}>
          Continue to payment
        </button>
        <div aria-live="polite">
          {status &&
            (status.ok ? (
              <span className="hl-m-ok" style={{ marginTop: 10 }}>
                {status.text}
              </span>
            ) : (
              <span className="hl-m-err" style={{ marginTop: 8 }}>
                {status.text}
              </span>
            ))}
        </div>
        <small className="hl-block" style={{ marginTop: 14 }}>
          {inline ? (
            <>
              Shipping something unusual? <u className="hl-m-link">Full shipping guide</u>
            </>
          ) : (
            <>
              Questions about customs?{" "}
              <button
                type="button"
                className="hl-m-b l inline"
                disabled={done}
                onClick={() => {
                  tick();
                  setHelpOpen(!helpOpen);
                }}
              >
                Visit our Help centre
              </button>
            </>
          )}
        </small>
      </div>
    </form>
  );

  const guide = (
    <div className="hl-m hl-m-guide">
      <div className="hl-m-pad hl-m-stack tighter">
        <span className="hl-m-line">
          <b className="hl-m-strong">International Shipping Guide</b>
          <button
            type="button"
            className="hl-m-b l inline"
            onClick={() => {
              tick();
              setHelpOpen(false);
            }}
          >
            Close
          </button>
        </span>
        <small>Version 4.2 · 38 pages · for senders and customs agents</small>
        {CHAPTERS.map(([title, text], k) => {
          const open = chapters.includes(k);
          return (
            <div key={title} className="hl-m-chapter">
              <button
                type="button"
                className="hl-m-chapter-b"
                aria-expanded={open}
                onClick={() => {
                  tick();
                  setChapters(open ? chapters.filter((n) => n !== k) : [...chapters, k]);
                }}
              >
                {title}
                <span aria-hidden="true">{open ? "−" : "+"}</span>
              </button>
              {open && (
                <div className="hl-m-chapter-body">
                  {k === TARIFF_CHAPTER ? (
                    <>
                      <p>
                        Goods must be classified using the six-digit Harmonised System (HS) code.
                        Common headings:
                      </p>
                      <div className="hl-scroll">
                        <table className="hl-m-tariff">
                          <tbody>
                            {TARIFF.map(([value, description]) => (
                              <tr key={value}>
                                <td>{value}</td>
                                <td>{description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ) : (
                    <p>{text}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <ExperimentFrame
      number="10"
      name="Parcel abroad"
      onReset={() => {
        setResults({});
        start("guide");
      }}
      switcher={<ModeSwitch modes={MODES} mode={mode} done={results} onChange={start} />}
      screen={form}
    >
      {mode === "guide" && helpOpen ? (
        guide
      ) : (
        <div className="hl-card hl-job">
          <span className="hl-placard">Your job</span>
          <b>Fill in the commodity code and continue to payment.</b>
          <span className="hl-caption">
            You don’t know what a commodity code is. Use the help on offer.
          </span>
        </div>
      )}
      {count > 0 && (
        <ResultsTable
          heads={["Help", "Time", "Actions"]}
          rows={MODES.filter(([id]) => results[id]).map(([id, name]) => [
            name,
            secs(results[id].time),
            results[id].acts,
          ])}
        />
      )}
      {count === 2 ? (
        <Note ok title="What just happened">
          Help centre: {secs(results.guide.time)} and {results.guide.acts} actions. Help beside the
          field: {secs(results.inline.time)} and {results.inline.acts}. Both had the answer. In A it
          sat in chapter 7 of a guide for customs agents, under “Jerseys, pullovers”. In B it was
          one tap from the field, in your own words.
        </Note>
      ) : (
        count === 1 && done && <p className="hl-caption">Now try the other version.</p>
      )}
    </ExperimentFrame>
  );
}
