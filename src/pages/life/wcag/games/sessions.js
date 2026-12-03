// New game sessions. Each game keeps its session with useKept(), so leaving a game and coming
// back carries on where you were. These run only from handlers and state initialisers.
import { DETECTIVE_SPOTS } from "../../../../data/life/wcag/games";
import { learningStore } from "../state/wcagStore";
import { CRITERIA, GUIDELINES, deckPool, mget, nowMs, shuffle, weighted } from "../wcagData";

/** The deck choice ("ess" or "all") shared by Flashcards, Name it and Sort, as in the artifact. */
export const DECK_KEY = "deck";
export const FLASHCARDS_KEY = "flashcards";

/** Up to 12 cards: due cards first (oldest first), then new ones; otherwise extra practice. */
export function newFlashcards({ mode = "num", prin = "" } = {}, deck) {
  const s = learningStore.get();
  const now = nowMs();
  const pool = deckPool(deck).filter((c) => !prin || c.p === prin);
  const due = pool
    .filter((c) => mget(s, c.id).b > 0 && mget(s, c.id).d <= now)
    .sort((a, b) => mget(s, a.id).d - mget(s, b.id).d);
  const fresh = pool.filter((c) => mget(s, c.id).b === 0);
  let q = [...due, ...fresh].slice(0, 12).map((c) => c.id);
  let extra = false;
  if (!q.length) {
    q = shuffle(pool)
      .slice(0, 12)
      .map((c) => c.id);
    extra = true;
  }
  return { mode, prin, q, extra, i: 0, flip: false, known: 0, missed: 0 };
}

/** Ten rounds, alternating number → name and name → number, four options from one principle. */
export function newNameIt(deck) {
  const q = weighted(learningStore.get(), deckPool(deck), 10).map((c, i) => ({
    id: c.id,
    dir: i % 2 ? "name" : "num",
    options: shuffle([
      c.id,
      ...shuffle(CRITERIA.filter((x) => x.p === c.p && x.id !== c.id))
        .slice(0, 3)
        .map((x) => x.id),
    ]),
  }));
  return { q, i: 0, res: [], pick: null };
}

/** Twelve criteria to sort into A, AA or AAA. */
export const newSort = (deck) => ({
  q: weighted(learningStore.get(), deckPool(deck), 12).map((c) => c.id),
  i: 0,
  res: [],
  pick: null,
});

/** The 13 guidelines in random order. */
export const newMap = () => ({
  q: shuffle(GUIDELINES).map((g) => g.id),
  i: 0,
  miss: 0,
  pick: null,
  placed: [],
});

export const DETECTIVE_ISSUES = DETECTIVE_SPOTS.filter((s) => s.issue).length;
export const newDetective = () => ({
  found: [],
  wrong: [],
  hints: 0,
  done: false,
  revealed: false,
  hint: null,
});

export const newMatchUp = () => ({ i: 0, res: [], phase: "sc", pick: null, pickP: null });
