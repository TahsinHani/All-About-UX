// Scenarios for Water's Design Decision Simulator: which law should inform each call?
const LAW_OPTIONS = {
  fitts: { id: "fitts", label: "Fitts’s Law" },
  hick: { id: "hick", label: "Hick’s Law" },
  jakob: { id: "jakob", label: "Jakob’s Law" },
  doherty: { id: "doherty", label: "Doherty Threshold" },
  tesler: { id: "tesler", label: "Tesler’s Law" },
  proximity: { id: "proximity", label: "Law of Proximity" },
  serial: { id: "serial", label: "Serial Position Effect" },
  peak: { id: "peak", label: "Peak–End Rule" },
  restorff: { id: "restorff", label: "Von Restorff Effect" },
  miller: { id: "miller", label: "Miller’s Law" },
};
const pick = (...ids) => ids.map((id) => LAW_OPTIONS[id]);

export const DESIGN_DECISIONS = [
  {
    scene:
      "On mobile, the “Add to basket” button is a small text link at the far top of the screen.",
    options: pick("fitts", "hick", "serial", "tesler"),
    answer: "fitts",
    why: "A small, distant target is slow to reach and easy to miss. Make it large and place it within easy thumb reach.",
  },
  {
    scene: "A new user’s first screen asks them to choose from 24 subscription plans.",
    options: pick("miller", "hick", "jakob", "restorff"),
    answer: "hick",
    why: "Every extra option adds decision time. Offer two or three, recommend one, and let people explore more if they want.",
    note: "Miller is a tempting answer, but the plans are visible — nobody has to memorise them.",
  },
  {
    scene:
      "The team wants to move the shopping cart from the top-right to a floating button bottom-left “to stand out”.",
    options: pick("jakob", "restorff", "fitts", "peak"),
    answer: "jakob",
    why: "People look for the cart where every other shop puts it. A distinctive position costs time for everyone, every visit.",
  },
  {
    scene: "Saving a document shows a spinner for two seconds before anything happens.",
    options: pick("doherty", "tesler", "fitts", "hick"),
    answer: "doherty",
    why: "Response under about 400 ms keeps people in flow. Confirm the save at once and finish the work in the background.",
  },
  {
    scene:
      "A shipping form asks for street, town, county and postcode separately — most users only know their postcode and house number.",
    options: pick("tesler", "miller", "proximity", "jakob"),
    answer: "tesler",
    why: "The complexity of an address doesn’t go away; the question is who carries it. A postcode lookup moves it into the system.",
  },
  {
    scene:
      "Customers rate the whole support experience poorly, though most steps went well. The last step was a 10-minute hold.",
    options: pick("peak", "serial", "doherty", "hick"),
    answer: "peak",
    why: "The worst moment and the ending dominate memory. Fix the hold — or replace it with a call-back — before polishing anything else.",
  },
  {
    scene:
      "A pricing table should guide most people to the plan that suits them, without hiding the others.",
    options: pick("restorff", "jakob", "fitts", "tesler"),
    answer: "restorff",
    why: "Make one plan visibly different (a label, a border, a raised card). Only one — and only one that genuinely fits most people.",
  },
];
