import { Link } from "../../components/Link";
import { ScenarioQuiz } from "../../components/exercises/ScenarioQuiz";
import { TerritoryArt } from "../../components/territory/TerritoryArt";
import { TerritoryPage } from "../../components/territory/TerritoryPage";
import { ELEMENTS } from "../../data/elements";
import { DESIGN_DECISIONS } from "../../data/water/decisions";
import { WATER_PAGE } from "../../data/water/page";
import { FittsPlayground } from "./exercises/FittsPlayground";
import { GestaltExplorer } from "./exercises/GestaltExplorer";
import { HickExperiment } from "./exercises/HickExperiment";
import { JakobChallenge } from "./exercises/JakobChallenge";
import { LawsCodex } from "./exercises/LawsCodex";

// Section id → exercise. Section text and order live in data/water/page.js.
const EXERCISES = {
  codex: <LawsCodex />,
  fitts: <FittsPlayground />,
  hick: <HickExperiment />,
  jakob: <JakobChallenge />,
  gestalt: <GestaltExplorer />,
  decision: (
    <ScenarioQuiz
      questions={DESIGN_DECISIONS}
      fragment="water.decision"
      idPrefix="dd"
      prompt="Which law should most inform this decision?"
      counter="Decision"
    />
  ),
};

export function WaterPage() {
  return (
    <TerritoryPage
      element="water"
      info={ELEMENTS.water}
      art={<TerritoryArt element="water" />}
      {...WATER_PAGE}
      exercises={EXERCISES}
      extraLinks={
        // The only addition to the Water page: the way into UX Laws.
        <Link to="water/laws" className="btn">
          Enter UX Laws <span className="arrow">→</span>
        </Link>
      }
    />
  );
}
