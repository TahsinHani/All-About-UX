import { useEffect, useState } from "react";
import { Link } from "../../../components/Link";
import { useRouter } from "../../../app/router/useRouter";
import { Icon } from "./components/icons";
import { SurpriseButton } from "./components/ui";
import { uxLaws, uxLawsSection, uxLawsTitle, readUxLawsPath } from "./uxLawsPaths";
import { uxLawsStore } from "./state/uxLawsStore";
import { AboutUxLaws } from "./views/AboutUxLaws";
import { AchievementToasts } from "./views/AchievementToasts";
import { Collection } from "./views/Collection";
import { ExhibitNotFound, ExhibitPage } from "./views/ExhibitPage";
import { UxLawsHome } from "./views/UxLawsHome";
import { UxLawsMap } from "./views/UxLawsMap";
import { GamePage, PlayRoom } from "./views/PlayPages";
import { SearchDialog } from "./views/SearchDialog";

const NAV = [
  ["collection", "UX Laws"],
  ["play", "Play"],
  ["map", "Map"],
  ["about", "Your visit"],
];

function UxLawsView({ page, param }) {
  if (page === "home") return <UxLawsHome />;
  if (page === "exhibit") return <ExhibitPage key={param} slug={param} />;
  if (page === "collection") return <Collection key={param ?? "all"} initialWing={param} />;
  if (page === "play") return param ? <GamePage key={param} id={param} /> : <PlayRoom />;
  if (page === "map") return <UxLawsMap focus={param} />;
  if (page === "about" && !param) return <AboutUxLaws />;
  return <ExhibitNotFound />;
}

/** Briefly true after any experiment is finished, to make the UX Laws dot blink. */
function useExperimentBlink() {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    let timer;
    const onExperiment = () => {
      setBlink(false);
      requestAnimationFrame(() => setBlink(true));
      clearTimeout(timer);
      timer = setTimeout(() => setBlink(false), 1000);
    };
    window.addEventListener("ux-laws:experiment", onExperiment);
    return () => {
      window.removeEventListener("ux-laws:experiment", onExperiment);
      clearTimeout(timer);
    };
  }, []);
  return blink;
}

/**
 * UX Laws: a sub-area of the Water territory (#water/laws…), themed like Water,
 * with its own progress. It never changes Water's fragments or badge.
 */
export function UxLawsPage() {
  const { route } = useRouter();
  const path = readUxLawsPath(route);
  const section = uxLawsSection(path);
  const blink = useExperimentBlink();
  const [searchOpen, setSearchOpen] = useState(false);

  // Close search whenever the page changes.
  const [searchRoute, setSearchRoute] = useState(route);
  if (searchRoute !== route) {
    setSearchRoute(route);
    setSearchOpen(false);
  }

  useEffect(() => {
    document.title = uxLawsTitle(route);
  }, [route]);

  // Ctrl/⌘ K anywhere, or "/" outside a text field, opens search.
  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target;
      const typing =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      const commandK = (event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey);
      if (commandK || (event.key === "/" && !typing)) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="territory lm" data-element="water">
      <nav className="lm-bar" aria-label="UX Laws">
        <div className="wrap lm-bar-in">
          <p className="lm-crumb">
            <Link to="water">Water</Link>
            <span aria-hidden="true"> / </span>
            <Link to={uxLaws()} aria-current={path.page === "home" ? "page" : undefined}>
              <span className={`lm-crumb-dot ${blink ? "lm-anim-blink" : ""}`} aria-hidden="true" />
              UX Laws
            </Link>
          </p>
          <ul>
            {NAV.map(([id, name]) => (
              <li key={id}>
                <Link
                  to={uxLaws(id)}
                  aria-current={
                    path.page === id && !path.param ? "page" : section === id ? "true" : undefined
                  }
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="lm-bar-tools">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="lm-search-button"
              aria-label="Search UX Laws (Ctrl or Command K)"
            >
              <Icon name="search" size={17} />
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
            <SurpriseButton className="lm-btn lm-btn-s lm-bar-surprise" />
          </div>
        </div>
      </nav>

      <UxLawsView {...path} />

      <footer className="lm-foot">
        <div className="wrap lm-foot-in">
          <div className="flex max-w-md flex-col gap-2">
            <strong className="font-display text-2xl">UX Laws</strong>
            <p className="text-[15px] text-ink-soft">
              The curious side of UX: an interactive collection of UX laws, psychology, and the
              little things that shape how we experience digital products. Your UX Laws progress is
              saved only in this browser, separately from your Water fragments.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            <Link to={uxLaws("collection")} className="lm-link lm-foot-link">
              All UX laws
            </Link>
            <Link to={uxLaws("play")} className="lm-link lm-foot-link">
              Games
            </Link>
            <Link to={uxLaws("about")} className="lm-link lm-foot-link">
              Sources &amp; your progress
            </Link>
            <Link to="water" className="lm-link lm-foot-link">
              Back to Water
            </Link>
            {/* The "Tiny target" achievement: a deliberately hard-to-hit link (see Fitts’s Law). */}
            <Link
              to={uxLaws("fitts-law")}
              onClick={() => uxLawsStore.secret("tiny-link")}
              aria-label="A very small link"
              title="You found it."
              className="lm-tiny-link"
            />
          </div>
        </div>
        <p className="wrap lm-caption pb-6">
          Every exhibit lists its sources; experiments are informal demos, not scientific tests.
        </p>
      </footer>

      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
      <AchievementToasts />
    </div>
  );
}
