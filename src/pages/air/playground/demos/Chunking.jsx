import { useEffect } from "react";
import { CHUNK_ROUND_1, CHUNK_ROUND_2 } from "../../../../data/air/playground/content";
import { Btn, Eyebrow, Findings } from "../components/ui";
import { playgroundStore } from "../state/playgroundStore";
import { focusSoon, useDemoState } from "./useDemo";

const INTRO = { ph: "intro", round: 1, input: "", r1: 0 };

/** Lab 3: twelve letters for 5 seconds, twice; chunked the second time. */
export function Chunking() {
  const [k, setK] = useDemoState(
    "demo-chunk",
    INTRO,
    (x) => x.ph === "show",
    (x) => ({ ...x, ph: "intro" }),
  );

  useEffect(() => {
    if (k.ph !== "show") return undefined;
    const timer = setTimeout(() => {
      setK((x) => ({ ...x, ph: "test" }));
      focusSoon("#ap-ckin");
    }, 5000);
    return () => clearTimeout(timer);
  }, [k.ph, setK]);

  const show = (round) => setK({ ...k, ph: "show", round, input: "" });
  const check = () => {
    const target = k.round === 1 ? CHUNK_ROUND_1 : CHUNK_ROUND_2;
    const got = (k.input || "").toUpperCase().replace(/[^A-Z]/g, "");
    let n = 0;
    for (let i = 0; i < 12; i++) if (got[i] === target[i]) n++;
    if (k.round === 1) setK({ ...k, ph: "mid", r1: n });
    else {
      setK({
        ...k,
        ph: "done",
        summary: `Round 1 (random order): ${k.r1} of 12 in place. Round 2 (IBM FBI CIA USA): ${n} of 12. Same twelve letters; the second time they formed four familiar chunks. If you don't know those acronyms they wouldn't help: chunks depend on what you already know.`,
      });
      playgroundStore.finishDemo("chunk");
    }
  };

  if (k.ph === "intro")
    return (
      <div className="ap-card ap-max600">
        <p className="ap-m0">
          Two rounds. Each shows 12 letters for 5 seconds; then type them back in order.
        </p>
        <div>
          <Btn primary onClick={() => show(1)}>
            Start round 1
          </Btn>
        </div>
      </div>
    );
  if (k.ph === "show")
    return (
      <>
        <Eyebrow ink>Round {k.round} · memorise</Eyebrow>
        <div className="ap-mono ap-ck-letters">
          {k.round === 1 ? CHUNK_ROUND_1 : "IBM FBI CIA USA"}
        </div>
      </>
    );
  if (k.ph === "test")
    return (
      <>
        <label className="ap-stack ap-gap8 ap-b">
          Round {k.round}: type the 12 letters in order
          <input
            className="ap-in ap-mono ap-ck-input"
            id="ap-ckin"
            type="text"
            autoComplete="off"
            value={k.input}
            onChange={(e) => setK({ ...k, input: e.target.value })}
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
  if (k.ph === "mid")
    return (
      <div className="ap-card ap-max600">
        <p className="ap-m0">Round 1: {k.r1} of 12 letters in the right place.</p>
        <div>
          <Btn primary onClick={() => show(2)}>
            Start round 2
          </Btn>
        </div>
      </div>
    );
  return (
    <Findings demo="chunk" summary={k.summary} again="Try again" onAgain={() => setK(INTRO)} />
  );
}
