import { Link } from "../../components/Link";
import { ScenarioQuiz } from "../../components/exercises/ScenarioQuiz";
import { TerritoryArt } from "../../components/territory/TerritoryArt";
import { TerritoryPage } from "../../components/territory/TerritoryPage";
import { AIR_PAGE } from "../../data/air/page";
import { PERCEPTION_EXPERIMENTS } from "../../data/air/perception";
import {
  MENTAL_MODEL_PREDICTIONS,
  PSYCHOLOGY_IN_ACTION,
  PSYCHOLOGY_QUIZ,
} from "../../data/air/scenarios";
import { ELEMENTS } from "../../data/elements";
import { CognitiveLoad } from "./exercises/CognitiveLoad";
import { MindCodex } from "./exercises/MindCodex";

// Section id → exercise. Section text and order live in data/air/page.js.
const EXERCISES = {
  codex: <MindCodex />,
  load: <CognitiveLoad />,
  perception: (
    <ScenarioQuiz
      questions={PERCEPTION_EXPERIMENTS}
      fragment="air.perception"
      idPrefix="pe"
      counter="Experiment"
      verdict={() =>
        "There is no wrong eye — these effects are automatic for almost everyone. That is exactly why designers can rely on them."
      }
    />
  ),
  mental: (
    <ScenarioQuiz
      questions={MENTAL_MODEL_PREDICTIONS}
      fragment="air.mental"
      idPrefix="mm"
      prompt="What do you predict?"
      counter="Prediction"
    />
  ),
  action: (
    <ScenarioQuiz
      questions={PSYCHOLOGY_IN_ACTION}
      fragment="air.action"
      idPrefix="pa"
      prompt="Which psychology is at work?"
    />
  ),
  quiz: (
    <ScenarioQuiz
      questions={PSYCHOLOGY_QUIZ}
      fragment="air.quiz"
      idPrefix="aq"
      prompt="Choose the best answer."
      counter="Question"
    />
  ),
};

export function AirPage() {
  return (
    <TerritoryPage
      element="air"
      info={ELEMENTS.air}
      art={<TerritoryArt element="air" />}
      {...AIR_PAGE}
      exercises={EXERCISES}
      extraLinks={
        // The only addition to the Air page: the way into the UX Psychology Playground.
        <Link to="air/playground" className="btn">
          Enter UX Psychology Playground <span className="arrow">→</span>
        </Link>
      }
    />
  );
}
