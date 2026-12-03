// Text for the Fire territory page. Exercises are wired up in pages/fire/FirePage.jsx.
export const FIRE_PAGE = {
  lede: "Heuristics are the heat we hold an interface to. Learn Jakob Nielsen’s ten usability heuristics, then use them the way practitioners do: find problems, rate them, and design the fix.",
  method: {
    title: "What a heuristic evaluation is — and isn’t",
    lede: "An expert review: evaluators inspect an interface against a set of broad principles and record where it falls short. It is fast and cheap, which is why it is everywhere.",
    cards: [
      {
        title: "Independent, then together",
        text: "NN/g recommends three to five people evaluate the same interface independently, because any single evaluator misses issues.",
      },
      {
        title: "Probable, not proven",
        text: "It finds likely problems without recruiting participants. It cannot replace research with real users — use its results to decide what to test.",
      },
      {
        title: "Context decides",
        text: "Breaking a heuristic isn’t automatically wrong. A hidden mobile menu trades visibility for space; justify exceptions with research.",
      },
    ],
    evidence:
      "Source: Nielsen Norman Group, “How to Conduct a Heuristic Evaluation”. The ten heuristics are design heuristics — rules of thumb, not empirical laws.",
  },
  sections: [
    {
      id: "codex",
      name: "The ten heuristics",
      frag: "fire.codex",
      title: "The ten heuristics",
      lede: "Each heuristic, unpacked: what it means, why it matters, where you’ve met it, and the mistakes designers make applying it.",
      hint: "Read all ten to recover this fragment.",
    },
    {
      id: "detective",
      name: "UX Detective",
      frag: "fire.detective",
      title: "UX Detective",
      lede: "A fictional rail-booking checkout with ten usability violations hidden in plain sight — and two parts done well. Inspect it piece by piece.",
      hint: "Identify all ten violations yourself.",
    },
    {
      id: "violations",
      name: "Violation Challenge",
      frag: "fire.violations",
      title: "Heuristic Violation Challenge",
      lede: "Eight short scenarios from real kinds of products. Name the heuristic each one breaks.",
      hint: "Finish all eight scenarios.",
    },
    {
      id: "fix",
      name: "Fix the Interface",
      frag: "fire.fix",
      title: "Fix the Interface",
      lede: "A sign-up form with four problems. Choose a fix for each and watch the form change. Some fixes only half-work.",
      hint: "Find the strongest fix for all four problems.",
    },
    {
      id: "severity",
      name: "Severity Ranking",
      frag: "fire.severity",
      title: "Severity Ranking",
      lede: "Not every problem deserves the same urgency. Rate five findings on Nielsen’s 0–4 scale, then compare your reasoning.",
      hint: "Rate all five and compare.",
    },
    {
      id: "before-after",
      name: "Before and After",
      frag: "fire.beforeafter",
      title: "Before and After",
      lede: "Three everyday moments, redesigned. Drag the slider to reveal the improved version and the reasoning behind each change.",
      hint: "Explore all three examples.",
    },
    {
      id: "audit",
      name: "Usability Audit",
      frag: "fire.audit",
      title: "Usability Audit",
      lede: "A working checklist you can take to your own product. Mark each heuristic, rate what you find, and copy a tidy report.",
      hint: "Review all ten heuristics on your own product.",
    },
  ],
  closing: {
    notDoneTitle: "The forge stays lit.",
    notDone: "still in the embers. Return any time — your progress is kept in this browser.",
    done: "Every fragment of Fire recovered. Its quarter of the Earth now burns at full strength.",
    note: "Fire is joined to Life on the map: many usability failures you found here — colour-only errors, missing labels, hover-only help — are also accessibility failures.",
  },
};
