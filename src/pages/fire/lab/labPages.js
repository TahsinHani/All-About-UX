// Page names for the Heuristics Lab, used for the document title and the Lab's own navigation.
import { LAB_ROOT } from "../../../app/router/routes";
import { heuristic } from "./labUtils";

const TITLES = {
  home: "Heuristics Lab",
  heuristics: "The 10 heuristics",
  experiments: "Experiments",
  play: "Play",
  spot: "Spot the Violation",
  showdown: "Usability Showdown",
  drill: "Recall Drill",
  map: "Heuristic map",
  notebook: "Lab Notebook",
  references: "Sources",
  about: "About the Lab",
};

/** "fire/lab/03" → "03", "fire/lab" → "home". */
export const labPage = (route) => route.slice(LAB_ROOT.length + 1) || "home";

/** Which tab of the Lab navigation a page belongs to. */
export function labSection(page) {
  if (/^\d\d$/.test(page)) return "heuristics";
  if (["spot", "showdown", "drill"].includes(page)) return "play";
  return page;
}

export function labTitle(route) {
  const page = labPage(route);
  const name = /^\d\d$/.test(page) ? `${page} ${heuristic(page).name}` : TITLES[page];
  return page === "home"
    ? "Heuristics Lab · Fire — UX Playground"
    : `${name} · Heuristics Lab — UX Playground`;
}
