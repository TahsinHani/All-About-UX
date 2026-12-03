// WCAG Playground (#life/wcag…): words and settings for every page, from the owner's artifact.
// The criteria themselves are in criteria.js, the Detective case in detective.js and the
// Match-Up problems in matchUp.js.

/** Principle digit → [key, name, question, colour variable]. */
export const PRINCIPLES = {
  1: ["perceivable", "Perceivable", "Can everyone perceive the content?", "--wp-pP"],
  2: ["operable", "Operable", "Can everyone operate the interface?", "--wp-pO"],
  3: ["understandable", "Understandable", "Can everyone understand it?", "--wp-pU"],
  4: ["robust", "Robust", "Does it work with assistive technology?", "--wp-pR"],
};

/** The 12 essentials: the beginner deck. */
export const ESSENTIALS = [
  "1.1.1",
  "1.2.2",
  "1.3.1",
  "1.4.1",
  "1.4.3",
  "2.1.1",
  "2.4.4",
  "2.4.7",
  "2.5.8",
  "3.1.1",
  "3.3.2",
  "4.1.2",
];

/** Page id → page name, used for the browser title. */
export const PAGE_TITLES = {
  start: "Start here",
  glossary: "Glossary",
  about: "How this site is designed",
  home: "WCAG Playground",
  learn: "Learn",
  practise: "Practise",
  play: "Play",
  flashcards: "Flashcards",
  "name-it": "Name that criterion",
  sort: "Sort by level",
  map: "Build the WCAG map",
  detective: "Accessibility Detective",
  "match-up": "WCAG Match-Up",
  reference: "Reference",
};

/** Pages that belong under a main navigation item ("" = none). */
export const PAGE_SECTION = {
  glossary: "",
  about: "",
  flashcards: "play",
  "name-it": "play",
  sort: "play",
  map: "play",
  detective: "play",
  "match-up": "play",
};

export const MAIN_NAV = [
  ["start", "Start here"],
  ["learn", "Learn"],
  ["practise", "Practise"],
  ["play", "Play"],
  ["reference", "Reference"],
];

export const FOOTER_NAV = [
  ["start", "Start here"],
  ["learn", "Learn"],
  ["practise", "Practise"],
  ["play", "Play"],
  ["reference", "Reference"],
  ["glossary", "Glossary"],
  ["about", "How this site is designed"],
  ["data", "Your learning data"],
];

export const SOURCES = [
  ["https://www.w3.org/TR/WCAG22/", "WCAG 2.2 (W3C Recommendation)"],
  ["https://www.w3.org/WAI/WCAG22/Understanding/", "Understanding WCAG 2.2"],
  ["https://www.w3.org/WAI/WCAG22/quickref/", "How to Meet WCAG (Quick Reference)"],
];

/** Glossary terms. Dotted-underlined words on the pages open these in place. */
export const GLOSSARY = {
  accessibility:
    "Making sure people with disabilities can perceive, understand, navigate and interact with a website or app — and use it as well as anyone else.",
  WCAG: "Web Content Accessibility Guidelines. The international standard for web accessibility, published by the W3C. This site teaches version 2.2.",
  W3C: "World Wide Web Consortium — the organisation that creates web standards, including WCAG.",
  principle: "One of WCAG’s four big ideas: Perceivable, Operable, Understandable, Robust (POUR).",
  guideline:
    "A goal under a principle, such as “1.4 Distinguishable”. Guidelines aren’t tested directly; their success criteria are.",
  "success criterion":
    "A testable rule in WCAG, numbered like 1.4.3. Content either meets it or doesn’t. Plural: success criteria.",
  "conformance level":
    "How strict a success criterion is: A (minimum), AA (the usual target) or AAA (enhanced).",
  "assistive technology":
    "Tools people use to access computers, such as screen readers, screen magnifiers, speech recognition and switch controls.",
  "screen reader":
    "Software that reads the screen aloud or sends it to a braille display. Used mostly by blind and low-vision people.",
  "contrast ratio":
    "How different two colours are in brightness, from 1:1 (identical) to 21:1 (black on white). Normal text needs at least 4.5:1 at level AA.",
  "accessible name":
    "The name assistive technology announces for a control, such as “Search, button”. Usually comes from visible text, a label or alt text.",
  "alt text":
    "A short text alternative for an image, written in the alt attribute, so people who can’t see it still get its meaning.",
  "focus indicator": "The visible outline that shows which element the keyboard is on.",
  "spaced repetition":
    "A study method: things you know are reviewed less often, things you miss are reviewed sooner. It helps memories last.",
};

/** The beginner path on Start here. `done` is worked out in the page from the learning state. */
export const START_STEPS = [
  {
    id: "what",
    title: "Understand what accessibility and WCAG are",
    to: "start",
    meta: "Read on this page · 3 min",
  },
  {
    id: "learn",
    title: "See the four principles and how WCAG is organised",
    to: "learn",
    meta: "Learn · 4 min",
  },
  {
    id: "practise",
    title: "Feel a barrier, then fix it",
    to: "practise",
    meta: "Practise · 3 min",
  },
  {
    id: "cards",
    title: "Your first 12 flashcards: the essentials",
    to: "flashcards",
    meta: "Play · 5 min",
  },
];

/** Play page cards: [page, title, description, "helps you remember"]. No page = locked. */
export const GAMES = {
  memory: [
    [
      "flashcards",
      "Flashcards",
      "Number ↔ name, with spaced repetition.",
      "Which criterion is 2.4.7?",
    ],
    [
      "name-it",
      "Name that criterion",
      "Fast multiple-choice recall, both directions.",
      "Numbers and names",
    ],
    ["sort", "Sort by level", "A, AA or AAA — know what’s in the AA target.", "Levels"],
    ["map", "Build the WCAG map", "Place 13 guidelines under 4 principles.", "The structure"],
  ],
  apply: [
    [
      "detective",
      "Accessibility Detective",
      "Find six barriers on a fictional travel site.",
      "Spotting criteria in real UI",
    ],
    [
      "match-up",
      "WCAG Match-Up",
      "Match real problems to criterion and principle.",
      "Problem → criterion",
    ],
    ["", "Fix the Interface", "Repair a broken interface.", ""],
    ["", "Keyboard Only", "Book a trip without a mouse.", ""],
  ],
};

/** Practise page experiments: [title, criteria, built in the app?]. */
export const EXPERIMENTS = [
  ["Colour contrast", "1.4.3 · 1.4.11", true],
  ["Keyboard & focus", "2.1.1 · 2.1.2 · 2.4.7", false],
  ["Accessible names", "4.1.2 · 2.5.3", false],
  ["Text resize & reflow", "1.4.4 · 1.4.10", false],
  ["Target size", "2.5.8", false],
  ["Motion", "2.2.2 · 2.3.3", false],
  ["Forms", "3.3.1 · 3.3.2 · 3.3.3", false],
  ["Image alternatives", "1.1.1", false],
];

/** "Break this card": the barriers you can switch on. */
export const BARRIERS = [
  {
    k: "contrast",
    t: "Low contrast",
    sc: "1.4.3 · 1.4.11",
    d: "Text drops below 2:1 and borders nearly vanish.",
  },
  {
    k: "focus",
    t: "No focus indicator",
    sc: "2.4.7",
    d: "Tab through the card — you lose your place.",
  },
  {
    k: "labels",
    t: "Remove visible labels",
    sc: "3.3.2",
    d: "Only a placeholder remains, and it vanishes as you type.",
  },
  {
    k: "targets",
    t: "Shrink touch targets",
    sc: "2.5.8",
    d: "Icon buttons drop to 18px and crowd together.",
  },
];

/** "How this site is designed": [table heading, [principle, how it’s applied]]. */
export const DESIGN_RATIONALE = [
  [
    "UX laws",
    [
      [
        "Hick’s law",
        "Five menu items and one main action per page. The home page offers one clear start: “Start here”.",
      ],
      [
        "Chunking (Miller)",
        "86 criteria are grouped into 4 principles and 13 guidelines. Beginners start with 12 essentials, and games use rounds of 8–12.",
      ],
      [
        "Jakob’s law",
        "Familiar website patterns: top navigation, breadcrumbs, a footer, search and filters in the reference.",
      ],
      [
        "Fitts’s law",
        "Buttons and answer choices are at least 44 px tall, with space between them, and sit right under the question.",
      ],
      [
        "Doherty threshold",
        "Feedback appears instantly after every answer — no loading or waiting.",
      ],
      [
        "Goal-gradient effect",
        "Progress markers in every game and a four-step beginner path show how close you are to finishing.",
      ],
      [
        "Peak–end rule",
        "Every game ends with an encouraging summary and a clear next step, whatever your score.",
      ],
      [
        "Aesthetic–usability effect",
        "A calm, consistent visual style — but never at the cost of contrast or clarity.",
      ],
      ["Zeigarnik effect", "“Your next step” reminds you where you left off."],
    ],
  ],
  [
    "Usability heuristics (Nielsen)",
    [
      [
        "Visibility of system status",
        "Round trackers, “Card 3 of 12”, mastery tags (New, Learning, Remembered) and instant feedback.",
      ],
      [
        "Match with the real world",
        "Plain language, real interface examples, and dotted-underline terms that explain jargon in place.",
      ],
      [
        "User control and freedom",
        "Leave any game at any time. Start over, reveal answers, switch decks. Nothing is timed.",
      ],
      [
        "Consistency and standards",
        "The same layout for every game: breadcrumb, title, how to play, question, feedback, next.",
      ],
      ["Error prevention", "Clearing your data asks for confirmation first."],
      [
        "Recognition rather than recall",
        "Instructions stay visible on every game page; answer options are shown, not typed.",
      ],
      [
        "Flexibility and efficiency",
        "Beginners follow the guided path; experienced learners jump straight to Play or the full 86-card deck.",
      ],
      [
        "Aesthetic and minimalist design",
        "One idea per section, no decorative clutter behind text.",
      ],
      [
        "Help users recover from errors",
        "Wrong answers show the right one with a short explanation — mistakes become learning.",
      ],
      [
        "Help and documentation",
        "Start here, a glossary, and links to the official W3C explanations.",
      ],
    ],
  ],
  [
    "WCAG in practice",
    [
      ["Contrast (1.4.3, 1.4.11)", "Text and controls meet AA contrast."],
      [
        "Use of colour (1.4.1)",
        "Right/wrong is shown with words, icons and border styles, not colour alone.",
      ],
      [
        "Resize and spacing (1.4.4, 1.4.12)",
        "Display settings for text size and spacing. Layouts adapt without losing content.",
      ],
      ["Reflow (1.4.10)", "Every page works at 320 px wide without sideways scrolling."],
      [
        "Keyboard (2.1.1, 2.4.7)",
        "Everything works with a keyboard, with a strong visible focus ring.",
      ],
      ["Bypass blocks (2.4.1)", "A skip link and landmarks on every page."],
      ["Target size (2.5.8)", "Controls are 44 px or larger."],
      [
        "Labels and instructions (3.3.2)",
        "Every control is labelled; every game explains how to play.",
      ],
      [
        "Status messages (4.1.3)",
        "Answers and changes are announced to screen readers without moving focus unexpectedly.",
      ],
      [
        "Animation (2.3.3)",
        "Card flips and highlights switch off when your device asks for reduced motion.",
      ],
    ],
  ],
];
