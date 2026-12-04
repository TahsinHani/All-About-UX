// One exhibit: the experiment (for flagships), what it is and why it happens, a good-vs-bad
// comparison, how to use it, the fine print, connected exhibits, and the next exhibit.
import { useEffect, useState } from "react";
import { Link } from "../../../../components/Link";
import { CONNECTION_KINDS } from "../../../../data/water/ux-laws/connections";
import { EXHIBITS } from "../../../../data/water/ux-laws/exhibits";
import { WINGS } from "../../../../data/water/ux-laws/wings";
import { EXHIBIT_PARTS } from "../exhibits";
import { Icon } from "../components/icons";
import { Badge, ConnectionLine, EvidenceBadge, SurpriseButton, WingDot } from "../components/ui";
import { FLAGSHIPS, connectionsOf, evidenceMeaning, exhibit, exhibitLabel } from "../uxLawsData";
import { uxLaws } from "../uxLawsPaths";
import { uxLawsStore, useUxLaws } from "../state/uxLawsStore";

/** The exhibit after this one: the next flagship, or the next exhibit in the same wing. */
function nextExhibit(item) {
  const list = item.flagship ? FLAGSHIPS : EXHIBITS.filter((other) => other.wing === item.wing);
  return list[(list.findIndex((other) => other.slug === item.slug) + 1) % list.length];
}

export function ExhibitNotFound() {
  return (
    <div className="lm-wrap flex flex-col items-start gap-4 py-24">
      <span className="lm-placard">Exhibit not found</span>
      <h1 className="lm-h1-page">Huh. That room is empty.</h1>
      <Link to={uxLaws("collection")} className="lm-btn lm-btn-ink">
        Browse the collection
      </Link>
    </div>
  );
}

export function ExhibitPage({ slug }) {
  const item = exhibit(slug);
  const { bookmarks, experiments } = useUxLaws();
  const [finePrintOpen, setFinePrintOpen] = useState(false);
  useEffect(() => {
    if (item) uxLawsStore.visit(item.slug);
  }, [item]);
  if (!item) return <ExhibitNotFound />;

  const Parts = EXHIBIT_PARTS[item.slug];
  const connections = connectionsOf(item.slug);
  const saved = bookmarks.includes(item.slug);
  const done = experiments.includes(item.slug);
  const complete = () => uxLawsStore.completeExperiment(item.slug);
  const next = nextExhibit(item);
  // Exhibits without their own experiment point to a related one that has one.
  const relatedFlagship = item.flagship
    ? undefined
    : connections.map((link) => exhibit(link.other)).find((other) => other?.flagship);

  return (
    <article className="lm-wrap flex flex-col gap-16 pb-20 pt-8 md:gap-20 md:pt-10">
      <header className="flex flex-col gap-5">
        <nav aria-label="Breadcrumb" className="lm-placard flex flex-wrap items-center gap-2">
          <Link to={uxLaws("collection")} className="lm-link">
            UX Laws
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={uxLaws("collection", item.wing)} className="lm-link flex items-center gap-1.5">
            <WingDot wing={item.wing} />
            {WINGS[item.wing].label}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{exhibitLabel(item)}</span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-3xl flex-col gap-3">
            <h1 className="lm-h1-exhibit">{item.name}</h1>
            <p className="max-w-[30em] text-[clamp(18px,2vw,21px)] leading-snug">{item.hook}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{item.type}</Badge>
            <EvidenceBadge evidence={item.evidence} />
            {done && <Badge variant="fill">Experiment done</Badge>}
            <button
              type="button"
              onClick={() => uxLawsStore.toggleBookmark(item.slug)}
              aria-pressed={saved}
              className={`lm-btn lm-btn-s ${saved ? "lm-btn-primary" : ""}`}
            >
              <Icon name={saved ? "bookmarkCheck" : "bookmark"} size={16} />
              {saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </header>

      {Parts ? (
        <Parts part="experiment" onComplete={complete} />
      ) : (
        <section className="lm-plinth flex flex-col gap-4 p-6 sm:p-8">
          <span className="lm-placard text-ink">The idea in one breath</span>
          <p className="max-w-[34em] font-display text-[clamp(24px,3vw,34px)] font-bold leading-tight">
            {item.summary}
          </p>
          {relatedFlagship && (
            <Link to={uxLaws(relatedFlagship.slug)} className="lm-btn lm-btn-primary self-start">
              Feel it in a related experiment: {relatedFlagship.name}
              <Icon name="arrowRight" size={18} />
            </Link>
          )}
        </section>
      )}

      <section className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="lm-h2">{item.flagship ? "What just happened" : "What it is"}</h2>
          <p className="max-w-measure text-[18px] leading-relaxed">{item.summary}</p>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="lm-h2">Why it happens</h2>
          <p className="max-w-measure text-[18px] leading-relaxed">{item.why}</p>
        </div>
      </section>

      {Parts && (
        <section className="flex flex-col gap-5">
          <h2 className="lm-h2">Good vs. bad</h2>
          <Parts part="goodbad" onComplete={complete} />
        </section>
      )}

      <section className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="lm-h2">Use it</h2>
          <ul className="lm-bullets">
            {item.use.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="lm-h2">Don’t overdo it</h2>
          <ul className="lm-bullets">
            {item.avoid.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      {item.misconception && (
        <section className="lm-callout">
          <span className="lm-placard text-signal-text">Commonly misunderstood</span>
          <p className="mt-2 max-w-[44em] text-[17px] leading-relaxed">{item.misconception}</p>
        </section>
      )}

      <section className="lm-fine-print">
        <button
          type="button"
          onClick={() => setFinePrintOpen(!finePrintOpen)}
          aria-expanded={finePrintOpen}
          aria-controls="lm-fine-print"
          className="lm-fine-print-toggle"
        >
          The fine print{" "}
          <span className="lm-placard flex items-center gap-1 text-ink">
            {finePrintOpen ? "Close" : "Open"}
            <Icon
              name="chevronDown"
              size={16}
              style={{
                transform: finePrintOpen ? "rotate(180deg)" : "none",
                transition: "transform 160ms",
              }}
            />
          </span>
        </button>
        {finePrintOpen && (
          <div
            id="lm-fine-print"
            className="lm-anim-drop grid gap-8 pb-8 text-[15px] leading-relaxed md:grid-cols-3"
          >
            <div className="flex flex-col gap-1.5">
              <span className="lm-placard">Origin</span>
              <p>{item.origin}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="lm-placard">Kind of claim</span>
              <p>
                <strong>{item.type}</strong> · evidence:{" "}
                <strong>{item.evidence.toLowerCase()}</strong>. {evidenceMeaning(item.evidence)}
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="lm-placard">Sources</span>
              <ul className="flex flex-col gap-2">
                {item.sources.map((source) => (
                  <li key={source}>{source}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {connections.length > 0 && (
        <section className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="lm-h2">Connected exhibits</h2>
            <Link to={uxLaws("map", item.slug)} className="lm-link font-semibold">
              See it on the map
            </Link>
          </div>
          <ul className="lm-connections">
            {connections.map((link) => {
              const other = exhibit(link.other);
              const kind = CONNECTION_KINDS[link.type];
              return (
                <li key={link.other}>
                  <Link to={uxLaws(other.slug)}>
                    <span className="lm-placard flex items-center gap-2 text-signal-text">
                      <ConnectionLine kind={link.type} dash={kind.dash} />
                      {kind.label}
                    </span>
                    <strong className="font-display text-[21px]">{other.name}</strong>
                    <span className="text-[14px] leading-snug text-ink-soft">{link.note}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="lm-next">
        <div className="flex flex-col gap-1">
          <span className="lm-placard">Next exhibit · No. {String(next.no).padStart(2, "0")}</span>
          <strong className="font-display text-[clamp(24px,3vw,32px)] leading-tight">
            {next.name}: {next.hook}
          </strong>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to={uxLaws(next.slug)} className="lm-btn lm-btn-ink">
            Go to exhibit
            <Icon name="arrowRight" size={18} />
          </Link>
          <SurpriseButton className="lm-btn" />
        </div>
      </section>
    </article>
  );
}
