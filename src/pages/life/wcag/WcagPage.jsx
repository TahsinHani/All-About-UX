import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "../../../components/Link";
import { FOOTER_NAV, MAIN_NAV, PAGE_SECTION, SOURCES } from "../../../data/life/wcag/content";
import { useRouter } from "../../../app/router/useRouter";
import { Seg, WLink } from "./components/ui";
import { Detective } from "./games/Detective";
import { Flashcards } from "./games/Flashcards";
import { MatchUp } from "./games/MatchUp";
import { NameIt } from "./games/NameIt";
import { SortByLevel } from "./games/SortByLevel";
import { WcagMap } from "./games/WcagMap";
import { displayStore, learningStore, say, useDisplay, useSayListener } from "./state/wcagStore";
import { About } from "./views/About";
import { Glossary } from "./views/Glossary";
import { Home } from "./views/Home";
import { Learn } from "./views/Learn";
import { Play } from "./views/Play";
import { Practise } from "./views/Practise";
import { Reference } from "./views/Reference";
import { Start } from "./views/Start";
import { readWcagPage, wcag, wcagTitle } from "./wcagData";

const VIEWS = {
  home: Home,
  start: Start,
  learn: Learn,
  practise: Practise,
  play: Play,
  reference: Reference,
  glossary: Glossary,
  about: About,
  flashcards: Flashcards,
  "name-it": NameIt,
  sort: SortByLevel,
  map: WcagMap,
  detective: Detective,
  "match-up": MatchUp,
};

/** "Aa Display": text size and spacing for the Playground, saved in this browser. */
function DisplayMenu() {
  const display = useDisplay();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const change = (key) => (value) => {
    displayStore.set(key, value);
    say("Display updated.");
  };

  return (
    <div
      className="wp-disp"
      ref={rootRef}
      onBlur={(event) => {
        if (event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        className="wp-btn sec"
        type="button"
        aria-expanded={open}
        aria-controls="wp-disp-panel"
        onClick={() => setOpen(!open)}
      >
        Aa <span>Display</span>
      </button>
      <div className="wp-disp-panel" id="wp-disp-panel" hidden={!open}>
        <p className="wp-disp-h">Make reading comfortable</p>
        <fieldset>
          <legend>Text size</legend>
          <Seg
            name="wp-dfs"
            options={[
              ["1", "100%"],
              ["1.25", "125%"],
              ["1.5", "150%"],
            ]}
            value={display.fs}
            onChange={change("fs")}
          />
        </fieldset>
        <fieldset>
          <legend>Spacing</legend>
          <Seg
            name="wp-dlh"
            options={[
              ["normal", "Normal"],
              ["relaxed", "Relaxed"],
            ]}
            value={display.lh}
            onChange={change("lh")}
          />
        </fieldset>
        <p className="wp-small wp-muted wp-m0">Saved in this browser. Press Escape to close.</p>
      </div>
    </div>
  );
}

/** The polite live region and the toast. */
function Announcements() {
  const [live, setLive] = useState("");
  const [toast, setToast] = useState("");
  const timers = useRef({});
  const onSay = useCallback((message, showToast) => {
    // Clear first, then set, so the same message is announced again.
    setLive("");
    clearTimeout(timers.current.live);
    timers.current.live = setTimeout(() => setLive(message), 60);
    if (showToast) {
      setToast(message);
      clearTimeout(timers.current.toast);
      timers.current.toast = setTimeout(() => setToast(""), 6000);
    }
  }, []);
  useSayListener(onSay);
  useEffect(() => {
    const all = timers.current;
    return () => {
      clearTimeout(all.live);
      clearTimeout(all.toast);
    };
  }, []);
  return (
    <>
      <div aria-live="polite" className="vh">
        {live}
      </div>
      <div className="wp-toast" hidden={!toast} aria-hidden="true">
        {toast}
      </div>
    </>
  );
}

/**
 * WCAG Playground: a sub-area of the Life territory (#life/wcag…), themed like Life,
 * with its own progress. It never changes Life's fragments or badge.
 */
export function WcagPage() {
  const { route } = useRouter();
  const { view, data } = readWcagPage(route);
  const display = useDisplay();
  const top = view in PAGE_SECTION ? PAGE_SECTION[view] : view;
  const View = VIEWS[view];
  const firstRoute = useRef(true);

  useEffect(() => {
    document.title = wcagTitle(view);
    learningStore.markSeen(view);
  }, [view]);

  // On arrival at a page, focus its heading (or scroll to "Your learning data"). The site shell
  // focuses <main> first, so this waits a frame. The very first page load moves nothing.
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      if (data) document.getElementById("wp-data")?.scrollIntoView();
      else document.querySelector(".wp h1")?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [route, data]);

  const relaxed = display.lh === "relaxed";
  const style = {
    "--wp-fs": display.fs,
    "--wp-lh": relaxed ? "1.95" : "1.65",
    "--wp-ls": relaxed ? "0.03em" : "0",
    "--wp-ws": relaxed ? "0.08em" : "0",
  };

  return (
    <div className="territory wp" data-element="life" style={style}>
      <div className="wp-bar">
        <div className="wrap wp-bar-in">
          <p className="wp-crumb">
            <Link to="life">Life</Link>
            <span aria-hidden="true"> / </span>
            <WLink to="home" aria-current={view === "home" ? "page" : undefined}>
              <span className="wp-logo" aria-hidden="true">
                A11
              </span>
              WCAG Playground
            </WLink>
          </p>
          <nav aria-label="WCAG Playground">
            <ul>
              {MAIN_NAV.map(([id, name]) => (
                <li key={id}>
                  <WLink to={id} aria-current={top === id ? "page" : undefined}>
                    {name}
                  </WLink>
                </li>
              ))}
            </ul>
          </nav>
          <DisplayMenu />
        </div>
      </div>

      <View key={view} />

      <footer className="wp-foot">
        <div className="wrap wp-cols">
          <div>
            <p className="wp-foot-h">WCAG Playground</p>
            <p className="wp-muted">
              A learning resource — not a certification, and not a substitute for an accessibility
              audit.
            </p>
          </div>
          <nav aria-label="WCAG Playground footer">
            <b>Explore</b>
            <ul>
              {FOOTER_NAV.map(([id, name]) => (
                <li key={id}>
                  <Link to={wcag(id)}>{name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <b>Sources</b>
            <ul>
              {SOURCES.map(([href, name]) => (
                <li key={href}>
                  <a href={href}>{name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
      <Announcements />
    </div>
  );
}
