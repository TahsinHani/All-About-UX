// UX Psychology Playground: page text that isn't per-concept, from the owner's artifact.

/** Home page feature tiles: [route page, label, title, text]. */
export const HOME_TILES = [
  [
    "hick",
    "Lab 4 · Decision-making",
    "Two buttons or eight?",
    "Race the clock and watch Hick's Law appear in your own times.",
  ],
  [
    "cb",
    "Lab 2 · Perception",
    "What keeps changing?",
    "A dashboard flickers between two versions. Spot the difference.",
  ],
  ["mind-reader", "Game", "Mind Reader", "Predict what most people notice, remember or choose."],
];

/** Change-blindness rounds: which element changes, and how it is described. */
export const CB_ROUNDS = [
  { id: "rev", what: "the Revenue arrow (up ↔ down)" },
  { id: "n3", what: "the third menu item (there ↔ gone)" },
  { id: "exp", what: "the Export button (CSV ↔ PDF)" },
];

/** "What the research found" for each playable experiment: [text, evidence label]. */
export const RESEARCH = {
  hick: [
    "In simple lab tasks with equally likely options, choice time rose with uncertainty: roughly the same step each time the options doubled (Hick, 1952; Hyman, 1953).",
    "Robust · in its domain",
  ],
  cb: [
    "With brief blanks between two versions of a scene, observers often needed many alternations to identify even large changes; a verbal hint made it much faster (Rensink, O'Regan & Clark, 1997).",
    "Robust",
  ],
  vonr: [
    "An item that differs from its neighbours tends to be remembered better: von Restorff's isolation effect (1933).",
    "Robust",
  ],
  anch: [
    "People shown a high or a low starting number gave estimates pulled toward it, even when the number was obviously arbitrary (Tversky & Kahneman, 1974). It shows up between groups, so one person's answer cannot show it.",
    "Robust",
  ],
  chunk: [
    "Grouping items into familiar units lets people hold more in mind; how well it works depends on what they already know (Miller, 1956; Chase & Simon, 1973).",
    "Robust",
  ],
};

/** Ethics: the five-step spectrum, from understanding to deception. */
export const ETHICS_STEPS = [
  ["Understanding", "Knowing people miss changes after a reload."],
  ["Supporting needs", "Highlighting the updated total."],
  ["Ethical persuasion", "Openly recommending the plan that fits."],
  ["Manipulation", "Pre-ticking an add-on most people don't want."],
  ["Deception", "Slipping a price change in during a reload."],
];

export const NUDGE_TEST = [
  "Is it transparent? Would it still work if the user saw how it works?",
  "Is it reversible? Can they undo it as easily as they did it?",
  "Does it serve the user's own stated goal?",
];

/** Dark patterns: [name, what it exploits, fair alternative, concept]. */
export const DARK_PATTERNS = [
  [
    "Deceptive defaults",
    "Exploits the default effect.",
    "Leave optional extras unticked.",
    "default",
  ],
  [
    "Artificial urgency",
    "Exploits loss aversion with fake timers.",
    "Show real deadlines only.",
    "loss",
  ],
  [
    "Confirmshaming",
    'Exploits framing ("No, I like paying more").',
    'Use a neutral "No thanks".',
    "framing",
  ],
  [
    "Manipulative scarcity",
    "Exploits social proof with invented counts.",
    "Show real stock, or nothing.",
    "social",
  ],
  [
    "Unnecessary friction",
    "Makes leaving harder than joining.",
    "Same number of steps both ways.",
    "cl",
  ],
  [
    "Exploitative engagement loops",
    "Leans on variable reward.",
    "Clear end points, digests, user-set limits.",
    "varrew",
  ],
];
