import { useEffect } from "react";
import { VON_RESTORFF_WORDS as WORDS } from "../../../../data/air/playground/content";
import { Btn, Eyebrow, Findings } from "../components/ui";
import { randomInt } from "../playgroundData";
import { playgroundStore } from "../state/playgroundStore";
import { focusSoon, useDemoState } from "./useDemo";

const INTRO = { ph: "intro", iso: 4, input: "" };

/** Lab 5: nine words for 6 seconds, one highlighted. Which do you remember? */
export function VonRestorff() {
  const [v, setV] = useDemoState(
    "demo-vonr",
    INTRO,
    (x) => x.ph === "show",
    (x) => ({ ...x, ph: "intro" }),
  );

  useEffect(() => {
    if (v.ph !== "show") return undefined;
    const timer = setTimeout(() => {
      setV((x) => ({ ...x, ph: "test" }));
      focusSoon("#ap-vrin");
    }, 6000);
    return () => clearTimeout(timer);
  }, [v.ph, setV]);

  const check = () => {
    const typed = v.input
      .toLowerCase()
      .split(/[,\s]+/)
      .filter(Boolean);
    const hits = WORDS.filter((w) => typed.includes(w.toLowerCase()));
    const iso = hits.includes(WORDS[v.iso]);
    setV({
      ...v,
      ph: "done",
      summary: `You recalled ${hits.length} of 9 words. The highlighted word was "${WORDS[v.iso]}", and you ${iso ? "did" : "did not"} recall it. ${iso ? "That fits the isolation effect, in one try." : "Single tries vary; the effect shows up across many people and lists."}`,
    });
    playgroundStore.finishDemo("vonr");
  };

  if (v.ph === "intro")
    return (
      <div className="ap-card ap-max600">
        <p className="ap-m0">
          You&apos;ll see 9 words for 6 seconds. Then type as many as you remember.
        </p>
        <div>
          <Btn primary onClick={() => setV({ ph: "show", iso: randomInt(9), input: "" })}>
            Show the list
          </Btn>
        </div>
      </div>
    );
  if (v.ph === "show")
    return (
      <>
        <div className="ap-vr-grid">
          {WORDS.map((w, i) => (
            <div key={w} className={`ap-vr-word ${i === v.iso ? "iso" : ""}`}>
              {w}
            </div>
          ))}
        </div>
        <Eyebrow>Remember them…</Eyebrow>
      </>
    );
  if (v.ph === "test")
    return (
      <>
        <label className="ap-stack ap-gap8 ap-b">
          Type the words you remember, separated by commas
          <input
            className="ap-in"
            id="ap-vrin"
            type="text"
            autoComplete="off"
            value={v.input}
            onChange={(e) => setV({ ...v, input: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && check()}
          />
        </label>
        <div>
          <Btn primary onClick={check}>
            Check
          </Btn>
        </div>
      </>
    );
  return <Findings demo="vonr" summary={v.summary} again="Try again" onAgain={() => setV(INTRO)} />;
}
