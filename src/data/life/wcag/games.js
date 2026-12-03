// WCAG Playground: the Accessibility Detective case and the Match-Up problems, from the
// owner's artifact. The fictional "Brightside" travel page itself is drawn in Detective.jsx.

/**
 * Detective: every part of the fictional page. `sr` is what a screen reader announces.
 * Parts with `issue` are barriers: the criterion failed, why, the fix and a hint.
 */
export const DETECTIVE_SPOTS = [
  { id: "logo", name: "Logo", sr: "“Brightside, link”" },
  {
    id: "menu",
    name: "Menu icon button",
    sr: "“button” — nothing else",
    issue: {
      sc: "4.1.2",
      why: "The icon-only button has no accessible name, so screen-reader and voice users can’t tell what it does.",
      fix: 'Give it a name: visible text, or aria-label="Menu".',
      hint: "Something in the header says very little to a screen reader.",
    },
  },
  {
    id: "img",
    name: "Hero photo",
    sr: "“IMG_4821.jpg, image”",
    issue: {
      sc: "1.1.1",
      why: "The photo has no alt text, so the file name is read out instead.",
      fix: 'Add alt that describes its purpose — or alt="" if it’s decorative.',
      hint: "Listen to how the big picture is announced.",
    },
  },
  { id: "head", name: "Headline", sr: "“Heading level 1, Find your next escape”" },
  {
    id: "promo",
    name: "Promo line",
    sr: "“Members save 15% on stays over 3 nights”",
    issue: {
      sc: "1.4.3",
      why: "Pale grey on white measures about 1.7:1 — far below 4.5:1.",
      fix: "Darken the text to at least 4.5:1, e.g. #595959 on white.",
      hint: "Squint at the small text in the hero.",
    },
  },
  { id: "dest", name: "Destination field", sr: "“Destination, edit text”" },
  {
    id: "date",
    name: "Dates field",
    sr: "“edit text” — no label, no required state",
    issue: {
      sc: "3.3.2",
      why: "No label, and ‘required’ is shown only by a red border — so its purpose isn’t conveyed (colour alone also fails 1.4.1).",
      fix: "Add a visible label with “(required)” and the required attribute.",
      hint: "One form field is missing something its neighbour has.",
    },
  },
  { id: "search", name: "Search button", sr: "“Search, button”" },
  {
    id: "links",
    name: "Deal links",
    sr: "“click here, link” ×3",
    issue: {
      sc: "2.4.4",
      why: "Three links all say “click here”. In a list of links they are indistinguishable.",
      fix: "Use descriptive link text such as “Lisbon weekend deals”.",
      hint: "Imagine hearing only the list of links.",
    },
  },
  {
    id: "cookie",
    name: "Cookie banner close",
    sr: "“Close cookie banner, button”",
    issue: {
      sc: "2.5.8",
      why: "The × is about 12×12 CSS px with no spacing — below the 24×24 minimum.",
      fix: "Make it at least 24×24 px (44×44 is better), or add spacing.",
      hint: "Try tapping the smallest control on the page.",
    },
  },
  { id: "foot", name: "Footer", sr: "“© Brightside Travel. Privacy, link. Accessibility, link.”" },
];

/** Match-Up: a problem, the criterion it fails, four options and the explanation. */
export const MATCH_UP = [
  {
    problem: "A magnifying-glass search button is announced only as “button”.",
    answer: "4.1.2",
    options: ["4.1.2", "1.4.3", "2.4.7", "3.3.2"],
    why: "Icon-only controls must expose a name. An aria-label or visible text fixes it.",
  },
  {
    problem: "The CSS includes *:focus { outline: none } and nothing replaces it.",
    answer: "2.4.7",
    options: ["2.4.7", "2.1.1", "1.4.11", "2.4.3"],
    why: "Keyboard users need to see where focus is. Removing the outline without a replacement fails 2.4.7.",
  },
  {
    problem: "A newsletter modal lets you Tab in, but Tab and Escape never let you leave.",
    answer: "2.1.2",
    options: ["2.4.3", "2.1.2", "3.2.1", "2.2.1"],
    why: "If focus can move into a component, it must be able to move out.",
  },
  {
    problem: "A line chart’s three series differ only by colour, with no labels or patterns.",
    answer: "1.4.1",
    options: ["1.4.3", "1.1.1", "1.4.1", "1.3.3"],
    why: "Colour can’t be the only way to tell data apart. Add direct labels, markers or line styles.",
  },
  {
    problem: "Log-in requires a picture puzzle, and pasting into the password field is blocked.",
    answer: "3.3.8",
    options: ["3.3.8", "3.3.1", "2.2.1", "1.3.5"],
    why: "New in 2.2: don’t require a cognitive function test to log in without an alternative. Allow paste and password managers.",
  },
  {
    problem: "At 200% browser zoom, card text is clipped and the ‘Buy’ button disappears.",
    answer: "1.4.4",
    options: ["1.4.10", "1.4.4", "1.4.12", "1.4.8"],
    why: "Text must resize to 200% without losing content or function.",
  },
  {
    problem: "Edit and delete icons are 16×16 px and touch each other in every table row.",
    answer: "2.5.8",
    options: ["2.5.5", "2.5.8", "2.5.1", "2.5.2"],
    why: "New in 2.2 (AA): targets at least 24×24 CSS px, or enough spacing around smaller ones.",
  },
  {
    problem: "A hero carousel auto-advances every 3 seconds with no pause control.",
    answer: "2.2.2",
    options: ["2.3.1", "2.2.1", "2.2.2", "2.3.3"],
    why: "Moving content that starts automatically and lasts over 5 seconds needs a pause, stop or hide control.",
  },
];
