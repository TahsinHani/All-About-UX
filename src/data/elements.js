export const ELEMENTS = {
  air: {
    id: "air",
    card: {
      tagline: "The element of understanding",
      text: "Before an interaction, there is a person. Discover what moves the human mind.",
    },
    name: "Air",
    discipline: "UX Psychology",
    theme: "The Human Mind",
    headline: "Understand the Human Behind the Screen.",
    philosophy:
      "Invisible, everywhere, and always moving. Every click is carried by attention, memory and emotion.",
    intro:
      "How people perceive, think, remember and decide — and why the same screen feels effortless to one person and overwhelming to another.",
    learn: [
      "Cognitive load",
      "Mental models",
      "Attention and memory",
      "Gestalt perception",
      "Emotional design",
    ],
    landscape: "Floating isles held up by wind currents and drifting cloud.",
  },
  water: {
    id: "water",
    card: {
      tagline: "The element of flow",
      text: "Find the patterns beneath interaction, and design with the current—not against it.",
    },
    name: "Water",
    discipline: "UX Laws",
    theme: "The Flow of Human Interaction",
    headline: "Design With the Flow of Human Behaviour.",
    philosophy:
      "Water follows predictable paths. So do people — most of the time, and never absolutely.",
    intro:
      "The recurring patterns in how people point, choose, scan and remember — and where those patterns stop being reliable.",
    learn: [
      "Fitts's and Hick's laws",
      "Jakob's Law",
      "Serial position and Peak-End",
      "Proximity and similarity",
      "Tesler's Law",
    ],
    landscape: "Rivers and falls that carve the easiest path through stone.",
  },
  fire: {
    id: "fire",
    card: {
      tagline: "The element of refinement",
      text: "Turn friction into insight. Learn to see usability problems—and forge better solutions.",
    },
    name: "Fire",
    discipline: "UX Heuristics",
    theme: "The Art of Usability",
    headline: "Turn Usability Problems Into Better Experiences.",
    philosophy:
      "Fire tests and refines. Heuristics are the heat we hold an interface to, to see what cracks.",
    intro:
      "Nielsen's ten usability heuristics, how to spot violations, rate their severity and turn them into better design.",
    learn: [
      "The ten heuristics",
      "Finding violations",
      "Severity rating",
      "Auditing an interface",
      "Designing the fix",
    ],
    landscape: "A forge-mountain where interfaces are tested in controlled flame.",
  },
  life: {
    id: "life",
    card: {
      tagline: "The element of inclusion",
      text: "A world is only whole when everyone belongs. Make inclusion part of every decision.",
    },
    name: "Life",
    discipline: "WCAG Accessibility",
    theme: "The Connection Between Everyone and Everything",
    headline: "Design a World Everyone Can Experience.",
    philosophy:
      "Life grows wherever it is given room. Design that includes every body and every mind lets everyone thrive.",
    intro:
      "WCAG 2.2 and inclusive design: perceivable, operable, understandable and robust experiences for people of every ability.",
    learn: [
      "POUR principles",
      "Colour contrast",
      "Keyboard and focus",
      "Screen reader semantics",
      "Conformance levels A–AAA",
    ],
    landscape: "A grove of luminous trees whose roots join every land.",
  },
};

export const ELEMENT_ORDER = ["air", "water", "fire", "life"];

export const ELEMENT_LINKS = [
  {
    a: "air",
    b: "water",
    label: "Behaviour becomes pattern",
    text: "Psychology explains the human limits; UX laws describe the patterns those limits produce.",
  },
  {
    a: "water",
    b: "fire",
    label: "Patterns become principles",
    text: "Predictable behaviour gives heuristics their footing: consistency works because people expect it.",
  },
  {
    a: "fire",
    b: "life",
    label: "Usable for everyone",
    text: "A heuristic evaluation is incomplete if it only imagines one kind of user. Many usability failures are accessibility failures.",
  },
  {
    a: "life",
    b: "air",
    label: "Every mind is different",
    text: "Cognitive accessibility is psychology applied with care: memory, attention and reading vary from person to person.",
  },
  {
    a: "air",
    b: "fire",
    label: "Minds shape principles",
    text: "“Recognition rather than recall” is a heuristic built directly on how memory works.",
  },
  {
    a: "water",
    b: "life",
    label: "Laws for every body",
    text: "Fitts’s Law is why WCAG 2.2 sets a minimum target size: small targets punish unsteady hands most.",
  },
];

/** One-line statements for the full-screen slides on the v2 home page. */
export const ELEMENT_STATEMENTS = {
  air: "Psychology explains why people behave as they do.",
  water: "Laws predict what they’ll do.",
  fire: "Heuristics let you audit a design.",
  life: "WCAG sets the floor for who can use it at all.",
};

export const ELEMENT_JOBS = {
  air: "Why people behave as they do",
  water: "What predicts what they’ll do",
  fire: "How to audit a design",
  life: "Who can use it at all",
};

export const ELEMENT_COLORS = {
  air: "#9fdcc8",
  water: "#6cc0f5",
  fire: "#ff7a45",
  life: "#a3d977",
};
