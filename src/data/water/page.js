// Text for the Water territory page. Exercises are wired up in pages/water/WaterPage.jsx.
export const WATER_PAGE = {
  lede: "Water is behaviour: how people move, choose and flow through an interface. Learn the laws that describe it — then measure them on yourself.",
  method: {
    title: "Laws, principles and rules of thumb",
    lede: "“UX laws” is a loose label. Some are measured laws from experimental psychology; others are useful observations from practice. Knowing which is which keeps you honest.",
    cards: [
      {
        title: "Measured laws",
        text: "Fitts’s and Hick’s laws come from controlled experiments and predict times with equations. They hold best for simple pointing and choosing.",
      },
      {
        title: "Perceptual principles",
        text: "Gestalt principles like proximity and similarity are robust, but descriptive: they tell you what people will see, not by how much.",
      },
      {
        title: "Rules of thumb",
        text: "Jakob’s, Tesler’s and Parkinson’s laws are wisdom from practice. Use them to frame decisions, then test with real people.",
      },
    ],
    evidence:
      "Each law in the codex is labelled with the kind of evidence behind it. Your measurements below are informal — a demonstration, not a study.",
  },
  sections: [
    {
      id: "codex",
      name: "The laws",
      frag: "water.codex",
      title: "The laws of flow",
      lede: "Thirteen laws and principles of UX: what each describes, where you’ve met it, how to use it — and how strong the evidence is.",
      hint: "Read all thirteen to recover this fragment.",
    },
    {
      id: "fitts",
      name: "Fitts’s Law",
      frag: "water.fitts",
      title: "Fitts’s Law Playground",
      lede: "Change a target’s size and distance, then hit it as fast as you can. Watch your times follow the curve.",
      hint: "Record eight hits across at least three difficulty levels.",
    },
    {
      id: "hick",
      name: "Hick’s Law",
      frag: "water.hick",
      title: "Hick’s Law Experiment",
      lede: "Find the named fruit as fast as you can. The number of choices doubles each round — your decision time won’t.",
      hint: "Finish all four rounds.",
    },
    {
      id: "jakob",
      name: "Jakob’s Law",
      frag: "water.jakob",
      title: "Jakob’s Law Challenge",
      lede: "The same tasks on two versions of a shop: one follows convention, one invents its own. Compare your times.",
      hint: "Complete all eight tasks.",
    },
    {
      id: "gestalt",
      name: "Gestalt Explorer",
      frag: "water.gestalt",
      title: "Gestalt Explorer",
      lede: "Twelve shapes and four principles. Switch between arrangements, or drag shapes yourself, and watch groups appear and dissolve.",
      hint: "Explore all four principles and move a shape yourself.",
    },
    {
      id: "decision",
      name: "Design Decisions",
      frag: "water.decision",
      title: "Design Decision Simulator",
      lede: "Seven real design calls. For each, choose the law that should most inform the decision.",
      hint: "Make all seven decisions.",
    },
  ],
  closing: {
    notDoneTitle: "The current keeps flowing.",
    notDone: "still downstream. Return any time — your progress is kept in this browser.",
    done: "Every fragment of Water recovered. Its quarter of the Earth now runs clear.",
    note: "Water runs into Fire on the map: the laws you measured here explain many heuristics — Fitts behind error prevention, Jakob behind consistency and standards.",
  },
};
