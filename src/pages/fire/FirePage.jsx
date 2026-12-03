import { Link } from "../../components/Link";
import { TerritoryPage } from "../../components/territory/TerritoryPage";
import { ELEMENTS } from "../../data/elements";
import { FIRE_PAGE } from "../../data/fire/page";
import { BeforeAfter } from "./exercises/BeforeAfter";
import { FixTheInterface } from "./exercises/FixTheInterface";
import { HeuristicCodex } from "./exercises/HeuristicCodex";
import { SeverityRanking } from "./exercises/SeverityRanking";
import { UsabilityAudit } from "./exercises/UsabilityAudit";
import { UxDetective } from "./exercises/UxDetective";
import { ViolationChallenge } from "./exercises/ViolationChallenge";
import { ForgeArt } from "./ForgeArt";

const EXERCISES = {
  codex: <HeuristicCodex />,
  detective: <UxDetective />,
  violations: <ViolationChallenge />,
  fix: <FixTheInterface />,
  severity: <SeverityRanking />,
  "before-after": <BeforeAfter />,
  audit: <UsabilityAudit />,
};

export function FirePage() {
  return (
    <TerritoryPage
      element="fire"
      info={ELEMENTS.fire}
      art={<ForgeArt />}
      {...FIRE_PAGE}
      exercises={EXERCISES}
      extraLinks={
        // The only addition to the Fire page: the way into the Heuristics Lab.
        <Link to="fire/lab" className="btn">
          Enter the Heuristics Lab <span className="arrow">→</span>
        </Link>
      }
    />
  );
}
