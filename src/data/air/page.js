// Text for the Air territory page. Exercises are wired up in pages/air/AirPage.jsx.
export const AIR_PAGE = {
  lede: "Air is the invisible part of every interface: the attention, memory and expectations people bring with them. Learn how minds meet screens, then feel those limits for yourself.",
  method: {
    title: "Psychology in design — what it can and can’t tell you",
    lede: "Cognitive and behavioural psychology explain why people notice, remember and choose what they do. Designers borrow these findings to predict where an interface will strain the mind.",
    cards: [
      {
        title: "Findings, not formulas",
        text: "Most results come from controlled experiments. They point you to likely effects; they don’t guarantee them in your product.",
      },
      {
        title: "Some results don’t replicate",
        text: "Psychology has had a replication crisis. Effects like ego depletion and some priming studies have not held up — prefer well-replicated findings.",
      },
      {
        title: "Ethics come first",
        text: "Knowing how decisions are made gives you power over them. Use it to help people do what they came to do, never to trick them.",
      },
    ],
    evidence:
      "Each concept below names its key research. Where evidence is mixed or often misquoted, the codex says so.",
  },
  sections: [
    {
      id: "codex",
      name: "Concepts of the mind",
      frag: "air.codex",
      title: "Concepts of the mind",
      lede: "Ten ideas from cognitive and behavioural psychology that shape every interface: what each means, the research behind it, and how to design with it.",
      hint: "Read all ten to recover this fragment.",
    },
    {
      id: "load",
      name: "Cognitive Load",
      frag: "air.load",
      title: "Cognitive Load Challenge",
      lede: "A money-transfer screen buried under everything a product team ever wanted on it. Remove what adds load — but keep what the task truly needs.",
      hint: "Remove every extraneous element and keep every essential one.",
    },
    {
      id: "perception",
      name: "Perception",
      frag: "air.perception",
      title: "Perception Experiment",
      lede: "Five quick experiments on your own eyes. Answer with your first impression — that is the point.",
      hint: "Complete all five experiments.",
    },
    {
      id: "mental",
      name: "Mental Models",
      frag: "air.mental",
      title: "Mental Model Challenge",
      lede: "Predict what familiar interfaces will do. Where your prediction and the product disagree, someone is about to make a confident mistake.",
      hint: "Make all six predictions.",
    },
    {
      id: "action",
      name: "Psychology in Action",
      frag: "air.action",
      title: "Psychology in Action",
      lede: "Six real kinds of design decisions. Name the psychology working beneath each one.",
      hint: "Finish all six scenarios.",
    },
    {
      id: "quiz",
      name: "Quiz",
      frag: "air.quiz",
      title: "UX Psychology Quiz",
      lede: "Eight questions about applying psychology well — and spotting when it is misapplied. Scenarios, not memorisation.",
      hint: "Answer all eight questions.",
    },
  ],
  closing: {
    notDoneTitle: "The winds keep moving.",
    notDone: "still drifting. Return any time — your progress is kept in this browser.",
    done: "Every fragment of Air recovered. Its quarter of the Earth now breathes freely.",
    note: "Air flows into Water on the map: many UX laws — Hick, Miller, Prägnanz — are psychology findings turned into design rules of thumb.",
  },
};
