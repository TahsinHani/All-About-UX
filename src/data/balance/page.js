// Text for the Earth Balance Challenge page (route #balance).
export const BALANCE_INFO = {
  name: "Earth",
  discipline: "Balance",
  theme: "All four elements together",
  headline: "Real problems don’t arrive labelled.",
};

export const BALANCE_PAGE = {
  lede: "A product team brings you eight problems. Each could be argued from any element — but one lens reaches the root cause. Choose it, and watch the Earth come into balance.",
  method: {
    title: "Why balance matters",
    lede: "Each discipline sees part of an experience. Psychology explains the mind, laws describe behaviour, heuristics test usability, and accessibility makes sure it all works for everyone. Good design decisions draw on all four.",
    cards: [
      {
        title: "One root cause, many symptoms",
        text: "A slow checkout may look like a usability flaw, but the cause can be cognitive load, a law ignored or a barrier for some users.",
      },
      {
        title: "Lenses, not silos",
        text: "Several answers here are partly right. The best one names the deepest cause — the fix that would help most people most.",
      },
      {
        title: "Best after the territories",
        text: "You can take the challenge any time, but it draws on all four territories. Visit them first for the strongest result.",
      },
    ],
    evidence: "Scenarios are fictional composites of common problems from product work.",
  },
  sections: [
    {
      id: "challenge",
      name: "The challenge",
      frag: "earth.balance",
      title: "Earth Balance Challenge",
      lede: "Eight problems, four lenses. Each correct choice brings light back to that element’s quarter of the Earth.",
      hint: "Finish all eight problems to recover this fragment.",
    },
  ],
  closing: {
    notDoneTitle: "The Earth waits for balance.",
    notDone: "still to recover. Return any time — your progress is kept in this browser.",
    done: "You brought all four elements together. That is what experience design is: not one discipline, but their balance.",
    note: "Every territory stays open. Return to any of them to sharpen one lens — the Earth remembers what you recover.",
  },
};
