import { GLOSSARY } from "../../../../data/life/wcag/content";
import { PageHead } from "../components/ui";

const termId = (t) => `wp-t-${t.replace(/\W+/g, "-").toLowerCase()}`;

export function Glossary() {
  const terms = Object.keys(GLOSSARY).sort((a, b) => a.localeCompare(b));
  return (
    <div className="wrap">
      <PageHead title="Glossary">
        <p className="wp-lead">
          Plain-language meanings for the words used on this site. Underlined dotted words elsewhere
          open these definitions in place.
        </p>
      </PageHead>
      <dl className="wp-gloss">
        {terms.map((t) => (
          <div key={t}>
            <dt id={termId(t)}>{t[0].toUpperCase() + t.slice(1)}</dt>
            <dd>{GLOSSARY[t]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
