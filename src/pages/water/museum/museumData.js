// Look-ups over the museum's data (data/water/museum), shared by every page of the museum.
import { CONNECTIONS, MAP_NAMES } from "../../../data/water/museum/connections";
import { EXHIBITS } from "../../../data/water/museum/exhibits";
import { GAMES } from "../../../data/water/museum/games";
import { WING_ORDER } from "../../../data/water/museum/wings";

/** The twelve exhibits with a hands-on experiment, in order. */
export const FLAGSHIPS = EXHIBITS.filter((item) => item.flagship);

/** The exhibit with this slug, or undefined. */
export const exhibit = (slug) => EXHIBITS.find((item) => item.slug === slug);

export const game = (id) => GAMES.find((item) => item.id === id);

/** "No. 01 · Law · 1952" */
export const exhibitLabel = (item) =>
  [`No. ${String(item.no).padStart(2, "0")}`, item.type, item.year].filter(Boolean).join(" · ");

/** Every connection that touches `slug`, seen from that exhibit. */
export function connectionsOf(slug) {
  return CONNECTIONS.filter((link) => link.a === slug || link.b === slug)
    .map((link) => ({
      other: link.a === slug ? link.b : link.a,
      type: link.type,
      note: link.note,
    }))
    .filter((link) => exhibit(link.other));
}

/** Pairs of exhibits that pull in opposite directions. */
export const COMPETING_PAIRS = CONNECTIONS.filter((link) => link.type === "competing");

/** A short name that fits on the map. */
export const mapName = (slug) => MAP_NAMES[slug] ?? exhibit(slug).name;

/** Exhibits grouped by wing: { see: [...], think: [...], … } */
export const EXHIBITS_BY_WING = Object.fromEntries(
  WING_ORDER.map((wing) => [wing, EXHIBITS.filter((item) => item.wing === wing)]),
);

/** What each level of evidence means, for an exhibit's fine print. */
export function evidenceMeaning(evidence) {
  if (evidence === "Well-replicated") return "Found again and again in independent studies.";
  if (evidence === "With caveats")
    return "Supported, but the size or the exact numbers depend on context.";
  if (evidence === "Contested")
    return "Replications disagree; treat it as an idea to test, not a rule.";
  return "A design convention or expert principle, not a lab finding.";
}

/** Fisher–Yates shuffle into a new array. */
export function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
