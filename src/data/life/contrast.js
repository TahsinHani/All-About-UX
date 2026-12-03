// Failing colour pairs for the Contrast Lab. `adjust` is the colour the visitor changes.
// `target` is the AA ratio this use needs: 4.5 for normal text, 3 for large text and UI parts.
export const CONTRAST_CASES = [
  {
    id: "placeholder",
    name: "Placeholder text",
    use: "Normal text",
    fg: "#a9a9a9",
    bg: "#ffffff",
    adjust: "fg",
    target: 4.5,
    tip: "Placeholders are text too. If people need to read it, it needs 4.5:1 — and it should never replace a label.",
  },
  {
    id: "button",
    name: "Button label",
    use: "Normal text",
    fg: "#ffffff",
    bg: "#f2a31b",
    adjust: "bg",
    target: 4.5,
    tip: "White on bright yellow or orange almost always fails. Darken the button, or switch to dark text.",
  },
  {
    id: "success",
    name: "Success message",
    use: "Normal text",
    fg: "#5cb85c",
    bg: "#ffffff",
    adjust: "fg",
    target: 4.5,
    tip: "Mid greens and reds rarely reach 4.5:1 on white. Darker shades keep the meaning and pass.",
  },
  {
    id: "border",
    name: "Input border",
    use: "User-interface component",
    fg: "#d4d4d4",
    bg: "#ffffff",
    adjust: "fg",
    target: 3,
    tip: "People need to see where a field is. Borders that identify a control need 3:1 against the background (1.4.11).",
  },
];

// The levels shown as pass/fail chips.
export const CONTRAST_LEVELS = [
  { id: "aa", label: "AA normal text", min: 4.5 },
  { id: "aa-large", label: "AA large text", min: 3 },
  { id: "aaa", label: "AAA normal text", min: 7 },
  { id: "aaa-large", label: "AAA large text", min: 4.5 },
  { id: "ui", label: "UI parts and graphics", min: 3 },
];
