export const CONCEPTS = [
  {
    id: "P3",
    el: "air",
    name: "Gestalt",
    x: 135,
    y: 170,
    evidence: "Perception research (Gestalt psychology)",
    text: "How people group what they see: proximity, similarity, closure, continuity. Layout tells people what belongs together before they read a word.",
  },
  {
    id: "P1",
    el: "air",
    name: "Cognitive load",
    x: 325,
    y: 170,
    evidence: "Cognitive psychology research",
    text: "The mental effort a task demands. Some is intrinsic to the task; the rest is added by the design. Remove the added part and the experience feels smooth.",
  },
  {
    id: "P2",
    el: "air",
    name: "Working memory",
    x: 135,
    y: 232,
    evidence: "Established research (Baddeley & Hitch; Cowan)",
    text: "A small, short-lived store for what we are thinking about right now. It fills quickly and fades fast, so interfaces should not depend on it.",
  },
  {
    id: "P4",
    el: "air",
    name: "Mental models",
    x: 325,
    y: 232,
    evidence: "Established concept in cognitive science",
    text: "People’s beliefs about how a system works, mostly formed by other products. When the design matches the model, things feel obvious.",
  },
  {
    id: "L2",
    el: "water",
    name: "Miller’s law",
    x: 675,
    y: 170,
    evidence: "Research finding, often misapplied (Miller, 1956)",
    text: "Often quoted as “7 ± 2 items”. Later work (Cowan, 2001) puts working-memory capacity nearer 4 chunks. The useful lesson is to chunk content, not to cap menus at seven.",
  },
  {
    id: "L1",
    el: "water",
    name: "Hick’s law",
    x: 865,
    y: 170,
    evidence: "Empirical law (Hick–Hyman, 1952)",
    text: "Decision time grows with the number and complexity of choices. It describes choosing between known options, not searching unfamiliar ones.",
  },
  {
    id: "L3",
    el: "water",
    name: "Jakob’s law",
    x: 675,
    y: 232,
    evidence: "UX principle (Nielsen)",
    text: "People spend most of their time on other products, so they expect yours to work the same way. Conventions are borrowed knowledge.",
  },
  {
    id: "L4",
    el: "water",
    name: "Fitts’s law",
    x: 865,
    y: 232,
    evidence: "Empirical law (Fitts, 1954)",
    text: "The time to reach a target depends on its distance and size. Big, close targets are fast; small, far ones are slow and error-prone.",
  },
  {
    id: "H4",
    el: "fire",
    name: "Recognition",
    x: 135,
    y: 530,
    evidence: "Design heuristic 6 (Nielsen)",
    text: "Recognition rather than recall: make options and information visible instead of making people remember them.",
  },
  {
    id: "H2",
    el: "fire",
    name: "Error prevention",
    x: 325,
    y: 530,
    evidence: "Design heuristic 5 (Nielsen)",
    text: "Design the error out before writing the error message: constraints, good defaults, and confirmation only where it counts.",
  },
  {
    id: "H1",
    el: "fire",
    name: "System status",
    x: 135,
    y: 592,
    evidence: "Design heuristic 1 (Nielsen)",
    text: "Visibility of system status: keep people informed with timely, clear feedback about what is happening.",
  },
  {
    id: "H3",
    el: "fire",
    name: "Consistency",
    x: 325,
    y: 592,
    evidence: "Design heuristic 4 (Nielsen)",
    text: "Consistency and standards: the same words, patterns and actions mean the same thing everywhere, inside your product and across the platform.",
  },
  {
    id: "W3",
    el: "life",
    name: "Understandable",
    x: 675,
    y: 530,
    evidence: "WCAG 2.2 principle 3",
    text: "Content and operation people can understand: readable text, predictable behaviour, and help to avoid and correct mistakes.",
  },
  {
    id: "W2",
    el: "life",
    name: "Operable",
    x: 865,
    y: 530,
    evidence: "WCAG 2.2 principle 2",
    text: "Everything works by keyboard, with enough time, without motion that harms, and with targets people can actually hit.",
  },
  {
    id: "W1",
    el: "life",
    name: "Perceivable",
    x: 675,
    y: 592,
    evidence: "WCAG 2.2 principle 1",
    text: "Information can be perceived by everyone: text alternatives, sufficient contrast, and nothing conveyed by colour alone.",
  },
  {
    id: "W4",
    el: "life",
    name: "Robust",
    x: 865,
    y: 592,
    evidence: "WCAG 2.2 principle 4",
    text: "Works with assistive technologies and across browsers and devices, now and as they change, through correct roles, names and states.",
  },
];

export const CONNECTIONS = [
  {
    a: "P1",
    b: "L1",
    text: "More options raise cognitive load, so decisions slow down.",
  },
  {
    a: "P2",
    b: "L2",
    text: "Working memory caps what people can hold, which is why chunking helps.",
  },
  {
    a: "P4",
    b: "L3",
    text: "People arrive with mental models built on other products.",
  },
  {
    a: "P1",
    b: "H4",
    text: "Recognition over recall moves memory work from the person onto the interface.",
  },
  {
    a: "P2",
    b: "H4",
    text: "Limited working memory is the reason to show options rather than ask people to remember them.",
  },
  {
    a: "P4",
    b: "H3",
    text: "Meeting expectations is exactly what consistency and standards deliver.",
  },
  {
    a: "P3",
    b: "H3",
    text: "Proximity and similarity make consistent patterns visible at a glance.",
  },
  {
    a: "L3",
    b: "H3",
    text: "Jakob’s law is the reason external consistency — following conventions — matters.",
  },
  {
    a: "L4",
    b: "W2",
    text: "Target size and spacing help everyone, and most of all people with motor impairments (SC 2.5.8 Target Size, Minimum).",
  },
  {
    a: "L3",
    b: "W3",
    text: "Predictable behaviour is a core Understandable requirement (guideline 3.2 Predictable).",
  },
  {
    a: "L1",
    b: "W3",
    text: "Fewer, clearer choices support cognitive accessibility.",
  },
  {
    a: "H3",
    b: "W3",
    text: "Consistent navigation and identification are success criteria in their own right (SC 3.2.3, 3.2.4).",
  },
  {
    a: "H2",
    b: "W3",
    text: "Identify errors and suggest fixes (SC 3.3.1 Error Identification, 3.3.3 Error Suggestion).",
  },
  {
    a: "H4",
    b: "W3",
    text: "Sign-in shouldn’t be a memory test (SC 3.3.8 Accessible Authentication, Minimum).",
  },
  {
    a: "H1",
    b: "W4",
    text: "Status messages must reach assistive technology through proper roles (SC 4.1.3 Status Messages).",
  },
  {
    a: "H1",
    b: "W1",
    text: "Status can’t rely on colour alone (SC 1.4.1 Use of Color).",
  },
  {
    a: "P1",
    b: "W3",
    text: "W3C’s cognitive accessibility guidance builds directly on cognitive load research.",
  },
  {
    a: "P3",
    b: "W1",
    text: "Grouping and contrast only work if the information is perceivable (guidelines 1.3 Adaptable, 1.4 Distinguishable).",
  },
];

export const TENSIONS = [
  {
    id: "T1",
    a: "L1",
    b: "W2",
    title: "Fewer choices vs. reachable controls",
    summary:
      "A Hick’s-law “fewer options” layout can hide controls where keyboard and switch users can’t reach them — breaking Operable.",
    scenario:
      "To declutter an email list, the team moves Archive, Snooze and Delete into a swipe-to-reveal gesture on each row. What do you recommend?",
    options: [
      {
        label: "Ship the swipe gesture only — it’s the cleanest list",
        grade: "poor",
        why: "Clean, but the actions become unreachable by keyboard (SC 2.1.1 Keyboard) and need a path-based gesture with no single-pointer alternative (SC 2.5.1 Pointer Gestures). Hidden actions are also undiscoverable.",
      },
      {
        label: "Show all three buttons on every row",
        grade: "partial",
        why: "Fully operable, but you’re back to the visual noise and choice load Hick’s law warned about, repeated on every row.",
      },
      {
        label: "Keep the swipe as a shortcut, and add a visible “More actions” button on each row",
        grade: "best",
        why: "Progressive disclosure keeps the list calm, the menu is reachable by keyboard and single tap, and the swipe stays as an accelerator (heuristic 7, Flexibility and efficiency).",
      },
    ],
  },
  {
    id: "T2",
    a: "P3",
    b: "W1",
    title: "A cleaner look vs. contrast",
    summary: "A cleaner, less cluttered look often cuts contrast — and quietly breaks Perceivable.",
    scenario:
      "A brand refresh makes the sign-up form feel “airy”: light grey body text on white and very pale field borders. What do you recommend?",
    options: [
      {
        label: "Ship it — it tested well with stakeholders",
        grade: "poor",
        why: "Body text needs at least 4.5:1 contrast (SC 1.4.3), and the boundaries that identify form fields need 3:1 (SC 1.4.11 Non-text Contrast). Stakeholder approval isn’t user testing.",
      },
      {
        label: "Darken the text, keep the pale field borders",
        grade: "partial",
        why: "Text passes, but if the border is the only thing showing where a field is, it still needs 3:1 against the background.",
      },
      {
        label:
          "Create the airy feel with spacing and grouping, and keep text and field edges at accessible contrast",
        grade: "best",
        why: "Gestalt proximity and generous white space deliver the calm look; contrast stays at ≥4.5:1 for text and ≥3:1 for field boundaries.",
      },
    ],
  },
  {
    id: "T3",
    a: "L4",
    b: "P3",
    title: "Tight grouping vs. target size",
    summary:
      "Proximity says keep related things close; Fitts’s law and WCAG say give each target room.",
    scenario:
      "A text-formatting toolbar packs six 16-pixel icons tightly together so they read as one group. What do you recommend?",
    options: [
      {
        label: "Keep it — the grouping is clear",
        grade: "poor",
        why: "Tiny, touching targets are slow and error-prone (Fitts’s law) and fail SC 2.5.8 Target Size (Minimum), which asks for 24 × 24 CSS pixels or enough spacing.",
      },
      {
        label: "Keep 16-pixel icons but space them 24 pixels apart",
        grade: "partial",
        why: "This can meet 2.5.8 through its spacing exception, but the targets are still small for thumbs and the even spacing weakens the grouping.",
      },
      {
        label:
          "Enlarge each target to 24 pixels or more, and put bigger gaps between groups than within them",
        grade: "best",
        why: "Proximity is relative: related controls still read as a group when gaps inside it are smaller than gaps around it. Everyone hits targets more easily.",
      },
    ],
  },
  {
    id: "T4",
    a: "H2",
    b: "P1",
    title: "Preventing errors vs. adding load",
    summary:
      "Every confirmation prevents an error and adds a decision. Too many, and people stop reading them.",
    scenario:
      "After a support incident, the team adds “Are you sure?” dialogs to every save, edit and delete. What do you recommend?",
    options: [
      {
        label: "Keep them all — safety first",
        grade: "poor",
        why: "Constant confirmations add load to every task and train people to click “Yes” without reading, so they stop preventing errors.",
      },
      {
        label: "Remove them all — they’re annoying",
        grade: "poor",
        why: "Destructive, irreversible actions now have no safety net at all.",
      },
      {
        label: "Confirm only rare, irreversible actions, and offer Undo everywhere else",
        grade: "best",
        why: "Undo prevents loss without interrupting anyone; a confirmation that appears rarely is one people actually read.",
      },
    ],
  },
  {
    id: "T5",
    a: "L2",
    b: "H1",
    title: "Chunking vs. knowing where you are",
    summary:
      "Splitting a long task into chunks lowers load, but every split hides context unless status stays visible.",
    scenario:
      "A 40-field application is split into nine short steps to reduce load. People now lose track of where they are and what they entered. What do you recommend?",
    options: [
      {
        label: "Go back to one long page",
        grade: "partial",
        why: "Nothing is hidden any more, but the full load returns — and a single long page is hard to resume.",
      },
      {
        label: "Keep nine steps; add a “Back” button",
        grade: "poor",
        why: "Control improves slightly, but people still can’t see progress or review earlier answers.",
      },
      {
        label:
          "Group into a few meaningful steps, show a step indicator, and end with a review screen",
        grade: "best",
        why: "Chunking plus visible status and a review step. For legal or financial submissions, WCAG asks for a way to review, correct or confirm (SC 3.3.4 Error Prevention).",
      },
    ],
  },
];

export const PATTERNS = [
  {
    id: "load",
    title: "Cognitive load meets Understandable",
    nodes: ["P1", "P2", "L1", "L2", "H4", "W3"],
    text: "Cognitive load and Understandable are one problem seen from two sides. Hick’s and Miller’s laws, recognition over recall, predictable behaviour and accessible authentication (SC 3.3.8) are all about not overloading the person.",
  },
  {
    id: "consistency",
    title: "Consistency is the busiest heuristic",
    nodes: ["H3", "L3", "P4", "P3", "W3"],
    text: "Consistency connects to Jakob’s law, mental models, Gestalt grouping and WCAG’s consistent navigation and identification. If a design falls apart, check consistency first.",
  },
  {
    id: "fitts",
    title: "Accessibility is good UX for everyone",
    nodes: ["L4", "W2"],
    text: "Fitts’s law is the clearest case. The target size WCAG 2.5.8 requires for people with motor impairments is the same thing that makes a thumb-driven mobile interface work for everyone.",
  },
];

/** Trade-offs whose saved answer is the best option. */
export const countResolved = (answers) =>
  TENSIONS.filter((tension) => tension.options[answers[tension.id]]?.grade === "best").length;

export const CONCEPTS_BY_ID = Object.fromEntries(CONCEPTS.map((concept) => [concept.id, concept]));
