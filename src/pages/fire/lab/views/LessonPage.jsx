import { useEffect, useState } from "react";
import { Link } from "../../../../components/Link";
import { ScrollLink } from "../../../../components/ScrollLink";
import { L, REL, RELNAME } from "../../../../data/fire/lab/content";
import { HeuristicChip, Meter, Stage } from "../components/ui";
import { EXPERIMENTS } from "../experiments";
import { LESSONS, LEVELS, heuristic, lab, level } from "../labUtils";
import { LessonSpecimen } from "../specimens/LessonSpecimen";
import { useLab } from "../state/LabContext";
import { LessonQuiz } from "./LessonQuiz";

const PARTS = [
  ["try", "Try it"],
  ["def", "Definition"],
  ["why", "Why it matters"],
  ["ba", "Before & after"],
  ["viol", "Common violations"],
  ["recs", "Recommendations"],
  ["scen", "Scenarios"],
  ["rel", "Related"],
  ["quiz", "Quick check"],
  ["refs", "References"],
];
const sectionId = (part) => `hl-${part}`;

/** Card for one link on the heuristic map, seen from heuristic `id`. */
export function RelationCard({ relation, id }) {
  const [a, b, kind, text] = relation;
  return (
    <div className="hl-card hl-rel">
      <span className={`hl-placard ${kind === "compete" ? "hot" : ""}`}>{RELNAME[kind]}</span>
      <span>
        <HeuristicChip id={a === id ? b : a} />
      </span>
      <span className="hl-soft">{text}</span>
    </div>
  );
}

export function LessonPage({ id }) {
  const item = heuristic(id);
  const lesson = L[id];
  const { state, seeLesson } = useLab();
  const [version, setVersion] = useState("bad");
  useEffect(() => seeLesson(id), [id, seeLesson]);

  const index = LESSONS.indexOf(id);
  const prev = LESSONS[index - 1];
  const next = LESSONS[index + 1];
  const relations = REL.filter(([a, b]) => a === id || b === id);
  const value = level(state, id);
  const Experiment = EXPERIMENTS[lesson.exp];
  const shown = lesson[version];

  return (
    <div className="wrap hl-lesson">
      <section className="hl-lesson-hero">
        <div className="hl-stack">
          <p className="hl-placard">
            <Link to={lab("heuristics")}>Heuristics</Link> / {id} · Lesson {index + 1} of 10
          </p>
          <h1>{item.name}</h1>
          <p className="lede">
            <b className="hl-strong">“{item.handle}”</b>{" "}
            <span className="hl-caption">(our handle)</span>
          </p>
          <p className="hl-soft hl-measure">In the real world: {item.analogy}</p>
          <div className="hl-row">
            <span className="hl-placard">{LEVELS[value]}</span>
            <Meter value={value} />
          </div>
        </div>
        <div className="hl-bignum" aria-hidden="true">
          {id}
        </div>
      </section>

      <nav className="hl-toc" aria-label="On this page">
        {PARTS.map(([part, name]) => (
          <ScrollLink key={part} target={sectionId(part)}>
            {name}
          </ScrollLink>
        ))}
      </nav>

      <section className="hl-sec first" id={sectionId("try")}>
        <div className="hl-stack">
          <h2>Try it</h2>
          <p className="hl-soft hl-measure">{lesson.expIntro}</p>
          <Experiment key={id} hid={id} />
        </div>
      </section>

      <section className="hl-sec hl-two">
        <div className="hl-stack" id={sectionId("def")}>
          <h2>Definition</h2>
          <p className="hl-def hl-measure">{lesson.def}</p>
          <p className="hl-caption">
            Concept: Jakob Nielsen, 10 Usability Heuristics (1994), Nielsen Norman Group.
            Explanation in our own words.
          </p>
        </div>
        <div className="hl-stack" id={sectionId("why")}>
          <h2>Why it matters</h2>
          <p className="hl-soft hl-measure">{lesson.why}</p>
          {lesson.note && (
            <div className="hl-card">
              <span className="hl-placard">{lesson.note.h}</span>
              <p className="hl-soft">{lesson.note.p}</p>
            </div>
          )}
        </div>
      </section>

      <section className="hl-sec" id={sectionId("ba")}>
        <div className="hl-sec-h">
          <h2>Before &amp; after</h2>
          <div className="hl-seg" role="group" aria-label="Show version">
            {[
              ["bad", "Problem"],
              ["good", "Improved"],
            ].map(([key, name]) => (
              <button
                key={key}
                type="button"
                aria-pressed={version === key}
                onClick={() => setVersion(key)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="hl-two">
          <Stage>
            <LessonSpecimen id={id} good={version === "good"} />
          </Stage>
          <div className="hl-stack" aria-live="polite">
            <span className="hl-placard">{version === "good" ? "Improved" : "Problem"}</span>
            <h3>{shown.title}</h3>
            <ol className="hl-pinlist">
              {shown.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="hl-sec hl-two">
        <div className="hl-stack" id={sectionId("viol")}>
          <h2>Common violations</h2>
          <ul className="hl-plain hl-soft">
            {lesson.violations.map((violation) => (
              <li key={violation}>{violation}</li>
            ))}
          </ul>
        </div>
        <div className="hl-stack" id={sectionId("scen")}>
          <h2>Where you’ll meet it</h2>
          {lesson.scenarios.map(([where, what]) => (
            <div key={where} className="hl-card">
              <span className="hl-placard">{where}</span>
              <p className="hl-soft">{what}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="hl-sec" id={sectionId("recs")}>
        <div className="hl-sec-h">
          <h2>Recommendations</h2>
          <span className="hl-caption">Tagged by kind of claim</span>
        </div>
        <dl className="hl-recs">
          {lesson.recs.map(([kind, text]) => (
            <div key={text}>
              <dt>
                <span className={`hl-tag ${kind === "Pattern" ? "hot" : ""}`}>{kind}</span>
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="hl-sec hl-two" id={sectionId("rel")}>
        <div className="hl-stack">
          <h2>Related heuristics</h2>
          <p className="hl-soft">Our own analysis of how this heuristic interacts with others.</p>
          <Link to={lab("map")} className="btn ghost hl-start">
            Open the map
          </Link>
        </div>
        <div className="hl-stack">
          {relations.map((relation) => (
            <RelationCard key={relation[3]} relation={relation} id={id} />
          ))}
        </div>
      </section>

      <section className="hl-sec" id={sectionId("quiz")}>
        <LessonQuiz key={id} id={id} />
      </section>

      <section className="hl-sec" id={sectionId("refs")}>
        <h2 className="hl-gap-below">References</h2>
        <ul className="hl-plain hl-soft">
          {lesson.refs.map((ref) => (
            <li key={ref.t}>
              {ref.u ? (
                <a href={ref.u} target="_blank" rel="noreferrer">
                  {ref.t}
                </a>
              ) : (
                ref.t
              )}
            </li>
          ))}
        </ul>
      </section>

      <nav className="hl-sec hl-pager" aria-label="Lessons">
        {prev ? (
          <Link to={lab(prev)} className="btn ghost">
            ← {prev} {heuristic(prev).name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={lab(next)} className="btn">
            {next} {heuristic(next).name} →
          </Link>
        ) : (
          <Link to={lab("drill")} className="btn">
            Recall Drill →
          </Link>
        )}
      </nav>
    </div>
  );
}
