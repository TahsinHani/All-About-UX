import { Detective } from "../../../components/exercises/Detective";
import { A11Y_HOTSPOTS, WCAG_CRITERIA } from "../../../data/life/detective";
import { seededShuffle } from "../../../utils/seededShuffle";

const WORKS = "works";

// The answer options for a hotspot: its criterion (if any) and the alternatives, in a
// stable shuffled order, then "nothing wrong" last.
function optionsFor(spot) {
  const codes = spot.sc ? [spot.sc, ...spot.alts] : spot.alts;
  const order = seededShuffle(
    codes.map((_, index) => index),
    spot.id,
  );
  return [...order.map((index) => codes[index]), WORKS];
}

export function A11yDetective() {
  return (
    <Detective
      className="a11y-det"
      spots={A11Y_HOTSPOTS}
      issueOf={(spot) => spot.sc}
      works={WORKS}
      optionsFor={optionsFor}
      renderOption={(code) => (
        <>
          <span className="num">{code}</span>
          {WCAG_CRITERIA[code].name}{" "}
          <span className="small muted">({WCAG_CRITERIA[code].level})</span>
        </>
      )}
      explain={(spot) => <Explanation spot={spot} />}
      fragment="life.detective"
      caseId="a11y-case"
      deviceLabel="Fictional event sign-up page: Riverside Jazz Night"
      noun="barriers"
      codeName="WCAG"
      question="Which WCAG criterion is at stake?"
      confirmTitle="Barrier confirmed."
      worksHint="This part actually helps people. Is anything really wrong with it?"
      intro={
        <>
          <h4>How to investigate</h4>
          <p className="small">
            Select any part of the page to open its case file, then name the WCAG success criterion
            it fails — or say it works. Two parts are done well.
          </p>
          <p className="small muted">Each part of the page is a button, so Tab works too.</p>
        </>
      }
    >
      {(zone) => (
        <>
          {zone("skip", <span className="ad-skip">Skip to main content</span>)}
          {zone(
            "hero",
            <span className="ad-hero" aria-hidden="true">
              <span className="ad-hero-art">🎷</span>
              <span className="ad-alt">IMG_2041.jpg</span>
            </span>,
          )}
          {zone("heading", <span className="ad-title">Riverside Jazz Night</span>)}
          {zone(
            "subtitle",
            <span className="ad-sub">Friday 12 December · 19:30 · The Boathouse, Kingsford</span>,
          )}
          <span className="m-row">
            {zone(
              "carousel",
              <span className="ad-carousel">
                <span className="ad-slide">Last year’s line-up</span>
                <span className="ad-dots">● ○ ○ ○ · auto-plays</span>
              </span>,
            )}
            {zone(
              "video",
              <span className="ad-video">
                <span className="ad-play">▶</span>
                <span className="ad-cc">CC</span>
              </span>,
            )}
          </span>
          {zone(
            "link",
            <span className="ad-text">
              Step-free access is available. To learn more, <u>click here</u>.
            </span>,
          )}
          {zone(
            "email",
            <span className="m-field">
              <span className="m-input ad-ph">Email</span>
            </span>,
          )}
          {zone(
            "required",
            <span className="ad-required">
              <span className="m-input ad-red">Full name</span>
              <span className="m-input">Company</span>
              <span className="ad-note">Fields in red are required.</span>
            </span>,
          )}
          <span className="ad-foot">
            <span className="m-btn solid">Reserve my seat</span>
            {zone(
              "close",
              <span className="ad-chat">
                Chat with us <span className="ad-x">×</span>
              </span>,
              "ad-chat-zone",
            )}
          </span>
        </>
      )}
    </Detective>
  );
}

function Explanation({ spot }) {
  return (
    <>
      {spot.sc && (
        <p className="small">
          <b>
            WCAG {spot.sc} {WCAG_CRITERIA[spot.sc].name} ({WCAG_CRITERIA[spot.sc].level})
          </b>
        </p>
      )}
      <p>{spot.why}</p>
      <p>
        <b>{spot.sc ? "Fix: " : ""}</b>
        {spot.fix}
      </p>
    </>
  );
}
