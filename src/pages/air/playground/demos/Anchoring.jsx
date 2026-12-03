import { Btn, Eyebrow, Findings } from "../components/ui";
import { randomBetween } from "../playgroundData";
import { playgroundStore, useKept } from "../state/playgroundStore";
import { focusSoon } from "./useDemo";

/** Lab 6: a random number (12 or 85), then your estimate. */
export function Anchoring() {
  const [a, setA] = useKept("demo-anch", () => ({
    ph: "q1",
    anchor: randomBetween(0, 1) < 0.5 ? 12 : 85,
    est: "",
  }));
  const submit = () => {
    const e = parseInt(a.est, 10);
    if (Number.isNaN(e)) {
      document.getElementById("ap-anin")?.focus();
      return;
    }
    setA({
      ...a,
      ph: "done",
      summary: `Your anchor was ${a.anchor} and you estimated ${e}. The answer is 54 African UN member states. Half of visitors see 12 and half see 85; in research, the high-anchor group's average estimate ends up higher. Your single answer can't show that on its own.`,
    });
    playgroundStore.finishDemo("anch");
  };
  const answerQ1 = () => {
    setA({ ...a, ph: "q2" });
    focusSoon("#ap-anin");
  };

  if (a.ph === "q1")
    return (
      <div className="ap-card ap-max640">
        <Eyebrow ink>Question 1 of 2</Eyebrow>
        <p className="ap-m0 ap-f19 ap-lh145">
          Are there more or fewer than <strong>{a.anchor}</strong> African countries that are UN
          member states?
        </p>
        <div className="ap-row ap-gap10">
          <Btn onClick={answerQ1}>More</Btn>
          <Btn onClick={answerQ1}>Fewer</Btn>
        </div>
      </div>
    );
  if (a.ph === "q2")
    return (
      <div className="ap-card ap-max640">
        <Eyebrow ink>Question 2 of 2</Eyebrow>
        <label className="ap-stack ap-gap8 ap-f19">
          Your best estimate: how many?
          <input
            className="ap-in ap-w160"
            id="ap-anin"
            type="number"
            min="0"
            max="200"
            inputMode="numeric"
            value={a.est}
            onChange={(e) => setA({ ...a, est: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
        </label>
        <div>
          <Btn primary onClick={submit}>
            Submit
          </Btn>
        </div>
      </div>
    );
  return (
    <Findings
      demo="anch"
      summary={a.summary}
      again="Try with a new number"
      onAgain={() => setA({ ph: "q1", anchor: a.anchor === 12 ? 85 : 12, est: "" })}
    />
  );
}
