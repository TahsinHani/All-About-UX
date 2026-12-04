import { useEffect } from "react";
import { Link } from "../../../components/Link";
import { useRouter } from "../../../app/router/useRouter";
import { lab } from "./labUtils";
import { labPage, labSection, labTitle } from "./labPages";
import { LabProvider } from "./state/LabProvider";
import { RecallDrill } from "./games/RecallDrill";
import { Showdown } from "./games/Showdown";
import { SpotTheViolation } from "./games/SpotTheViolation";
import { AboutPage, ReferencesPage } from "./views/AboutPages";
import { HeuristicMap } from "./views/HeuristicMap";
import { ExperimentsPage, LibraryPage, PlayPage } from "./views/HubPages";
import { LabHome } from "./views/LabHome";
import { LessonPage } from "./views/LessonPage";
import { Notebook } from "./views/Notebook";

const PAGES = {
  home: LabHome,
  heuristics: LibraryPage,
  experiments: ExperimentsPage,
  play: PlayPage,
  spot: SpotTheViolation,
  showdown: Showdown,
  drill: RecallDrill,
  map: HeuristicMap,
  notebook: Notebook,
  references: ReferencesPage,
  about: AboutPage,
};

const NAV = [
  ["heuristics", "Heuristics"],
  ["experiments", "Experiments"],
  ["play", "Play"],
  ["map", "Map"],
  ["notebook", "Notebook"],
];

/**
 * The Heuristics Lab: a sub-area of the Fire territory (#fire/lab…), themed like Fire,
 * with its own progress. It never changes Fire's fragments or badge.
 */
export function HeuristicsLabPage() {
  const { route } = useRouter();
  const page = labPage(route);
  const section = labSection(page);
  const isLesson = /^\d\d$/.test(page);
  const Page = PAGES[page];
  useEffect(() => {
    document.title = labTitle(route);
  }, [route]);

  return (
    <LabProvider>
      <div className="territory hl" data-element="fire">
        <nav className="hl-bar" aria-label="Heuristics Lab">
          <div className="wrap hl-bar-in">
            <p className="hl-crumb">
              <Link to="fire">Fire</Link>
              <span aria-hidden="true"> / </span>
              <Link to={lab()} aria-current={page === "home" ? "page" : undefined}>
                Heuristics Lab
              </Link>
            </p>
            <ul>
              {NAV.map(([id, name]) => (
                <li key={id}>
                  <Link
                    to={lab(id)}
                    aria-current={page === id ? "page" : section === id ? "true" : undefined}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {isLesson ? <LessonPage key={page} id={page} /> : <Page />}

        <footer className="hl-foot">
          <div className="wrap hl-stack">
            <p className="hl-row">
              <Link to={lab("references")}>References</Link>
              <Link to={lab("about")}>About the Lab</Link>
              <Link to={lab("notebook")}>Reset my Lab progress</Link>
              <Link to="fire">Back to Fire</Link>
            </p>
            <p className="hl-soft">
              Learn Nielsen’s ten usability heuristics by playing with them: every lesson opens with
              a hands-on experiment. Your Lab progress is saved only in this browser, separately
              from your Fire fragments.
            </p>
            <p className="hl-caption">
              Heuristics concept: Jakob Nielsen, Nielsen Norman Group. Explanations, analogies and
              examples here are original. All products shown are fictional.
            </p>
          </div>
        </footer>
      </div>
    </LabProvider>
  );
}
