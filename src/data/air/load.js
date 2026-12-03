// Parts of the cluttered "send money" screen in the Cognitive Load Challenge.
// essential: true — the task needs it (intrinsic). false — it only adds extraneous load.
// cost: how much the part adds to the load meter while it is on screen.
export const LOAD_PARTS = [
  {
    id: "promo",
    label: "Promotional carousel",
    essential: false,
    cost: 16,
    why: "Moving promotions compete for attention with the task. Nobody sending money needs a credit-card offer right now.",
  },
  {
    id: "recipient",
    label: "Recipient",
    essential: true,
    cost: 4,
    why: "Who the money goes to is the heart of the task. Removing it forces people to remember it — that adds load.",
  },
  {
    id: "tips",
    label: "“Did you know?” tips",
    essential: false,
    cost: 10,
    why: "Generic tips are reading that doesn’t help with this step. Put help next to the field it explains, when it’s needed.",
  },
  {
    id: "amount",
    label: "Amount",
    essential: true,
    cost: 4,
    why: "The amount is the task. It has to stay.",
  },
  {
    id: "fx",
    label: "Fee and arrival time",
    essential: true,
    cost: 6,
    why: "What it costs and when it arrives are part of the decision. Hiding them looks simpler but makes people guess.",
  },
  {
    id: "chat",
    label: "Chat bubble with notification",
    essential: false,
    cost: 12,
    why: "A red badge demands attention it hasn’t earned. Keep support reachable, but quiet, until someone needs it.",
  },
  {
    id: "stats",
    label: "Spending analytics chart",
    essential: false,
    cost: 14,
    why: "Interesting elsewhere, irrelevant here. Every extra chart is something the eye must process and dismiss.",
  },
  {
    id: "send",
    label: "Send button",
    essential: true,
    cost: 3,
    why: "Without it the task can’t be finished.",
  },
  {
    id: "upsell",
    label: "Pre-ticked “Add transfer insurance”",
    essential: false,
    cost: 12,
    why: "An extra decision — pre-ticked, which is a deceptive pattern. Remove it, or offer it unticked and clearly explained.",
  },
  {
    id: "ticker",
    label: "Live exchange-rate ticker",
    essential: false,
    cost: 11,
    why: "Constant motion pulls the eye away. The rate that matters is the one applied to this transfer, shown with the fee.",
  },
];

// The meter's scale: everything on screen is 100%.
export const LOAD_MAX = LOAD_PARTS.reduce((sum, part) => sum + part.cost, 0);
