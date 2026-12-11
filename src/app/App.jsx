import { Suspense, lazy, useEffect, useRef } from "react";
import { Announcer } from "../components/layout/Announcer";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { ScrollLink } from "../components/ScrollLink";
import { AirPage } from "../pages/air/AirPage";
import { BalancePage } from "../pages/balance/BalancePage";
import { FirePage } from "../pages/fire/FirePage";
import { HomePage } from "../pages/home/HomePage";
import { LifePage } from "../pages/life/LifePage";
import { ProgressProvider } from "./progress/ProgressProvider";
import { WaterPage } from "../pages/water/WaterPage";
import { RouterProvider } from "./router/RouterProvider";
import { LAB_ROOT, UX_LAWS_ROOT, PLAYGROUND_ROOT, WCAG_ROOT, routeElement } from "./router/routes";
import { useRouter } from "./router/useRouter";

const PAGE_TITLES = {
  home: "UX Playground — Four Elements. One Experience.",
  air: "Air · UX Psychology — UX Playground",
  water: "Water · UX Laws — UX Playground",
  fire: "Fire · UX Heuristics — UX Playground",
  life: "Life · WCAG Accessibility — UX Playground",
  balance: "Earth Balance Challenge — UX Playground",
};

// Route → page component. Anything unknown falls back to the home page.
// Heuristics Lab routes ("fire/lab…") all render HeuristicsLabPage, loaded only when visited.
const HeuristicsLabPage = lazy(() =>
  import("../pages/fire/lab/HeuristicsLabPage").then((module) => ({
    default: module.HeuristicsLabPage,
  })),
);
// UX Laws routes ("water/laws…") all render the UX Laws page, loaded only when visited.
const UxLawsPage = lazy(() =>
  import("../pages/water/ux-laws/UxLawsPage").then((module) => ({
    default: module.UxLawsPage,
  })),
);
// WCAG Playground routes ("life/wcag…") all render the WCAG Playground page, loaded only when visited.
const WcagPlaygroundPage = lazy(() =>
  import("../pages/life/wcag/WcagPage").then((module) => ({
    default: module.WcagPage,
  })),
);
// UX Psychology Playground routes ("air/playground…") render the Playground page, loaded only when visited.
const PsychologyPlaygroundPage = lazy(() =>
  import("../pages/air/playground/PlaygroundPage").then((module) => ({
    default: module.PlaygroundPage,
  })),
);
const PAGES = {
  home: HomePage,
  air: AirPage,
  water: WaterPage,
  fire: FirePage,
  life: LifePage,
  balance: BalancePage,
};

// `Header` and `Home` let the v2 preview (src/v2) swap in its own header and home page.
function AppShell({ Header, Home }) {
  const { route } = useRouter();
  const mainRef = useRef(null);
  const isFirstRender = useRef(true);
  useEffect(() => {
    // The sub-areas (Heuristics Lab, UX Laws, WCAG and UX Psychology Playgrounds) set their own titles.
    if (PAGE_TITLES[route]) document.title = PAGE_TITLES[route];
    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
      mainRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [route]);
  const PageComponent = route.startsWith(LAB_ROOT)
    ? HeuristicsLabPage
    : route.startsWith(UX_LAWS_ROOT)
      ? UxLawsPage
      : route.startsWith(WCAG_ROOT)
        ? WcagPlaygroundPage
        : route.startsWith(PLAYGROUND_ROOT)
          ? PsychologyPlaygroundPage
          : route === "home"
            ? Home
            : (PAGES[route] ?? Home);
  const element = routeElement(route);
  return (
    <>
      <ScrollLink className="skip" target="main">
        Skip to content
      </ScrollLink>
      <Header />
      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        style={{
          outline: "none",
        }}
        data-element={element === "home" || element === "balance" ? undefined : element}
      >
        <Suspense fallback={<div className="wrap band muted">Loading…</div>}>
          <PageComponent />
        </Suspense>
      </main>
      <SiteFooter />
      <Announcer />
    </>
  );
}

export function App({ Header = SiteHeader, Home = HomePage }) {
  return (
    <RouterProvider>
      <ProgressProvider>
        <AppShell Header={Header} Home={Home} />
      </ProgressProvider>
    </RouterProvider>
  );
}
