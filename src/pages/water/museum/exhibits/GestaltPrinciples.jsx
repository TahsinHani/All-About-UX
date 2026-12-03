// No. 10 Gestalt Principles: four stations — proximity, similarity, common region and closure.
import { useEffect, useRef, useState } from "react";
import { CompareVersions, ExperimentFrame, Feedback, Segmented } from "../components/ui";

const STATIONS = [
  { value: "proximity", label: "Proximity" },
  { value: "similarity", label: "Similarity" },
  { value: "region", label: "Common region" },
  { value: "closure", label: "Closure" },
];
const COLUMNS = 6;
const ROWS = 4;
const DOT = 26;
const ARCS = 12;
// The order in which closure's arcs disappear, so the circle breaks up evenly.
const REMOVAL_ORDER = [1, 7, 4, 10, 2, 8, 5, 11, 0, 6, 3];
const GROUPINGS = ["Rows", "Columns", "Just a grid"];

/** A 6 × 4 grid of dots, scaled down to fit narrow screens. Optional colours and boxes. */
function DotGrid({ colGap, rowGap, color, boxes }) {
  const width = COLUMNS * DOT + (COLUMNS - 1) * colGap + 16;
  const height = ROWS * DOT + (ROWS - 1) * rowGap + 16;
  const ref = useRef(null);
  const [available, setAvailable] = useState(1000);
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(() => setAvailable(element.clientWidth));
    observer.observe(element);
    setAvailable(element.clientWidth);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, available / width);
  return (
    <div
      ref={ref}
      className="flex w-full justify-center overflow-hidden"
      style={{ height: height * scale }}
      role="img"
      aria-label={`A grid of ${ROWS} rows and ${COLUMNS} columns of dots`}
    >
      <div
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          padding: 8,
          flex: "none",
        }}
      >
        <div
          className="relative inline-grid"
          style={{ gridTemplateColumns: `repeat(${COLUMNS}, ${DOT}px)`, columnGap: colGap, rowGap }}
        >
          {boxes &&
            [0, 1, 2].map((pair) => (
              <span
                key={pair}
                className="lm-region-box"
                aria-hidden="true"
                style={{
                  left: pair * 2 * (DOT + colGap) - 8,
                  width: 2 * DOT + colGap + 16,
                  top: -8,
                  height: ROWS * DOT + (ROWS - 1) * rowGap + 16,
                }}
              />
            ))}
          {Array.from({ length: ROWS * COLUMNS }, (_, index) => {
            const row = Math.floor(index / COLUMNS);
            const column = index % COLUMNS;
            return (
              <span
                key={index}
                className="lm-grid-dot"
                style={{
                  background: color ? color(row, column) : "var(--lm-ink)",
                  gridRow: row + 1,
                  gridColumn: column + 1,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** "What do you see?" answer chips. */
function WhatDoYouSee({ answer, options, picked, onAnswer }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[15px] font-semibold">What do you see?</span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className="lm-chip"
            aria-pressed={picked === option}
            onClick={() => onAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {picked && (
        <p className="vh" role="status">
          {picked === answer
            ? "That matches what the principle predicts."
            : "Most people see the other grouping."}
        </p>
      )}
    </div>
  );
}

const point = (angle) => `${100 + 80 * Math.cos(angle)} ${100 + 80 * Math.sin(angle)}`;

function GroupingExperiment({ onComplete }) {
  const [station, setStation] = useState("proximity");
  const [visited, setVisited] = useState([]); // stations touched
  const [spacing, setSpacing] = useState(0); // −100 rows apart … 100 columns apart
  const [colouring, setColouring] = useState("none"); // none | cols | rows
  const [boxes, setBoxes] = useState(false);
  const [gap, setGap] = useState(8);
  const [removed, setRemoved] = useState(0);
  const [answers, setAnswers] = useState({}); // station → picked answer

  const touch = (id) => {
    if (visited.includes(id)) return;
    const next = [...visited, id];
    setVisited(next);
    if (next.length === STATIONS.length) onComplete();
  };
  const answer = (id, value) => {
    setAnswers((all) => ({ ...all, [id]: value }));
    touch(id);
  };
  const reset = () => {
    setSpacing(0);
    setColouring("none");
    setBoxes(false);
    setGap(8);
    setRemoved(0);
    setAnswers({});
    setVisited([]);
    setStation("proximity");
  };

  const colGap = 14 + Math.max(0, spacing) * 0.5;
  const rowGap = 14 + Math.max(0, -spacing) * 0.5;
  const proximityAnswer = spacing > 15 ? "Columns" : spacing < -15 ? "Rows" : "Just a grid";
  const similarityAnswer =
    colouring === "cols" ? "Columns" : colouring === "rows" ? "Rows" : "Just a grid";
  const regionAnswer = boxes ? "Three column pairs" : "Rows";

  return (
    <ExperimentFrame
      title="play with grouping"
      status={`${visited.length}/4 stations`}
      onReset={reset}
      controls={
        <Segmented label="Station" value={station} onChange={setStation} options={STATIONS} />
      }
      aside={
        <>
          <span className="lm-placard">What the principle predicts</span>
          {station === "proximity" && (
            <p className="text-[15px]">
              Things that are close together look like a group. Pull the columns apart and you see
              rows; pull the rows apart and you see columns — same dots.
            </p>
          )}
          {station === "similarity" && (
            <p className="text-[15px]">
              Things that look alike look related. Colour alternate columns and the evenly spaced
              grid suddenly reads as columns.
            </p>
          )}
          {station === "region" && (
            <p className="text-[15px]">
              A shared boundary groups things — strongly enough to beat spacing. Space the dots into
              rows, then draw the boxes.
            </p>
          )}
          {station === "closure" && (
            <p className="text-[15px]">
              Your brain completes shapes. Remove pieces of the circle and notice how long it stays
              a circle.
            </p>
          )}
          {visited.length === STATIONS.length && (
            <Feedback
              tone="correct"
              kicker="All four stations"
              title="Layout talks before words do"
            >
              Spacing, likeness, boxes and gaps all told you how things group — before you read
              anything. That’s why spacing is the first tool for structuring a screen.
            </Feedback>
          )}
        </>
      }
    >
      {station === "proximity" && (
        <div className="flex flex-col gap-5">
          <DotGrid colGap={colGap} rowGap={rowGap} />
          <label className="flex flex-col gap-1 text-[15px] font-semibold">
            Spacing
            <input
              type="range"
              min={-100}
              max={100}
              value={spacing}
              onChange={(event) => {
                setSpacing(Number(event.target.value));
                touch("proximity");
              }}
              className="lm-range"
              aria-valuetext={
                spacing > 15 ? "columns spread apart" : spacing < -15 ? "rows spread apart" : "even"
              }
            />
            <span className="flex justify-between text-[12px] font-normal text-ink-muted">
              <span>Rows apart</span>
              <span>Even</span>
              <span>Columns apart</span>
            </span>
          </label>
          <WhatDoYouSee
            answer={proximityAnswer}
            options={GROUPINGS}
            picked={answers.proximity}
            onAnswer={(value) => answer("proximity", value)}
          />
          {answers.proximity && (
            <p className="text-[15px] font-semibold" role="status">
              {answers.proximity === proximityAnswer
                ? "Exactly what proximity predicts."
                : `Most people see ${proximityAnswer === "Just a grid" ? "an even grid" : proximityAnswer.toLowerCase()} here. Move the slider and look again.`}
            </p>
          )}
        </div>
      )}
      {station === "similarity" && (
        <div className="flex flex-col gap-5">
          <DotGrid
            colGap={18}
            rowGap={18}
            color={(row, column) =>
              (colouring === "cols" && column % 2) || (colouring === "rows" && row % 2)
                ? "var(--lm-signal)"
                : "var(--lm-ink)"
            }
          />
          <Segmented
            label="Colour"
            value={colouring}
            onChange={(value) => {
              setColouring(value);
              touch("similarity");
            }}
            options={[
              { value: "none", label: "All the same" },
              { value: "cols", label: "Colour columns" },
              { value: "rows", label: "Colour rows" },
            ]}
          />
          <WhatDoYouSee
            answer={similarityAnswer}
            options={GROUPINGS}
            picked={answers.similarity}
            onAnswer={(value) => answer("similarity", value)}
          />
          {answers.similarity && (
            <p className="text-[15px] font-semibold" role="status">
              {answers.similarity === similarityAnswer
                ? "Exactly what similarity predicts."
                : `Most people see ${similarityAnswer.toLowerCase()} here.`}
            </p>
          )}
        </div>
      )}
      {station === "region" && (
        <div className="flex flex-col gap-5">
          <DotGrid colGap={10} rowGap={30} boxes={boxes} />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="lm-btn lm-btn-s"
              aria-pressed={boxes}
              onClick={() => {
                setBoxes(!boxes);
                touch("region");
              }}
            >
              {boxes ? "Remove the boxes" : "Draw the boxes"}
            </button>
          </div>
          <WhatDoYouSee
            answer={regionAnswer}
            options={["Rows", "Three column pairs"]}
            picked={answers.region}
            onAnswer={(value) => answer("region", value)}
          />
          {answers.region && (
            <p className="text-[15px] font-semibold" role="status">
              {answers.region === regionAnswer
                ? boxes
                  ? "The boxes beat the spacing — common region wins."
                  : "Spacing alone makes rows."
                : boxes
                  ? "Most people see the boxed pairs once they’re drawn."
                  : "Without boxes, most people see rows."}
            </p>
          )}
        </div>
      )}
      {station === "closure" && (
        <div className="flex flex-col gap-5">
          <div className="flex justify-center">
            <svg
              viewBox="0 0 200 200"
              className="lm-closure"
              role="img"
              aria-label={`A circle drawn as ${ARCS - removed} of ${ARCS} arcs`}
            >
              {Array.from({ length: ARCS }, (_, index) => {
                if (REMOVAL_ORDER.slice(0, removed).includes(index)) return null;
                const from = (index / ARCS) * Math.PI * 2;
                const to = ((index + 1) / ARCS) * Math.PI * 2 - gap / 100;
                return (
                  <path
                    key={index}
                    d={`M ${point(from)} A 80 80 0 0 1 ${point(to)}`}
                    fill="none"
                    stroke="var(--lm-ink)"
                    strokeWidth="10"
                    strokeLinecap="butt"
                  />
                );
              })}
            </svg>
          </div>
          <label className="flex flex-col gap-1 text-[15px] font-semibold">
            Pieces removed: {removed} of {ARCS}
            <input
              type="range"
              min={0}
              max={ARCS - 1}
              value={removed}
              onChange={(event) => {
                setRemoved(Number(event.target.value));
                touch("closure");
              }}
              className="lm-range"
            />
          </label>
          <label className="flex flex-col gap-1 text-[15px] font-semibold">
            Gap between pieces
            <input
              type="range"
              min={0}
              max={40}
              value={gap}
              onChange={(event) => {
                setGap(Number(event.target.value));
                touch("closure");
              }}
              className="lm-range"
            />
          </label>
          <WhatDoYouSee
            answer="A circle"
            options={["A circle", "Separate arcs"]}
            picked={answers.closure}
            onAnswer={(value) => answer("closure", value)}
          />
          {answers.closure && (
            <p className="text-[15px] font-semibold" role="status">
              {answers.closure === "A circle"
                ? `Still a circle with ${removed} of ${ARCS} pieces gone — that’s closure.`
                : "You’ve found where closure gives up. Slide back and watch the circle return."}
            </p>
          )}
        </div>
      )}
    </ExperimentFrame>
  );
}

const SIGN_UP_FIELDS = ["First name", "Email", "Password"];

/** A sign-up form with equal spacing everywhere, or labels that hug their fields. */
function SignUpForm({ good }) {
  return (
    <form className="flex max-w-sm flex-col" onSubmit={(event) => event.preventDefault()}>
      {SIGN_UP_FIELDS.map((name) => {
        const id = `lm-gestalt-${good ? "good" : "bad"}-${name.replace(/\s/g, "-")}`;
        return (
          <div
            key={name}
            className="flex flex-col"
            style={{ gap: good ? 6 : 18, marginBottom: good ? 22 : 18 }}
          >
            <label htmlFor={id} className="text-[14px] font-semibold">
              {name}
            </label>
            <input id={id} className="lm-field" type={name === "Password" ? "password" : "text"} />
          </div>
        );
      })}
      <button type="submit" className="lm-btn lm-btn-ink self-start">
        Create account
      </button>
    </form>
  );
}

export function GestaltPrinciples({ part, onComplete }) {
  if (part === "experiment") return <GroupingExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="A sign-up form"
      badLabel="Equal spacing"
      goodLabel="Spacing that groups"
      bad={<SignUpForm />}
      good={<SignUpForm good />}
      badText="Each label sits exactly halfway between two fields. Is “Email” labelling the box above it or below it? Your eye has to check."
      goodText="Labels hug their own field, and there’s more space between pairs than within them. Proximity does the explaining — no boxes needed."
    />
  );
}
