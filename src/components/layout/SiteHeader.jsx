import { useEffect, useState } from "react";
import { ELEMENTS, ELEMENT_ORDER } from "../../data/elements";
import { routeElement } from "../../router/routes";
import { useRouter } from "../../router/useRouter";
import { ElementGlyph } from "../ElementGlyph";
import { Link } from "../Link";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const { route } = useRouter();
  // Sub-areas such as the Heuristics Lab ("fire/lab") belong to their element.
  const activeElement = routeElement(route);
  const [menuOpen, setMenuOpen] = useState(false);
  // Close the menu whenever the route changes.
  const [menuRoute, setMenuRoute] = useState(route);
  if (menuRoute !== route) {
    setMenuRoute(route);
    setMenuOpen(false);
  }
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);
  return (
    <header
      className="nav"
      data-element={
        activeElement === "home" || activeElement === "balance" ? undefined : activeElement
      }
    >
      <div className="nav-in">
        <Link to="home" className="brand" aria-current={route === "home" ? "page" : undefined}>
          <ElementGlyph id="earth" size={30} />
          <span>
            {"All About "}
            <b>UX</b>
          </span>
        </Link>
        <button
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="nav-list"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span aria-hidden="true" className={`burger ${menuOpen ? "x" : ""}`}>
            <i />
            <i />
            <i />
          </span>
          {menuOpen ? "Close" : "Territories"}
        </button>
        <nav
          aria-label="Territories"
          id="nav-list"
          className={`nav-list ${menuOpen ? "open" : ""}`}
        >
          <ul>
            {ELEMENT_ORDER.map((id) => {
              const element = ELEMENTS[id];
              return (
                <li key={id}>
                  <Link
                    to={id}
                    data-element={id}
                    className="nav-link"
                    aria-current={route === id ? "page" : activeElement === id ? "true" : undefined}
                  >
                    <ElementGlyph id={id} size={34} />
                    <span className="nl-text">
                      <span className="nl-name">{element.name}</span>
                      <span className="nl-disc">{element.discipline}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle inMenu />
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
