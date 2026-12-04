// The four games, keyed by the game id used in data/water/ux-laws/games.js and in the route
// (#water/laws/play/<id>).
import { BetterDesign } from "./BetterDesign";
import { MatchTheLaw } from "./MatchTheLaw";
import { SpotTheMistake } from "./SpotTheMistake";
import { UxDetective } from "./UxDetective";

export const GAME_COMPONENTS = {
  "spot-the-mistake": SpotTheMistake,
  "better-design": BetterDesign,
  "match-the-law": MatchTheLaw,
  "ux-detective": UxDetective,
};
