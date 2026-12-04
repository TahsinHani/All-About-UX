// No. 02 Fitts's Law: hit twelve targets, half big and near, half small and far, and compare.
import { useEffect, useRef, useState } from "react";
import { TapButton } from "../components/TapButton";
import { CompareVersions, ExperimentFrame, Feedback, InformalNote, Meter } from "../components/ui";

const TARGETS = 12;

/** A ref for an element plus its current size. */
function useSize() {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 600, h: 360 });
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const measure = () => setSize({ w: element.clientWidth, h: element.clientHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, []);
  return [ref, size];
}

/**
 * Place the next target relative to the last one: "easy" targets are 76 px and close,
 * "hard" ones are 26 px and far. Falls back to an edge if no random spot fits.
 */
function placeTarget(from, kind, width, height) {
  const size = kind === "easy" ? 76 : 26;
  const margin = size / 2 + 6;
  for (let attempt = 0; attempt < 60; attempt++) {
    const angle = Math.random() * Math.PI * 2;
    const distance =
      kind === "easy"
        ? 70 + Math.random() * 50
        : Math.max(200, Math.min(width, height) * 0.55) + Math.random() * 120;
    const x = from.x + Math.cos(angle) * distance;
    const y = from.y + Math.sin(angle) * distance;
    if (x > margin && x < width - margin && y > margin && y < height - margin) {
      return { x, y, size, kind };
    }
  }
  return {
    x:
      kind === "easy"
        ? Math.min(width - 50, from.x + 60)
        : from.x > width / 2
          ? margin
          : width - margin,
    y: kind === "easy" ? from.y : from.y > height / 2 ? margin : height - margin,
    size,
    kind,
  };
}

function TargetExperiment({ onComplete }) {
  const [areaRef, { w: width, h: height }] = useSize();
  const [running, setRunning] = useState(false);
  const [target, setTarget] = useState(null);
  const [hits, setHits] = useState([]); // { kind, ms }
  const [misses, setMisses] = useState([]); // { x, y, kind }
  const order = useRef([]);
  const shownAt = useRef(0);

  const start = () => {
    order.current = Array.from({ length: TARGETS }, (_, i) => (i % 2 === 0 ? "easy" : "hard")).sort(
      () => Math.random() - 0.5,
    );
    setHits([]);
    setMisses([]);
    setRunning(true);
    areaRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
    setTarget(placeTarget({ x: width / 2, y: height / 2 }, order.current[0], width, height));
    shownAt.current = performance.now();
  };

  const hit = () => {
    if (!target) return;
    const ms = Math.round(performance.now() - shownAt.current);
    const next = [...hits, { kind: target.kind, ms }];
    setHits(next);
    if (next.length >= TARGETS) {
      setRunning(false);
      setTarget(null);
      onComplete();
      return;
    }
    setTarget(placeTarget(target, order.current[next.length], width, height));
    shownAt.current = performance.now();
  };

  /** A tap on the empty area (not on the target) is a miss, drawn as a dot. */
  const miss = (event) => {
    if (!running || !target || event.target.closest("button")) return;
    const box = event.currentTarget.getBoundingClientRect();
    setMisses((list) => [
      ...list,
      { x: event.clientX - box.left, y: event.clientY - box.top, kind: target.kind },
    ]);
  };

  const reset = () => {
    setRunning(false);
    setTarget(null);
    setHits([]);
    setMisses([]);
  };

  const averageFor = (kind) => {
    const list = hits.filter((item) => item.kind === kind).map((item) => item.ms);
    return list.length ? Math.round(list.reduce((sum, ms) => sum + ms, 0) / list.length) : 0;
  };
  const easy = averageFor("easy");
  const hard = averageFor("hard");
  const max = Math.max(easy, hard, 1);
  const easyMisses = misses.filter((item) => item.kind === "easy").length;
  const hardMisses = misses.filter((item) => item.kind === "hard").length;
  const finished = hits.length >= TARGETS;
  const missLabel = (count) => `${count} miss${count === 1 ? "" : "es"}`;

  return (
    <ExperimentFrame
      title="hit the targets"
      status={running ? `${hits.length} / ${TARGETS}` : undefined}
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">Your time per target · informal</span>
          <Meter
            label="Big & near"
            value={easy}
            max={max}
            display={easy ? `${easy} ms · ${missLabel(easyMisses)}` : "—"}
          />
          <Meter
            label="Small & far"
            value={hard}
            max={max}
            display={hard ? `${hard} ms · ${missLabel(hardMisses)}` : "—"}
            tone="signal"
          />
          {finished ? (
            <Feedback
              tone="correct"
              kicker="What you just felt"
              title={
                hard > easy
                  ? `Small, far targets took ${Math.round((hard / Math.max(easy, 1) - 1) * 100)}% longer`
                  : "Close call this time"
              }
            >
              {hard > easy
                ? "Distance and size together set how hard a target is. That’s why tiny, far-off buttons feel hostile — especially on a phone."
                : "Practice and luck can even things out over a dozen taps. Try again and watch your misses."}{" "}
              {hardMisses > easyMisses
                ? `You also missed the small ones more (${hardMisses} vs ${easyMisses}).`
                : ""}
            </Feedback>
          ) : (
            <p className="text-[15px] text-ink-soft">
              Twelve targets: half big and close to the last one, half small and far away. Tap each
              as quickly as you can.
            </p>
          )}
          <InformalNote />
        </>
      }
    >
      <div ref={areaRef} onPointerDown={miss} className="lm-target-area">
        {!running && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
            <strong className="font-display text-[clamp(24px,3vw,32px)] leading-tight">
              {finished ? "All twelve hit." : "Ready when you are."}
            </strong>
            <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={start}>
              {finished ? "Go again" : "Start"}
            </button>
          </div>
        )}
        {misses.map((spot, index) => (
          <span
            key={index}
            className="lm-miss-dot"
            style={{ left: spot.x, top: spot.y }}
            aria-hidden="true"
          />
        ))}
        {target && (
          <TapButton
            key={hits.length}
            aria-label={`Target ${hits.length + 1} of ${TARGETS}`}
            onTap={hit}
            className="lm-anim-pop lm-target"
            style={{ left: target.x, top: target.y, width: target.size, height: target.size }}
          />
        )}
      </div>
    </ExperimentFrame>
  );
}

/** A phone permission prompt with tiny targets, or thumb-sized ones. */
function PermissionPrompt({ good }) {
  const [said, setSaid] = useState("");
  return (
    <div className="lm-mock-card mx-auto flex max-w-[380px] flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <strong className="font-display text-lg">Turn on notifications?</strong>
        {good ? (
          <button
            type="button"
            aria-label="Close"
            onClick={() => setSaid("Closed — easy to hit.")}
            className="-m-2 flex h-11 w-11 items-center justify-center text-xl"
          >
            ×
          </button>
        ) : (
          <button
            type="button"
            aria-label="Close"
            onClick={() => setSaid("You hit the 12px close button. Nice aim.")}
            className="flex h-3 w-3 items-center justify-center text-[10px] leading-none"
          >
            ×
          </button>
        )}
      </div>
      <p className="text-[14px] text-ink-soft">We’ll tell you when your order ships.</p>
      {good ? (
        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="lm-btn lm-btn-primary w-full"
            onClick={() => setSaid("Turned on.")}
          >
            Turn on
          </button>
          <button type="button" className="lm-btn w-full" onClick={() => setSaid("Not now.")}>
            Not now
          </button>
        </div>
      ) : (
        <div className="flex justify-end gap-2 text-[12px]">
          <button type="button" className="underline" onClick={() => setSaid("“No” — on purpose?")}>
            No
          </button>
          <button type="button" className="underline" onClick={() => setSaid("“Yes”.")}>
            Yes
          </button>
        </div>
      )}
      <p className="lm-caption min-h-[16px]" role="status">
        {said}
      </p>
    </div>
  );
}

export function FittsLaw({ part, onComplete }) {
  if (part === "experiment") return <TargetExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="A permission prompt on a phone"
      badLabel="Tiny targets"
      goodLabel="Thumb-sized"
      bad={<PermissionPrompt />}
      good={<PermissionPrompt good />}
      badText="A 12-pixel close button in the corner and two small text links side by side. Try hitting them with a thumb: slow, and easy to tap the wrong one."
      goodText="Full-width buttons in thumb reach, at least 44 px tall, with space between them. The close button keeps a small icon but a 44 px hit area."
    />
  );
}
