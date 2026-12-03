// Text for the Life territory page. Exercises are wired up in pages/life/LifePage.jsx.
export const LIFE_PAGE = {
  lede: "Life is everyone who uses what we make — including the people products most often forget. Learn the Web Content Accessibility Guidelines, then design, test and audit for them.",
  method: {
    title: "What accessibility is — and why WCAG",
    lede: "Disability is a mismatch between a person and their environment. Accessible design removes those mismatches. WCAG is the international standard that describes how.",
    cards: [
      {
        title: "Not a minority",
        text: "The WHO estimates about 1.3 billion people — 1 in 6 — live with significant disability. Many more have temporary or situational limits.",
      },
      {
        title: "Testable, not vague",
        text: "WCAG 2.2 has 87 success criteria at levels A, AA and AAA. Most can be checked objectively, which is why laws refer to them.",
      },
      {
        title: "People over checklists",
        text: "Passing WCAG removes many barriers, but not all. Testing with disabled people finds what checklists miss.",
      },
    ],
    evidence:
      "Sources: W3C WCAG 2.2 (2023); WHO Global report on health equity for persons with disabilities (2022). The screens in these exercises are fictional.",
  },
  sections: [
    {
      id: "codex",
      name: "Principles",
      frag: "life.codex",
      title: "The principles of access",
      lede: "Twelve foundations of accessible design: what each means, who it helps, how to apply it, and the WCAG criteria behind it.",
      hint: "Read all twelve to recover this fragment.",
    },
    {
      id: "contrast",
      name: "Contrast Lab",
      frag: "life.contrast",
      title: "Contrast Lab",
      lede: "Four colour pairs from ordinary interfaces, all failing. Adjust each until it passes WCAG AA — and watch the ratio as you go.",
      hint: "Bring all four pairs up to AA.",
    },
    {
      id: "keyboard",
      name: "Keyboard",
      frag: "life.keyboard",
      title: "Keyboard Navigation Challenge",
      lede: "A table-booking widget that only works with a mouse. Put your mouse aside, find what blocks you, repair it, and book with the keyboard alone.",
      hint: "Apply all four repairs, then book using only the keyboard.",
    },
    {
      id: "detective",
      name: "A11y Detective",
      frag: "life.detective",
      title: "Accessibility Detective",
      lede: "A fictional event sign-up page with eight accessibility barriers — and two things done well. Inspect each part and name the WCAG criterion.",
      hint: "Identify all eight barriers yourself.",
    },
    {
      id: "screenreader",
      name: "Screen Reader",
      frag: "life.screenreader",
      title: "Screen Reader Perspective",
      lede: "The same small card, built twice. Step through each version the way a screen reader would and hear the difference semantics make.",
      hint: "Step through both versions to the end.",
    },
    {
      id: "inclusive",
      name: "Inclusive Design",
      frag: "life.inclusive",
      title: "Inclusive Design Challenge",
      lede: "One video-call joining screen, four people with different needs. Choose a design for each decision and see who it includes.",
      hint: "Find the most inclusive choice for all four decisions.",
    },
    {
      id: "audit",
      name: "Accessibility Audit",
      frag: "life.audit",
      title: "Accessibility Audit",
      lede: "A practical WCAG 2.2 checklist for your own product: twenty key checks with how to test each one, and a report you can copy.",
      hint: "Check all twenty items on your own product.",
    },
  ],
  closing: {
    notDoneTitle: "Life keeps growing.",
    notDone: "still to bloom. Return any time — your progress is kept in this browser.",
    done: "Every fragment of Life recovered. Its quarter of the Earth now grows green.",
    note: "Life completes the circle back to Air: accessibility is psychology applied to everyone — attention, memory and perception differ from person to person.",
  },
};
