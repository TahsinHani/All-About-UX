import { ScenarioQuiz } from "../../../components/exercises/ScenarioQuiz";
import { VIOLATION_SCENARIOS } from "../../../data/fire/violations";
import { HEURISTICS } from "../../../data/heuristics";

const name = (n) => HEURISTICS[n - 1].name;

const QUESTIONS = VIOLATION_SCENARIOS.map((scenario) => ({
  scene: scenario.scene,
  snippet: scenario.snippet,
  options: scenario.opts.map((n) => ({ id: n, tag: n, label: name(n) })),
  answer: scenario.a,
  why: scenario.why,
  note: scenario.also
    ? "Real problems often break more than one heuristic. Evaluators name the most direct one and note the others."
    : undefined,
  closer: `Closer to heuristic ${scenario.a}: ${name(scenario.a)}.`,
  review: `${scenario.a} · ${name(scenario.a)}${scenario.also ? ` (also ${scenario.also})` : ""}`,
}));

export function ViolationChallenge() {
  return (
    <ScenarioQuiz
      questions={QUESTIONS}
      fragment="fire.violations"
      idPrefix="vq"
      prompt="Which heuristic is most directly violated?"
      result={(score, total) => `You identified ${score} of ${total} violations.`}
      verdict={(score, total) =>
        score === total
          ? "A flawless evaluation."
          : score >= 5
            ? "Strong instincts. Review the ones you missed — they often involve two heuristics at once."
            : "Heuristics overlap, and that’s normal. Review each answer below, then try again."
      }
    />
  );
}
