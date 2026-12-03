export const FIX_DECISIONS = [
  {
    id: "labels",
    title: "Field labels",
    issue:
      "Fields are labelled only by placeholder text, which vanishes as soon as you start typing.",
    opts: [
      {
        id: "ph",
        label: "Keep placeholder text only",
        grade: "poor",
        note: "Once typing starts, people must remember what the field was for (heuristic 6). Placeholders also often fail contrast, and are not a reliable accessible name.",
      },
      {
        id: "icon",
        label: "Replace text with an icon inside each field",
        grade: "poor",
        note: "Icons are ambiguous without words — is a lock “password” or “secure”? It swaps one recall problem for another.",
      },
      {
        id: "label",
        label: "Visible label above every field",
        grade: "best",
        note: "Always visible, unambiguous, and programmatically tied to the input (WCAG 3.3.2 Labels or Instructions; 1.3.1 Info and Relationships).",
      },
    ],
  },
  {
    id: "rules",
    title: "Password rules",
    issue: "The password requirements are only revealed after a failed attempt.",
    opts: [
      {
        id: "after",
        label: "Show rules after a failed submit",
        grade: "poor",
        note: "Lets the error happen first. Error prevention (heuristic 5) says reveal the constraint before people hit it.",
      },
      {
        id: "tip",
        label: "Put rules in a tooltip on an info icon",
        grade: "partial",
        note: "Better than nothing, but hidden help is easy to miss, and hover-only tooltips exclude touch and keyboard users.",
      },
      {
        id: "live",
        label: "List rules up front and tick them off as you type",
        grade: "best",
        note: "Prevents the error (5) and shows status as people go (1). Ticks should use text or icons as well as colour.",
      },
    ],
  },
  {
    id: "errors",
    title: "Error messages",
    issue: "When something is wrong, a banner at the top says “Form invalid.”",
    opts: [
      {
        id: "banner",
        label: "“Form invalid” banner at the top",
        grade: "poor",
        note: "It says that something is wrong, but not what, where or how to fix it (heuristic 9).",
      },
      {
        id: "red",
        label: "Turn the problem field’s border red",
        grade: "partial",
        note: "Shows where, not what. And colour alone fails people with colour-vision deficiencies (WCAG 1.4.1 Use of Color).",
      },
      {
        id: "inline",
        label: "Specific message beside the field, in plain language",
        grade: "best",
        note: "Says what happened and how to fix it, right where the person is looking (heuristic 9; WCAG 3.3.1 Error Identification, 3.3.3 Error Suggestion).",
      },
    ],
  },
  {
    id: "actions",
    title: "Form actions",
    issue:
      "“Reset” and “Create account” sit side by side in identical styles. Reset clears everything.",
    opts: [
      {
        id: "same",
        label: "Keep both, same style",
        grade: "poor",
        note: "One slip wipes the whole form with no way back (heuristics 3 and 5).",
      },
      {
        id: "confirm",
        label: "Keep Reset, but ask “Are you sure?”",
        grade: "partial",
        note: "Prevents some accidents, but adds friction and people learn to click through confirmations.",
      },
      {
        id: "single",
        label: "One clear primary action; remove Reset",
        grade: "best",
        note: "Almost nobody needs to clear a sign-up form. Removing the dangerous control removes the error entirely.",
      },
    ],
  },
];
