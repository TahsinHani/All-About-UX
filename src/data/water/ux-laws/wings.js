// UX Laws' seven categories ("wings"), in display order. Colours live in styles/sub-areas/water-laws.css
// as --lm-wing-<id>.
export const WING_ORDER = ["see", "think", "decide", "act", "feel", "find", "rules"];

export const WINGS = {
  see: {
    label: "Perception",
    story: "How we see",
  },
  think: {
    label: "Memory & cognition",
    story: "How we think",
  },
  decide: {
    label: "Decision making",
    story: "How we decide",
  },
  act: {
    label: "Interaction",
    story: "How we act",
  },
  feel: {
    label: "Emotion & experience",
    story: "How it feels",
  },
  find: {
    label: "Navigation & IA",
    story: "How we find",
  },
  rules: {
    label: "Heuristics",
    story: "Rules of thumb",
  },
};

// The kinds of claim an exhibit can be, in the order the collection filter lists them.
export const KINDS = ["Law", "Principle", "Effect", "Gestalt", "Heuristic", "Theory", "Technique"];
