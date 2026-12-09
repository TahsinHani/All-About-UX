// Entry for the v2 preview (/v2/): the same app and pages, with a new header and home page.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "../app/App";
import { TerritoryExtraContext } from "../components/territory/TerritoryExtraContext";
import { TensionViewContext } from "../pages/home/knowledge-map/TensionViewContext";
import { ConceptStack } from "./ConceptStack";
import { TensionStory } from "./TensionStory";
import { Header } from "./Header";
import { HomePage } from "./HomePage";
import "../styles/index.css";
import "lenis/dist/lenis.css";
import "./v2.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TerritoryExtraContext value={(element) => <ConceptStack element={element} />}>
      <TensionViewContext value={(props) => <TensionStory {...props} />}>
        <App Header={Header} Home={HomePage} />
      </TensionViewContext>
    </TerritoryExtraContext>
  </StrictMode>,
);
