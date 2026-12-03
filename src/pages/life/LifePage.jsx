import { Link } from "../../components/Link";
import { TerritoryArt } from "../../components/territory/TerritoryArt";
import { TerritoryPage } from "../../components/territory/TerritoryPage";
import { ELEMENTS } from "../../data/elements";
import { LIFE_PAGE } from "../../data/life/page";
import { A11yAudit } from "./exercises/A11yAudit";
import { A11yCodex } from "./exercises/A11yCodex";
import { A11yDetective } from "./exercises/A11yDetective";
import { ContrastLab } from "./exercises/ContrastLab";
import { InclusiveDesign } from "./exercises/InclusiveDesign";
import { KeyboardChallenge } from "./exercises/KeyboardChallenge";
import { ScreenReaderPerspective } from "./exercises/ScreenReaderPerspective";

// Section id → exercise. Section text and order live in data/life/page.js.
const EXERCISES = {
  codex: <A11yCodex />,
  contrast: <ContrastLab />,
  keyboard: <KeyboardChallenge />,
  detective: <A11yDetective />,
  screenreader: <ScreenReaderPerspective />,
  inclusive: <InclusiveDesign />,
  audit: <A11yAudit />,
};

export function LifePage() {
  return (
    <TerritoryPage
      element="life"
      info={ELEMENTS.life}
      art={<TerritoryArt element="life" />}
      {...LIFE_PAGE}
      exercises={EXERCISES}
      extraLinks={
        // The only addition to the Life page: the way into the WCAG Playground.
        <Link to="life/wcag" className="btn">
          Enter WCAG Playground <span className="arrow">→</span>
        </Link>
      }
    />
  );
}
