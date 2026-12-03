import { useState } from "react";
import { EarthGlobe } from "../../components/EarthGlobe";
import { ScenarioQuiz } from "../../components/exercises/ScenarioQuiz";
import { BALANCE_SCENARIOS } from "../../data/balance/scenarios";
import { ELEMENT_ORDER } from "../../data/elements";
import { seededShuffle } from "../../utils/seededShuffle";

// Shuffle each problem's lenses (in a stable order) so the answer's position isn't a pattern.
const QUESTIONS = BALANCE_SCENARIOS.map((scenario, index) => {
  const order = seededShuffle(
    scenario.options.map((_, i) => i),
    `balance-${index}`,
  );
  return { ...scenario, options: order.map((i) => scenario.options[i]) };
});

// How many problems belong to each element (two each).
const PER_ELEMENT = Object.fromEntries(
  ELEMENT_ORDER.map((id) => [id, QUESTIONS.filter((question) => question.answer === id).length]),
);

export function BalanceChallenge() {
  const [answers, setAnswers] = useState(() => QUESTIONS.map(() => null));

  const balance = Object.fromEntries(
    ELEMENT_ORDER.map((id) => {
      const right = QUESTIONS.filter(
        (question, index) => question.answer === id && answers[index] === id,
      ).length;
      return [id, right / PER_ELEMENT[id]];
    }),
  );
  const percent = (value) => `${Math.round(value * 100)}%`;

  return (
    <div className="balance-ex">
      <ScenarioQuiz
        questions={QUESTIONS}
        fragment="earth.balance"
        idPrefix="eb"
        prompt="Which lens reaches the root cause?"
        counter="Problem"
        onAnswer={setAnswers}
        verdict={(score, total) =>
          score === total
            ? "Perfect balance. You saw past every symptom to its cause."
            : score >= total * 0.6
              ? "A strong balance. Review the problems you missed — each points to a territory worth revisiting."
              : "The Earth is still uneven. Each miss points to a territory worth revisiting."
        }
      />
      <div className="balance-globe">
        <EarthGlobe
          balance={balance}
          label={`The Earth in balance: Air ${percent(balance.air)}, Water ${percent(balance.water)}, Fire ${percent(balance.fire)}, Life ${percent(balance.life)}.`}
          className="balance-earth"
        />
        <ul className="balance-legend">
          {ELEMENT_ORDER.map((id) => (
            <li key={id} data-element={id}>
              <span className="bl-dot" aria-hidden="true" />
              {id[0].toUpperCase() + id.slice(1)} · {percent(balance[id])}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
