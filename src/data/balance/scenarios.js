// Earth Balance Challenge: each problem has one option per element; `answer` is the element
// whose lens reaches the root cause. Two problems belong to each element.
const lens = (air, water, fire, life) => [
  { id: "air", tag: "Air", label: air },
  { id: "water", tag: "Water", label: water },
  { id: "fire", tag: "Fire", label: fire },
  { id: "life", tag: "Life", label: life },
];

export const BALANCE_SCENARIOS = [
  {
    scene:
      "A banking app’s transfer screen shows balance charts, offers and tips. People take three times longer than expected, and some send money to the wrong person.",
    options: lens(
      "Extraneous cognitive load is crowding out the task",
      "Hick’s Law: there are too many buttons",
      "Visibility of system status is missing",
      "The charts have no alt text",
    ),
    answer: "air",
    why: "Everything competing for attention leaves less for checking the recipient. Strip the screen back to the task — the other fixes don’t touch the cause.",
  },
  {
    scene:
      "A travel site’s mobile users keep tapping “Remove” when they mean “Edit” on their booking. Both are small text links side by side.",
    options: lens(
      "Users have the wrong mental model of bookings",
      "Fitts’s Law: small, adjacent targets cause mis-taps",
      "Consistency and standards are broken",
      "Link text isn’t descriptive",
    ),
    answer: "water",
    why: "Small targets placed together are easy to miss. Make them bigger, separate them, and make the destructive one look different.",
  },
  {
    scene:
      "A form for booking a GP appointment loses everything if you press Back to check a date. Patients start again — or give up.",
    options: lens(
      "Working memory limits",
      "Doherty Threshold: it responds too slowly",
      "User control and freedom: no safe way back",
      "No keyboard trap",
    ),
    answer: "fire",
    why: "People need to move back and forth without penalty. Keep their entries, or show the date on the same step — a classic heuristic fix.",
  },
  {
    scene:
      "A recruitment site’s application form works well in testing, but people using screen readers can’t tell which fields have errors after submitting.",
    options: lens(
      "Attention: errors are outside the visual focus",
      "Jakob’s Law: errors aren’t where people expect",
      "Help users recognise and recover from errors",
      "Errors aren’t identified in text or linked to fields (WCAG 3.3.1)",
    ),
    answer: "life",
    why: "Red borders say nothing to a screen reader. Describe each error in text, link it to its field and move focus to a summary — and test with assistive technology.",
  },
  {
    scene:
      "A subscription service makes the “Monthly” plan the default. Most people keep it, even though “Annual” would save them money and suits their usage.",
    options: lens(
      "The default effect: most people keep what’s pre-selected",
      "Serial position: monthly is shown first",
      "Match between system and the real world",
      "The plan cards don’t meet contrast",
    ),
    answer: "air",
    why: "Defaults are decisions made for people. Choose the one that serves most users — and make the difference easy to compare.",
  },
  {
    scene:
      "A shop redesigns its navigation, moving the basket to a menu labelled “Your things”. Sales from returning customers drop.",
    options: lens(
      "Emotional design: the new label feels cold",
      "Jakob’s Law: people expect the basket where every shop puts it",
      "Aesthetic and minimalist design",
      "Navigation isn’t consistent",
    ),
    answer: "water",
    why: "Returning customers rely on habits learned everywhere else. Restore the familiar pattern — novelty here costs every visitor, every time.",
  },
  {
    scene:
      "An internal tool uses different words for the same thing — “client”, “customer” and “account” — on different screens. New staff make mistakes.",
    options: lens(
      "Mental models are being confused",
      "Miller’s Law: too many terms to remember",
      "Consistency and standards",
      "Cognitive accessibility",
    ),
    answer: "fire",
    why: "One concept, one name, everywhere. The other lenses describe effects of the inconsistency; the heuristic names the cause and the fix.",
  },
  {
    scene:
      "A news site’s auto-playing video carousel can’t be paused. Some readers report feeling dizzy; others can’t finish reading the captions.",
    options: lens(
      "Attention is captured by motion",
      "Doherty Threshold",
      "User control and freedom",
      "Pause, Stop, Hide (WCAG 2.2.2) and motion sensitivity",
    ),
    answer: "life",
    why: "Motion people can’t stop is a barrier — for vestibular disorders, slow readers and attention-related disabilities. Add a pause, don’t auto-play, and honour reduced-motion settings.",
  },
];
