import { L, NNG } from "../../../../data/fire/lab/content";
import { LabHero } from "../components/ui";
import { LESSONS } from "../labUtils";

// Every distinct linked source cited by a lesson, apart from the main NN/g article.
const LESSON_SOURCES = [
  ...new Map(
    LESSONS.flatMap((id) => L[id].refs)
      .filter((ref) => ref.u && ref.u !== NNG.u)
      .map((ref) => [ref.u, ref]),
  ).values(),
];

const External = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

export function ReferencesPage() {
  return (
    <LabHero crumb="References" title="Sources">
      <p className="lede">
        Concepts come from the sources below. Explanations, analogies, handles and examples in the
        Heuristics Lab are our own.
      </p>
      <ul className="hl-plain hl-soft">
        <li>
          <External href={NNG.u}>{NNG.t}</External>
        </li>
        <li>Jakob Nielsen (1993). Usability Engineering. Response-time limits.</li>
        <li>
          Don Norman (2013). The Design of Everyday Things, revised edition. Chapter on human error.
        </li>
        {LESSON_SOURCES.map((ref) => (
          <li key={ref.u}>
            <External href={ref.u}>{ref.t}</External>
          </li>
        ))}
      </ul>
      <h2>How we use them</h2>
      <ul className="hl-plain hl-soft">
        <li>Heuristic names follow the names Nielsen Norman Group uses today.</li>
        <li>
          Definitions are written in our own words. Short quotes appear only where the exact wording
          matters.
        </li>
        <li>
          We check reuse terms and ask permission before reproducing substantial or distinctive
          material.
        </li>
        <li>Relationship-map links are our own design analysis and are labelled as such.</li>
      </ul>
    </LabHero>
  );
}

export function AboutPage() {
  return (
    <LabHero crumb="About" title="A lab, not a course">
      <p className="lede">
        The Heuristics Lab is part of the Fire territory of UX Playground. It teaches Nielsen’s 10
        heuristics by letting you find problems, try fixes and recall the names later.
      </p>
      <p className="hl-soft">
        Every heuristic has its own lesson with a hands-on experiment, a before-and-after, common
        violations and a quick check. Three games, a relationship map and your notebook help it
        stick. There’s nothing to sign up for and nothing to buy: it’s a place to learn by doing.
      </p>
      <h2 id="hl-a11y">Accessibility</h2>
      <ul className="hl-plain hl-soft">
        <li>Every experiment and game works with a keyboard, a mouse and touch.</li>
        <li>Results are announced to screen readers through a live region.</li>
        <li>Motion is turned off when your system asks for reduced motion.</li>
        <li>
          The “bad” interfaces show usability problems without creating real barriers for assistive
          technology.
        </li>
        <li>We aim for WCAG 2.2 AA throughout.</li>
      </ul>
    </LabHero>
  );
}
