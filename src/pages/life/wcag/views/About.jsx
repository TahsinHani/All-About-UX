import { DESIGN_RATIONALE } from "../../../../data/life/wcag/content";
import { PageHead } from "../components/ui";

const CAPTIONS = { "Usability heuristics (Nielsen)": "Heuristics" };

export function About() {
  return (
    <div className="wrap">
      <PageHead title="How this site is designed">
        <p className="wp-lead">
          This site tries to practise what it teaches. Here is how UX laws, usability heuristics and
          WCAG shaped it — and where you can see each one.
        </p>
      </PageHead>
      {DESIGN_RATIONALE.map(([heading, rows], i) => (
        <section key={heading}>
          <h2 className={i ? "wp-mt36" : "wp-mt28"}>{heading}</h2>
          <table className="wp-table wp-design wp-stack wp-mt12">
            <caption className="vh">
              {CAPTIONS[heading] ?? heading.replace(" in practice", "")}
            </caption>
            <thead>
              <tr>
                <th scope="col">Principle</th>
                <th scope="col">How it’s applied here</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([a, b]) => (
                <tr key={a}>
                  <td data-l="Principle">{a}</td>
                  <td data-l="Applied">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <p className="wp-small wp-muted wp-mt20">
        This describes design intent for the prototype. A full accessibility review, including
        testing with assistive technology users, is planned before launch.
      </p>
    </div>
  );
}
