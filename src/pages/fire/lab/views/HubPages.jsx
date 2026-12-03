// The Lab's index pages: the heuristics library, the experiments and the games.
import { useState } from "react";
import { Link } from "../../../../components/Link";
import { H, L, SOON, SPOT } from "../../../../data/fire/lab/content";
import { HeuristicCard, LabHero, SoonCard } from "../components/ui";
import { EXPERIMENT_NAMES } from "../experiments";
import { dueList, dayNum, lab, plural } from "../labUtils";
import { useLab } from "../state/LabContext";

// Extra words people search for, per heuristic.
const KEYWORDS = {
  "01": "feedback loading progress status spinner success empty",
  "02": "jargon words language icons metaphor",
  "03": "undo redo cancel back exit close",
  "04": "consistency conventions platform standard",
  "05": "error prevention validation confirm constraints defaults slip",
  "06": "memory recall recognition visible labels menu",
  "07": "shortcut keyboard expert power efficiency",
  "08": "clutter minimal hierarchy noise",
  "09": "error message recover diagnose",
  10: "help documentation tooltip onboarding",
};

export function LibraryPage() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const list = H.filter(
    (item) =>
      !search ||
      `${item.id} ${item.name} ${item.handle} ${KEYWORDS[item.id]}`.toLowerCase().includes(search),
  );
  return (
    <LabHero crumb="Library" title="The 10 heuristics">
      <p className="lede">
        Jakob Nielsen’s ten rules of thumb for interface design, first published in 1994.
        Explanations here are our own.
      </p>
      <div className="hl-search">
        <label htmlFor="hl-q" className="vh">
          Search heuristics
        </label>
        <input
          id="hl-q"
          className="hl-input"
          type="search"
          placeholder="Search: undo, feedback, error…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <p className="hl-caption" role="status">
        {list.length} of 10 shown
      </p>
      <div className="hl-grid">
        {list.length ? (
          list.map((item) => <HeuristicCard key={item.id} item={item} />)
        ) : (
          <p className="hl-soft">Nothing matches “{search}”. Try “undo” or “feedback”.</p>
        )}
      </div>
    </LabHero>
  );
}

export function ExperimentsPage() {
  const { state } = useLab();
  return (
    <LabHero crumb="Lab" title="Experiments">
      <p className="lede">
        Ten small experiments, one per heuristic. Each lets you feel the problem before you read
        about it, and each also opens its lesson.
      </p>
      <p className="hl-caption">{Object.keys(state.exp).length} of 10 finished</p>
      <div className="hl-grid">
        {H.map((item) =>
          item.pub ? (
            <Link key={item.id} to={lab(item.id)} className="hl-card">
              <span className="hl-num">{item.id}</span>
              <h3>{EXPERIMENT_NAMES[item.id]}</h3>
              <p className="hl-soft">{L[item.id].expIntro}</p>
              <span className="hl-placard">{state.exp[item.id] ? "Completed ✓" : item.name}</span>
            </Link>
          ) : (
            <SoonCard key={item.id} title={item.name} />
          ),
        )}
      </div>
    </LabHero>
  );
}

export function PlayPage() {
  const { state } = useLab();
  const [today] = useState(dayNum);
  const due = dueList(state, today).length;
  const spotBest = SPOT.filter((round) => state.spot[round.id] !== undefined)
    .map((round) => `${round.title.split(" ")[0]} ${state.spot[round.id]}`)
    .join(" · ");
  const games = [
    [
      "spot",
      "Recognition · 2 screens",
      "Spot the Violation",
      "Find the problems, name the heuristic, explain why, and ignore the decoys.",
      spotBest ? `Best: ${spotBest}` : "Not played yet",
    ],
    [
      "showdown",
      "Trade-offs · 6 rounds",
      "Usability Showdown",
      "Choose between two designs for a specific context, then say why.",
      state.show.done ? `Best: ${state.show.best} of 12` : "Not played yet",
    ],
    [
      "drill",
      "Memory · 10 cards",
      "Recall Drill",
      "Answer from memory, then check. Missed heuristics come back sooner.",
      due ? `${plural(due, "heuristic")} due for review` : "Nothing due right now",
    ],
  ];
  return (
    <LabHero crumb="Play" title="Practise until it sticks">
      <p className="lede">
        Each game trains a different skill: spotting problems, weighing trade-offs, and remembering
        the names.
      </p>
      <div className="hl-grid">
        {games.map(([page, kicker, title, text, score]) => (
          <Link key={page} to={lab(page)} className="hl-card">
            <span className="hl-placard">{kicker}</span>
            <h3>{title}</h3>
            <p className="hl-soft">{text}</p>
            <span className="hl-caption">{score}</span>
          </Link>
        ))}
        {SOON.games.map(([title, text]) => (
          <SoonCard key={title} title={title}>
            <p className="hl-soft">{text}</p>
          </SoonCard>
        ))}
      </div>
    </LabHero>
  );
}
