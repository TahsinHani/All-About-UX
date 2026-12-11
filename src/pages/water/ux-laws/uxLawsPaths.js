// Paths inside UX Laws (#water/laws…) and the page title for each.
//
//   water/laws                      UX Laws home
//   water/laws/collection[/<wing>]  the collection, optionally one category
//   water/laws/<exhibit slug>       one exhibit
//   water/laws/play[/<game id>]     the games room, or one game
//   water/laws/map[/<slug>]         the connections map, optionally focused on an exhibit
//   water/laws/about                sources and your visit
import { UX_LAWS_ROOT } from "../../../app/router/routes";
import { WINGS } from "../../../data/water/ux-laws/wings";
import { exhibit, game } from "./uxLawsData";

/** Route for a UX Laws path: uxLaws("map") → "water/laws/map", uxLaws() → "water/laws". */
export const uxLaws = (...parts) => [UX_LAWS_ROOT, ...parts].join("/");

/** "water/laws/play/match-the-law" → { page: "play", param: "match-the-law" } */
export function readUxLawsPath(route) {
  const [first = "", param] = route.slice(UX_LAWS_ROOT.length + 1).split("/");
  if (!first) return { page: "home" };
  if (["collection", "play", "map", "about"].includes(first)) return { page: first, param };
  return { page: "exhibit", param: first };
}

/** Which item of the UX Laws navigation a page belongs to. */
export const uxLawsSection = ({ page }) => (page === "exhibit" ? "collection" : page);

function pageName({ page, param }) {
  if (page === "exhibit") return exhibit(param)?.name;
  if (page === "collection") return param ? WINGS[param]?.label : "The collection";
  if (page === "play") return param ? game(param)?.name : "Play";
  if (page === "map") return "Connections map";
  if (page === "about") return "Sources & your visit";
}

export function uxLawsTitle(route) {
  const path = readUxLawsPath(route);
  const name = path.page === "home" ? null : pageName(path);
  return name ? `${name} · UX Laws — UX Playground` : "UX Laws · Water — UX Playground";
}
