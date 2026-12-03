export const AUDIT_QUESTIONS = [
  [
    "Does every action get visible feedback within about a second?",
    "Can people always tell where they are and what is selected?",
  ],
  [
    "Are labels written in the words your users use?",
    "Do dates, money and units follow the user’s locale?",
  ],
  [
    "Can every dialog be closed or cancelled (including with Escape)?",
    "Can destructive actions be undone?",
  ],
  [
    "Does each action have one name and one style everywhere?",
    "Do standard controls behave like the platform’s?",
  ],
  [
    "Are invalid choices constrained or disabled before they’re made?",
    "Are rare, costly actions confirmed — and only those?",
  ],
  [
    "Is needed information visible instead of remembered from elsewhere?",
    "Do fields keep visible labels while typing?",
  ],
  [
    "Are there shortcuts or defaults for frequent tasks?",
    "Is the standard path still clear for first-time users?",
  ],
  [
    "Does each screen have one obvious purpose?",
    "Is rarely needed content tucked away rather than shown everywhere?",
  ],
  [
    "Do error messages say what happened and how to fix it, in plain language?",
    "Is entered data kept after an error?",
  ],
  ["Is help available where questions arise?", "Is help written as short task steps?"],
];

export const SAMPLE_AUDIT = {
  product: "Lumen Rail checkout (sample)",
  rows: [
    {
      status: "issue",
      sev: 3,
      note: "Seat map gives no indication of the selected seat.",
    },
    {
      status: "issue",
      sev: 2,
      note: "“PAX (ADT/CHD)” label is industry jargon.",
    },
    {
      status: "issue",
      sev: 4,
      note: "Insurance pop-up has no decline or close.",
    },
    {
      status: "issue",
      sev: 2,
      note: "“Continue” and “NEXT ›” styled and worded differently.",
    },
    {
      status: "issue",
      sev: 3,
      note: "Free-text return date accepts past and ambiguous dates.",
    },
    {
      status: "issue",
      sev: 3,
      note: "Promo code must be remembered from the previous screen.",
    },
    {
      status: "issue",
      sev: 1,
      note: "No “same as passenger 1” for repeat details.",
    },
    {
      status: "issue",
      sev: 2,
      note: "Three promotional banners above the task.",
    },
    {
      status: "issue",
      sev: 3,
      note: "Error shows a code, not the problem or fix.",
    },
    {
      status: "issue",
      sev: 2,
      note: "Help is a 40-page PDF.",
    },
  ],
};
