import { Detective } from "../../../components/exercises/Detective";
import { DETECTIVE_HOTSPOTS } from "../../../data/fire/detective";
import { HEURISTICS } from "../../../data/heuristics";
import { seededShuffle } from "../../../utils/seededShuffle";

const WORKS = 0;

// The heuristic at stake (or the first alternative for a zone that works) and the other
// alternatives, in a stable shuffled order, then "nothing wrong" last.
function optionsFor(hotspot) {
  const first = hotspot.h ?? hotspot.alts[0];
  return seededShuffle(
    [first, ...hotspot.alts.filter((item) => item !== first)],
    hotspot.id,
  ).concat([WORKS]);
}

export function UxDetective() {
  return (
    <Detective
      spots={DETECTIVE_HOTSPOTS}
      issueOf={(hotspot) => hotspot.h}
      works={WORKS}
      optionsFor={optionsFor}
      renderOption={(n) => (
        <>
          <span className="num">{n}</span>
          {HEURISTICS[n - 1].name}
        </>
      )}
      explain={(hotspot) => <HotspotExplanation z={hotspot} />}
      fragment="fire.detective"
      caseId="case-file"
      deviceLabel="Fictional checkout screen: Lumen Rail"
      noun="violations"
      codeName="heuristic"
      question="Which heuristic is at stake?"
      confirmTitle="Violation confirmed."
      worksHint="This part is actually working. Which heuristic does it follow well?"
      intro={
        <>
          <h4>How to investigate</h4>
          <p className="small">
            Select any part of the checkout to open its case file. Decide which heuristic it breaks
            — or whether it’s actually fine. Some parts are done well.
          </p>
          <p className="small muted">
            Tip: use Tab to move between parts of the screen. Each one is a button.
          </p>
        </>
      }
    >
      {(zone) => (
        <>
          <span className="m-top">
            <span className="m-logo">◐ Lumen Rail</span>
            {zone("help", <span>Need help? Download manual (PDF, 40 pages)</span>, "m-help")}
          </span>
          {zone(
            "steps",
            <span className="m-steps">
              <span className="on">Trip</span>
              <span className="on">Seats</span>
              <span className="on cur">Payment</span>
              <span>Done</span>
              <em>Step 3 of 4</em>
            </span>,
          )}
          {zone(
            "banners",
            <span className="m-banners">
              <span className="b1">🎉 FLASH SALE — 2 FOR 1 ON SLEEPER CABINS!!</span>
              <span className="b2">Download our app and earn 500 Lumen Points*</span>
              <span className="b3">New! Rail+Hotel bundles. Explore destinations now →</span>
            </span>,
          )}
          {zone(
            "seat",
            <span className="m-seat">
              <span className="m-lab">Coach C</span>
              <span className="seats" aria-hidden="true">
                {Array.from({ length: 16 }, (_, i) => (
                  <i key={i} className={i % 5 == 2 ? "taken" : ""} />
                ))}
              </span>
              <span className="m-note">Seat selection: updated</span>
            </span>,
          )}
          <span className="m-row">
            {zone("pax", <MockField label="PAX (ADT/CHD)" inputs={["2 / 0"]} />)}
            {zone("date", <MockField label="Return date (any format)" inputs={["03/04"]} />)}
          </span>
          {zone(
            "travellers",
            <MockField
              label="Passenger 2 — enter all details again"
              inputs={["Full name", "Email", "Phone"]}
            />,
          )}
          {zone(
            "insure",
            <span className="m-modal">
              <b>Protect your trip?</b>
              <span>Travel insurance covers delays and cancellations.</span>
              <span className="m-btn solid">Add insurance (£12)</span>
            </span>,
          )}
          {zone(
            "promo",
            <MockField
              label="Enter the 9-digit code shown on the previous screen"
              inputs={["_ _ _ _ _ _ _ _ _"]}
            />,
          )}
          {zone("error", <span className="m-err">ERR_0x80042: VALIDATION_FAILED</span>)}
          {zone(
            "total",
            <span className="m-total">
              <span>Total, including booking fee</span>
              <b>£84.50</b>
            </span>,
          )}
          {zone(
            "actions",
            <span className="m-actions">
              <span className="m-btn green">Continue</span>
              <span className="m-btn sq">NEXT ›</span>
            </span>,
          )}
        </>
      )}
    </Detective>
  );
}

/** A labelled field on the fictional checkout, with one or more fake inputs. */
function MockField({ label, inputs }) {
  return (
    <span className="m-field">
      <span>{label}</span>
      {inputs.map((text) => (
        <span key={text} className="m-input">
          {text}
        </span>
      ))}
    </span>
  );
}

function HotspotExplanation({ z }) {
  return (
    <>
      <p>{z.why}</p>
      <p>
        <b>{z.h ? "Fix: " : ""}</b>
        {z.fix}
      </p>
    </>
  );
}
