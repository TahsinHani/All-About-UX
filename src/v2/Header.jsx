// Floating pill header with a slide-in drawer on small screens.
import { useRef } from "react";
import { routeElement } from "../app/router/routes";
import { useRouter } from "../app/router/useRouter";
import { ElementGlyph } from "../components/ElementGlyph";
import { Link } from "../components/Link";
import { Logo } from "../components/Logo";
import { ThemeToggle } from "../components/layout/ThemeToggle";
import { ELEMENTS, ELEMENT_ORDER } from "../data/elements";
import { setScrollLock, useSmoothScroll } from "./motion";

const SECTIONS = [
  ["atlas", "The atlas"],
  ["earth", "Earth"],
  ["territories", "Territories"],
];

export function Header() {
  const { route, go } = useRouter();
  const drawer = useRef(null);
  const active = routeElement(route);
  useSmoothScroll(route);

  const close = () => drawer.current?.close();

  // Anchor links work from any page: go home first, then scroll to the section.
  const jump = (event, id) => {
    event.preventDefault();
    close();
    if (route !== "home") go("home");
    // Two frames: let the home page render and the drawer release the scroll lock.
    const scroll = (triesLeft) => {
      const target = document.getElementById(id);
      if (!target) {
        if (triesLeft) requestAnimationFrame(() => scroll(triesLeft - 1));
        return;
      }
      target.setAttribute("tabindex", "-1");
      target.scrollIntoView({ block: "start" });
      target.focus({ preventScroll: true });
    };
    requestAnimationFrame(() => requestAnimationFrame(() => scroll(30)));
  };

  const links = (
    <>
      <ul className="v2-links">
        {SECTIONS.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} onClick={(event) => jump(event, id)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <ul className="v2-elements">
        {ELEMENT_ORDER.map((id) => (
          <li key={id}>
            <Link
              to={id}
              data-element={id}
              aria-current={route === id ? "page" : active === id ? "true" : undefined}
              title={ELEMENTS[id].discipline}
              onClick={close}
            >
              <ElementGlyph id={id} size={30} />
              <span>{ELEMENTS[id].name}</span>
              <span className="v2-disc">{ELEMENTS[id].discipline}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <header className="v2-nav">
      <div className="v2-pill">
        <Link to="home" className="brand" aria-current={route === "home" ? "page" : undefined}>
          <Logo height={36} />
        </Link>
        <nav className="v2-desk" aria-label="Main">
          {links}
        </nav>
        <ThemeToggle />
        <button
          type="button"
          className="v2-menu"
          aria-haspopup="dialog"
          onClick={() => {
            drawer.current.showModal();
            setScrollLock(true);
          }}
        >
          Menu
        </button>
      </div>
      <dialog
        ref={drawer}
        className="v2-drawer"
        aria-label="Menu"
        data-lenis-prevent
        onClose={() => setScrollLock(false)}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className="v2-drawer-in">
          <button type="button" className="v2-close" onClick={close}>
            Close
          </button>
          <nav aria-label="Main">{links}</nav>
        </div>
      </dialog>
    </header>
  );
}
