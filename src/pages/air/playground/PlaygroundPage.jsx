import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "../../../components/Link";
import { useRouter } from "../../../app/router/useRouter";
import { PLink } from "./components/ui";
import { DecisionTrap } from "./games/DecisionTrap";
import { MindReader } from "./games/MindReader";
import { dueIds, navSection, playgroundTitle, readPlaygroundPath } from "./playgroundData";
import { playgroundStore, useProgress, useToastListener } from "./state/playgroundStore";
import { Ethics } from "./views/Ethics";
import { Exhibit } from "./views/Exhibit";
import { Games } from "./views/Games";
import { Home } from "./views/Home";
import { Lab } from "./views/Lab";
import { Library } from "./views/Library";
import { Notebook } from "./views/Notebook";

const VIEWS = {
  home: Home,
  library: Library,
  lab: Lab,
  games: Games,
  "mind-reader": MindReader,
  "decision-trap": DecisionTrap,
  notebook: Notebook,
  ethics: Ethics,
};

const NAV = [
  ["library", "Library"],
  ["lab", "Lab"],
  ["games", "Games"],
  ["ethics", "Ethics"],
];

/** The artifact's logo: a plus in a circle with a cursor. */
function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 112 112" aria-hidden="true" className="ap-logo">
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="var(--ap-surface)"
        stroke="currentColor"
        strokeWidth="7"
      />
      <path d="M50 32V68M32 50H68" stroke="currentColor" strokeWidth="7" />
      <path
        d="M70 66 L70 104 L80 94 L88 110 L96 106 L88 90 L102 90 Z"
        fill="var(--accent)"
        stroke="var(--on-accent)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The toast: a polite status message for 3.4 seconds. */
function Toast() {
  const [message, setMessage] = useState("");
  const timer = useRef(null);
  const onToast = useCallback((text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3400);
  }, []);
  useToastListener(onToast);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className={`ap-toast ${message ? "" : "hidden"}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}

/**
 * UX Psychology Playground: a sub-area of the Air territory (#air/playground…), themed like Air,
 * with its own progress. It never changes Air's fragments or badge.
 */
export function PlaygroundPage() {
  const { route } = useRouter();
  const path = readPlaygroundPath(route);
  const progress = useProgress();
  const due = dueIds(progress).length;
  const current = navSection(path.screen);
  const View = path.screen === "exhibit" ? Exhibit : VIEWS[path.screen];

  const { screen, id } = path;
  useEffect(() => {
    document.title = playgroundTitle({ screen, id });
    if (screen === "exhibit") playgroundStore.markSeen(id);
  }, [screen, id]);

  return (
    <div className="territory ap" data-element="air">
      <div className="ap-bar">
        <div className="wrap ap-bar-in">
          <p className="ap-crumb">
            <Link to="air">Air</Link>
            <span aria-hidden="true"> / </span>
            <PLink to="home" aria-current={path.screen === "home" ? "page" : undefined}>
              <Logo />
              UX Psychology Playground
            </PLink>
          </p>
          <nav aria-label="UX Psychology Playground">
            <ul>
              {NAV.map(([id, name]) => (
                <li key={id}>
                  <PLink to={id} aria-current={current === id ? "page" : undefined}>
                    {name}
                  </PLink>
                </li>
              ))}
            </ul>
          </nav>
          <PLink
            className="ap-chip"
            to="notebook"
            aria-current={current === "notebook" ? "page" : undefined}
            aria-label={`Notebook: ${progress.ip} insight points, ${due} reviews due`}
          >
            Notebook <span className="ap-mono">{progress.ip} IP</span>
            {due ? <span className="ap-due">{due} due</span> : null}
          </PLink>
        </div>
      </div>

      <div className="wrap ap-main">
        <View key={path.id ?? path.screen} id={path.id} />
      </div>

      <footer className="ap-foot">
        <div className="wrap ap-foot-in">
          <span>UX Psychology Playground</span>
          <span>
            Experiments are informal demonstrations, not studies · fictional brands · sources
            pending verification · progress stays in this browser
          </span>
        </div>
      </footer>
      <Toast />
    </div>
  );
}
