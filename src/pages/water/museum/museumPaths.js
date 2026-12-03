// Paths inside the UX Laws Museum (#water/laws…) and the page title for each.
//
//   water/laws                      museum home
//   water/laws/collection[/<wing>]  the collection, optionally one category
//   water/laws/<exhibit slug>       one exhibit
//   water/laws/play[/<game id>]     the games room, or one game
//   water/laws/map[/<slug>]         the connections map, optionally focused on an exhibit
//   water/laws/about                sources and your visit
import { MUSEUM_ROOT } from "../../../router/routes";
import { WINGS } from "../../../data/water/museum/wings";
import { exhibit, game } from "./museumData";

/** Route for a museum path: museum("map") → "water/laws/map", museum() → "water/laws". */
export const museum = (...parts) => [MUSEUM_ROOT, ...parts].join("/");

/** "water/laws/play/match-the-law" → { page: "play", param: "match-the-law" } */
export function readMuseumPath(route) {
  const [first = "", param] = route.slice(MUSEUM_ROOT.length + 1).split("/");
  if (!first) return { page: "home" };
  if (["collection", "play", "map", "about"].includes(first)) return { page: first, param };
  return { page: "exhibit", param: first };
}

/** Which item of the museum navigation a page belongs to. */
export const museumSection = ({ page }) => (page === "exhibit" ? "collection" : page);

function pageName({ page, param }) {
  if (page === "exhibit") return exhibit(param)?.name;
  if (page === "collection") return param ? WINGS[param]?.label : "The collection";
  if (page === "play") return param ? game(param)?.name : "Play";
  if (page === "map") return "Connections map";
  if (page === "about") return "Sources & your visit";
}

export function museumTitle(route) {
  const path = readMuseumPath(route);
  const name = path.page === "home" ? null : pageName(path);
  return name ? `${name} · UX Laws — All About UX` : "UX Laws · Water — All About UX";
}
