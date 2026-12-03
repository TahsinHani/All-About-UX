// Experiments for Air's Perception Experiment. Each pairs a small picture with a question.
const DOT = "var(--accent)";
const DIM = "var(--parchment-mute)";

// Proximity: twelve identical dots in three clusters.
const proximity = (
  <svg viewBox="0 0 420 140">
    {[30, 165, 300].flatMap((x) =>
      [0, 1].flatMap((row) =>
        [0, 1].map((col) => (
          <circle
            key={`${x}-${row}-${col}`}
            cx={x + 30 + col * 30}
            cy={50 + row * 40}
            r="11"
            fill={DOT}
          />
        )),
      ),
    )}
  </svg>
);

// Similarity: an evenly spaced grid whose columns alternate in colour.
const similarity = (
  <svg viewBox="0 0 420 200">
    {[0, 1, 2, 3, 4, 5].flatMap((col) =>
      [0, 1, 2, 3].map((row) => (
        <circle
          key={`${col}-${row}`}
          cx={60 + col * 60}
          cy={40 + row * 40}
          r="12"
          fill={col % 2 ? DIM : DOT}
        />
      )),
    )}
  </svg>
);

// Contrast: a row of quiet options and one that differs.
const contrast = (
  <svg viewBox="0 0 420 220" fontFamily="system-ui, sans-serif" fontSize="15">
    {["Profile", "Notifications", "Privacy", "Delete account", "Language"].map((label, index) => {
      const loud = label === "Delete account";
      return (
        <g key={label} transform={`translate(70 ${14 + index * 40})`}>
          <rect width="280" height="32" rx="8" fill={loud ? "#b3261e" : "#2a3530"} />
          <text x="16" y="21" fill={loud ? "#fff" : "#b9b4a3"} fontWeight={loud ? 700 : 400}>
            {label}
          </text>
        </g>
      );
    })}
  </svg>
);

// Hierarchy: the same product card twice — flat, then with a clear hierarchy.
const hierarchy = (
  <svg viewBox="0 0 420 190" fontFamily="system-ui, sans-serif">
    <g transform="translate(14 14)">
      <rect width="186" height="162" rx="12" fill="#fbf8f4" />
      <text x="14" y="26" fontSize="13" fill="#333">
        A
      </text>
      {[
        "Trail Runner 2",
        "Lightweight shoe",
        "£84.00",
        "Free returns",
        "4.6 stars",
        "In stock",
      ].map((line, index) => (
        <text key={line} x="14" y={50 + index * 18} fontSize="13" fill="#555">
          {line}
        </text>
      ))}
    </g>
    <g transform="translate(220 14)">
      <rect width="186" height="162" rx="12" fill="#fbf8f4" />
      <text x="14" y="26" fontSize="13" fill="#333">
        B
      </text>
      <text x="14" y="54" fontSize="17" fontWeight="700" fill="#1f1a17">
        Trail Runner 2
      </text>
      <text x="14" y="72" fontSize="12" fill="#777">
        Lightweight shoe · 4.6 stars
      </text>
      <text x="14" y="110" fontSize="26" fontWeight="800" fill="#1f1a17">
        £84.00
      </text>
      <text x="14" y="140" fontSize="12" fill="#2a8c4a">
        In stock · Free returns
      </text>
    </g>
  </svg>
);

// Common region: a box around two items that are farther apart than their neighbours.
const region = (
  <svg viewBox="0 0 420 120">
    <rect x="128" y="24" width="164" height="72" rx="14" fill="none" stroke={DOT} strokeWidth="2" />
    {[40, 90, 160, 260, 330, 380].map((x) => (
      <circle key={x} cx={x} cy="60" r="13" fill={DOT} />
    ))}
  </svg>
);

export const PERCEPTION_EXPERIMENTS = [
  {
    scene: "How many groups do you see?",
    visual: proximity,
    visualLabel: "Twelve identical dots arranged in three tight clusters of four.",
    prompt: "Answer with your first impression.",
    options: [
      { id: "1", label: "One group of twelve" },
      { id: "3", label: "Three groups" },
      { id: "6", label: "Six pairs" },
      { id: "12", label: "Twelve separate dots" },
    ],
    answer: "3",
    why: "Proximity: things close together are seen as a group. Nothing but spacing tells you there are three groups — the dots are identical.",
    note: "In a form, the space between a label and its field does the same job. Put labels closer to their own field than to the one above.",
  },
  {
    scene: "Do you see rows or columns?",
    visual: similarity,
    visualLabel:
      "A grid of evenly spaced circles, six columns by four rows. Columns alternate between bright and dim colours.",
    prompt: "The spacing is exactly the same in both directions.",
    options: [
      { id: "rows", label: "Rows" },
      { id: "cols", label: "Columns" },
      { id: "neither", label: "Neither — just a grid" },
    ],
    answer: "cols",
    why: "Similarity: things that look alike are seen as related. With spacing equal, colour alone makes the columns.",
    note: "Make things that behave alike look alike — every link one colour, every primary button one style — and don’t style unrelated things the same way.",
  },
  {
    scene: "Which option did your eyes go to first?",
    visual: contrast,
    visualLabel:
      "Five settings options in a list: Profile, Notifications, Privacy, Delete account, Language. Delete account is bright red with bold white text; the others are dark grey.",
    options: [
      { id: "profile", label: "Profile, at the top" },
      { id: "delete", label: "Delete account" },
      { id: "language", label: "Language, at the bottom" },
    ],
    answer: "delete",
    why: "Contrast and difference (the isolation effect) win attention before reading starts. Here, that pulls attention to the one action most people should rarely take.",
    note: "Spend your strongest contrast on the most important action. A destructive option should be clearly marked, not the loudest thing on the screen.",
  },
  {
    scene: "In which card can you find the price faster?",
    visual: hierarchy,
    visualLabel:
      "Two product cards for the same shoe. Card A lists every detail in the same small grey text. Card B shows the name in bold, details small, and the price £84.00 very large.",
    options: [
      { id: "a", label: "Card A" },
      { id: "b", label: "Card B" },
      { id: "same", label: "No difference" },
    ],
    answer: "b",
    why: "Visual hierarchy: size, weight and colour tell the eye what matters most. In card A everything has equal weight, so you have to read line by line.",
    note: "Both cards hold exactly the same information. Hierarchy didn’t remove anything — it ordered it.",
  },
  {
    scene: "Which two circles belong together?",
    visual: region,
    visualLabel:
      "Six identical circles in a row. The third and fourth are farther apart from each other than from their neighbours, and enclosed by a rounded box.",
    options: [
      { id: "pairs", label: "The first two, and the last two" },
      { id: "box", label: "The two inside the box" },
      { id: "none", label: "None of them" },
    ],
    answer: "box",
    why: "Common region: a shared boundary groups things even when spacing says otherwise. It is one of the strongest grouping cues.",
    note: "That is why cards work: a container groups an image, title and price into one object without needing tight spacing.",
  },
];
