// Achievements a visitor can earn in the UX Laws Museum. Each `test` reads the saved visit.
import { EXHIBITS } from "../../../../data/water/museum/exhibits";
import { WING_ORDER } from "../../../../data/water/museum/wings";
import { COMPETING_PAIRS, FLAGSHIPS, exhibit } from "../museumData";

export const ACHIEVEMENTS = [
  {
    id: "first-huh",
    title: "First huh",
    detail: "Finished your first experiment.",
    test: (visit) => visit.experiments.length >= 1,
  },
  {
    id: "wanderer",
    title: "Wanderer",
    detail: "Visited five exhibits.",
    test: (visit) => visit.visited.length >= 5,
  },
  {
    id: "every-wing",
    title: "Every wing",
    detail: "Visited an exhibit in every category.",
    test: (visit) =>
      WING_ORDER.every((wing) => visit.visited.some((slug) => exhibit(slug)?.wing === wing)),
  },
  {
    id: "rivals",
    title: "Met the rivals",
    detail: "Visited two principles that compete with each other.",
    test: (visit) =>
      COMPETING_PAIRS.some(({ a, b }) => visit.visited.includes(a) && visit.visited.includes(b)),
  },
  {
    id: "all-twelve",
    title: "Hands-on",
    detail: "Completed all twelve flagship experiments.",
    test: (visit) => FLAGSHIPS.every((item) => visit.experiments.includes(item.slug)),
  },
  {
    id: "sharp-eye",
    title: "Sharp eye",
    detail: "Cleared a Spot the UX Mistake round without a miss.",
    test: (visit) => visit.secrets.includes("spot-perfect"),
  },
  {
    id: "good-judge",
    title: "Good judge",
    detail: "Scored 7 or more in Choose the Better Design.",
    test: (visit) => (visit.games["better-design"]?.best ?? 0) >= 7,
  },
  {
    id: "matchmaker",
    title: "Matchmaker",
    detail: "Matched every law without a wrong pair.",
    test: (visit) => visit.secrets.includes("match-perfect"),
  },
  {
    id: "detective",
    title: "Case closed",
    detail: "Solved a UX Detective case.",
    test: (visit) => visit.secrets.includes("case-solved"),
  },
  {
    id: "tiny-target",
    title: "Tiny target",
    detail: "Found and hit the smallest link in UX Laws.",
    hint: "Somewhere on every UX Laws page there’s a very small target.",
    test: (visit) => visit.secrets.includes("tiny-link"),
  },
];

export const EXHIBIT_COUNT = EXHIBITS.length;
