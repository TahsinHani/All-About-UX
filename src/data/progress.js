// Knowledge fragments a visitor can recover, one per exercise.
// Recovering every fragment of a territory earns its badge.
export const FRAGMENTS = {
  air: [
    { id: "air.codex", name: "Read every concept of the mind" },
    { id: "air.load", name: "Cognitive Load Challenge" },
    { id: "air.perception", name: "Perception Experiment" },
    { id: "air.mental", name: "Mental Model Challenge" },
    { id: "air.action", name: "Psychology in Action" },
    { id: "air.quiz", name: "UX Psychology Quiz" },
  ],
  water: [
    { id: "water.codex", name: "Read every law" },
    { id: "water.fitts", name: "Fitts’s Law Playground" },
    { id: "water.hick", name: "Hick’s Law Experiment" },
    { id: "water.jakob", name: "Jakob’s Law Challenge" },
    { id: "water.gestalt", name: "Gestalt Explorer" },
    { id: "water.decision", name: "Design Decision Simulator" },
  ],
  fire: [
    { id: "fire.codex", name: "Read all ten heuristics" },
    { id: "fire.detective", name: "UX Detective" },
    { id: "fire.violations", name: "Heuristic Violation Challenge" },
    { id: "fire.fix", name: "Fix the Interface" },
    { id: "fire.severity", name: "Severity Ranking" },
    { id: "fire.beforeafter", name: "Before and After" },
    { id: "fire.audit", name: "Usability Audit" },
  ],
  life: [
    { id: "life.codex", name: "Read every accessibility principle" },
    { id: "life.contrast", name: "Contrast Lab" },
    { id: "life.keyboard", name: "Keyboard Navigation Challenge" },
    { id: "life.detective", name: "Accessibility Detective" },
    { id: "life.screenreader", name: "Screen Reader Perspective" },
    { id: "life.inclusive", name: "Inclusive Design Challenge" },
    { id: "life.audit", name: "Accessibility Audit" },
  ],
  earth: [{ id: "earth.balance", name: "Earth Balance Challenge" }],
};

export const BADGES = {
  air: "Mind Explorer",
  water: "Flow Master",
  fire: "Usability Guardian",
  life: "Accessibility Champion",
  earth: "UX Architect",
};
