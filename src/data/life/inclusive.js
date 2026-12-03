// Inclusive Design Challenge: decisions for a video-call joining screen.
// Each option lists the personas it still leaves out.
// Permanent, temporary and situational needs follow Microsoft's Inclusive Design toolkit.

export const PERSONAS = [
  {
    id: "amara",
    name: "Amara",
    need: "Blind; uses a screen reader",
    kind: "Permanent",
  },
  {
    id: "ben",
    name: "Ben",
    need: "Broken wrist; using one hand",
    kind: "Temporary",
  },
  {
    id: "chen",
    name: "Chen",
    need: "Hard of hearing; on a noisy train",
    kind: "Permanent + situational",
  },
  {
    id: "dana",
    name: "Dana",
    need: "New to video calls; English is a second language",
    kind: "Situational",
  },
];

export const INCLUSIVE_DECISIONS = [
  {
    id: "controls",
    title: "Microphone and camera controls",
    issue: "People need to know — before joining — whether others can hear and see them.",
    opts: [
      {
        id: "icons",
        label: "Icon-only toggles; red means off",
        grade: "poor",
        excludes: ["amara", "dana"],
        note: "Unnamed icons are silent to screen readers, and red-means-off relies on colour and on knowing the convention.",
      },
      {
        id: "tooltips",
        label: "Icons with tooltips on hover",
        grade: "partial",
        excludes: ["amara"],
        note: "Hover tooltips help mouse users, but not touch or screen reader users — and the state still isn’t announced.",
      },
      {
        id: "labels",
        label: "Icons with visible text: “Microphone off”, as toggle buttons",
        grade: "best",
        excludes: [],
        note: "Visible text helps everyone, and a real toggle button announces its name and state.",
      },
    ],
  },
  {
    id: "captions",
    title: "Captions",
    issue: "Speech is the whole point of the call.",
    opts: [
      {
        id: "none",
        label: "No captions",
        grade: "poor",
        excludes: ["chen", "dana"],
        note: "Leaves out deaf and hard-of-hearing people, anyone in a noisy place, and people following a second language.",
      },
      {
        id: "settings",
        label: "Captions available in Settings → Accessibility, during the call",
        grade: "partial",
        excludes: ["dana"],
        note: "It exists — but hidden two levels deep, and only once the call has started. Many who need it won’t find it.",
      },
      {
        id: "toggle",
        label: "A “Captions” switch on the joining screen, remembered next time",
        grade: "best",
        excludes: [],
        note: "Visible before joining and remembered: people set it once. Captions help far more people than those who are deaf.",
      },
    ],
  },
  {
    id: "join",
    title: "The Join button",
    issue: "It is the one action everyone must take.",
    opts: [
      {
        id: "corner",
        label: "A small icon button in the top-right corner",
        grade: "poor",
        excludes: ["ben", "dana"],
        note: "Hard to reach one-handed on a phone, and an icon alone doesn’t say “join”.",
      },
      {
        id: "hold",
        label: "A large button you press and hold for one second, to avoid accidental joins",
        grade: "partial",
        excludes: ["ben", "amara"],
        note: "Press-and-hold is hard with a tremor or one hand, and is awkward with screen readers. Prevent accidents with a clear preview instead.",
      },
      {
        id: "large",
        label: "A large, labelled “Join now” button within thumb reach",
        grade: "best",
        excludes: [],
        note: "Big, clear, reachable and a real button — so it works with touch, mouse, keyboard and voice (“Click Join now”).",
      },
    ],
  },
  {
    id: "entry",
    title: "Getting into the meeting",
    issue: "People arrive from an invitation.",
    opts: [
      {
        id: "code",
        label: "Type a 12-character, case-sensitive code within 60 seconds",
        grade: "poor",
        excludes: ["ben", "dana", "amara"],
        note: "Memory, precision and time pressure — three barriers at once. WCAG 2.2 discourages memory tests in authentication (3.3.8).",
      },
      {
        id: "chunked",
        label: "A code split into blocks (abc-defg-hij), no time limit",
        grade: "partial",
        excludes: ["ben"],
        note: "Chunking and no timer help a lot. But typing is still slow one-handed — why type at all?",
      },
      {
        id: "link",
        label: "The invite link joins directly; the code is a backup that can be pasted",
        grade: "best",
        excludes: [],
        note: "Tesler’s Law in action: the system carries the complexity. Paste is allowed, so password managers and assistive tech work too.",
      },
    ],
  },
];
