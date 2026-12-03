// Accessibility Audit checklist: twenty high-impact WCAG 2.2 checks, grouped by principle.
// Not a full conformance review — a practical first pass.
export const A11Y_AUDIT = [
  {
    principle: "Perceivable",
    checks: [
      {
        sc: "1.1.1",
        level: "A",
        title: "Images have useful alt text",
        test: 'Turn images off or inspect them: meaningful images describe their purpose; decorative ones have alt="".',
      },
      {
        sc: "1.2.2",
        level: "A",
        title: "Videos have captions",
        test: "Play each video with the sound off. Can you follow it?",
      },
      {
        sc: "1.3.1",
        level: "A",
        title: "Headings, lists and tables are real markup",
        test: "Use a headings outline tool or a screen reader’s headings list. Does the structure match what you see?",
      },
      {
        sc: "1.4.1",
        level: "A",
        title: "Colour is never the only cue",
        test: "View the page in greyscale. Can you still tell errors, links and states apart?",
      },
      {
        sc: "1.4.3",
        level: "AA",
        title: "Text contrast is at least 4.5:1",
        test: "Check body text, placeholders and small labels with a contrast checker (3:1 for large text).",
      },
      {
        sc: "1.4.10",
        level: "AA",
        title: "Content reflows at 320px wide",
        test: "Zoom to 400% on a desktop browser. Does everything fit without scrolling sideways?",
      },
      {
        sc: "1.4.11",
        level: "AA",
        title: "Controls and focus rings have 3:1 contrast",
        test: "Check input borders, icons and focus indicators against their background.",
      },
    ],
  },
  {
    principle: "Operable",
    checks: [
      {
        sc: "2.1.1",
        level: "A",
        title: "Everything works with a keyboard",
        test: "Unplug the mouse. Reach and operate every control with Tab, Enter, Space and arrows.",
      },
      {
        sc: "2.1.2",
        level: "A",
        title: "No keyboard traps",
        test: "Tab into every widget, menu and dialog. Can you always get out?",
      },
      {
        sc: "2.2.2",
        level: "A",
        title: "Moving content can be paused",
        test: "Find carousels, animations and auto-updating content. Is there a pause or stop control?",
      },
      {
        sc: "2.4.1",
        level: "A",
        title: "A way to skip repeated blocks",
        test: "Press Tab on page load. Is there a skip link, or landmarks for screen readers?",
      },
      {
        sc: "2.4.3",
        level: "A",
        title: "Focus order is logical",
        test: "Tab through the page. Does focus follow the reading order?",
      },
      {
        sc: "2.4.7",
        level: "AA",
        title: "Focus is always visible",
        test: "Tab through everything. Can you always see where you are?",
      },
      {
        sc: "2.5.8",
        level: "AA",
        title: "Targets are at least 24 × 24 px",
        test: "Measure small icons and links, or check they have enough space around them.",
      },
    ],
  },
  {
    principle: "Understandable",
    checks: [
      {
        sc: "3.1.1",
        level: "A",
        title: "The page language is set",
        test: "Check the <html lang> attribute matches the content.",
      },
      {
        sc: "3.2.3",
        level: "AA",
        title: "Navigation is consistent",
        test: "Compare several pages. Is the navigation in the same place and order?",
      },
      {
        sc: "3.3.1",
        level: "A",
        title: "Errors are described in text",
        test: "Submit forms with mistakes. Is each error explained in words, next to the field?",
      },
      {
        sc: "3.3.2",
        level: "A",
        title: "Fields have visible labels",
        test: "Type into every field. Does a label stay visible?",
      },
      {
        sc: "3.3.8",
        level: "AA",
        title: "Login needs no memory test",
        test: "Can people paste passwords and use password managers? Is any CAPTCHA avoidable?",
      },
    ],
  },
  {
    principle: "Robust",
    checks: [
      {
        sc: "4.1.2",
        level: "A",
        title: "Controls have a name, role and state",
        test: "With a screen reader, check custom buttons, toggles and menus announce what they are and whether they’re on.",
      },
    ],
  },
];

export const A11Y_AUDIT_CHECKS = A11Y_AUDIT.flatMap((group) => group.checks);
