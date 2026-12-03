export const SEVERITY_PROBLEMS = [
  {
    id: "pay",
    problem:
      "On mobile, the “Pay” button is hidden behind the on-screen keyboard after entering the card number. There is no visible way to dismiss the keyboard.",
    freq: "Every mobile purchase",
    impact: "Many people cannot complete payment",
    persist: "Happens every time",
    range: [4, 4],
    why: "High on all three factors and it blocks the core task — a catastrophe that must be fixed before release.",
  },
  {
    id: "jargon",
    problem: "The account settings page calls notifications “Push subscriptions”.",
    freq: "Occasional visits to settings",
    impact: "Brief confusion; most people work it out",
    persist: "Learned after one encounter",
    range: [1, 2],
    why: "Low frequency, low impact, and it stops being a problem once understood. Worth fixing, but not urgently.",
  },
  {
    id: "undo",
    problem:
      "Deleting a project is immediate and permanent. The delete icon sits next to the “duplicate” icon.",
    freq: "Rare action",
    impact: "Severe — work is lost forever",
    persist: "Risk remains for every user, every time",
    range: [3, 4],
    why: "Infrequent, but the impact is catastrophic and irreversible. Rarity alone does not make a problem minor.",
  },
  {
    id: "align",
    problem: "Icons in the footer are 2 pixels out of alignment with the text beside them.",
    freq: "Visible on every page",
    impact: "None on task completion",
    persist: "Constant, but harmless",
    range: [0, 1],
    why: "Seen often but has no effect on whether people succeed. Cosmetic at most — some evaluators would not call it a usability problem at all.",
  },
  {
    id: "search",
    problem: "Search returns no results for common misspellings and offers no suggestions.",
    freq: "A meaningful share of searches",
    impact: "People assume the product isn’t stocked and leave",
    persist: "Repeats until they change spelling",
    range: [2, 3],
    why: "Frequent enough to matter and the impact is lost tasks, though some people retry. Most evaluators land on major; reasonable people may say minor.",
  },
];
