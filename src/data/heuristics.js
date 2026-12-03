export const HEURISTICS = [
  {
    n: 1,
    name: "Visibility of system status",
    short: "Keep people informed about what is going on, through timely feedback.",
    what: "The interface should always tell people what state it is in and what just happened as a result of their action — quickly enough that they connect cause and effect.",
    why: "People act on what they believe the system is doing. When there is no feedback, they guess, and guesses lead to repeated clicks, abandoned tasks and lost trust.",
    affects:
      "Without status, a slow payment looks like a frozen one, so people press “Pay” twice. A file that saved silently feels unsaved, so people copy their work elsewhere “just in case”.",
    products:
      "Upload progress bars, the “Delivered / Read” marks on messages, a ride-hailing map showing the driver approaching, the step indicator in a checkout.",
    apply: [
      "Acknowledge every action immediately, even if the result takes longer.",
      "Show progress for anything over about a second; show steps for multi-step flows.",
      "Make the current location obvious: selected tab, highlighted seat, breadcrumb.",
    ],
    mistakes: [
      "Spinners with no sense of duration for long tasks.",
      "Feedback that appears far away from where the person is looking.",
      "Status communicated by colour alone — that also fails accessibility (WCAG 1.4.1).",
    ],
    practise: "UX Detective — the seat map",
  },
  {
    n: 2,
    name: "Match between the system and the real world",
    short: "Speak the users’ language and follow real-world conventions.",
    what: "Use words, concepts and ordering that are familiar to the people using the product, not internal or technical jargon. Information should appear in a natural, logical order.",
    why: "People bring knowledge from the rest of their lives. Language and concepts they already understand cost nothing to learn; unfamiliar terms make them stop and translate.",
    affects:
      "A field labelled “PAX count” or an error mentioning “null reference” forces people to decode the system’s model instead of their own goal.",
    products:
      "A shopping cart, a trash can that can be emptied, banking apps saying “Send money” rather than “Initiate transfer instrument”.",
    apply: [
      "Test labels with real users; use the words they use in interviews.",
      "Order information the way the task happens in the world (from → to → date).",
      "Use metaphors only when they hold up throughout the experience.",
    ],
    mistakes: [
      "Assuming internal team vocabulary is common vocabulary.",
      "Stretching a metaphor past the point where it still matches reality.",
      "Formats that ignore the user’s locale (dates, currency, units).",
    ],
    practise: "UX Detective — the travellers field",
  },
  {
    n: 3,
    name: "User control and freedom",
    short: "Provide a clearly marked “emergency exit” to leave unwanted actions.",
    what: "People often act by mistake or change their mind. They need an obvious way out — cancel, back, undo, close — without going through a long process.",
    why: "When an exit exists, people explore with confidence. When it doesn’t, every action feels risky, and a single mistake can trap them.",
    affects:
      "A modal with no close button, or an upsell you must accept to proceed, makes people feel coerced — and some leave rather than continue.",
    products:
      "Undo in email after sending, “Cancel” on every dialog, the back gesture on mobile, a dismissible cookie banner.",
    apply: [
      "Support undo for destructive actions where you can; it beats confirmation dialogs.",
      "Every dialog and overlay needs a visible close and responds to Escape.",
      "Let people back out of multi-step flows without losing what they entered.",
    ],
    mistakes: [
      "Hiding “No thanks” in small, low-contrast text (a deceptive pattern).",
      "Breaking the browser Back button.",
      "Relying only on “Are you sure?” dialogs, which people learn to click through.",
    ],
    practise: "UX Detective — the insurance pop-up",
  },
  {
    n: 4,
    name: "Consistency and standards",
    short: "Users shouldn’t wonder whether different words or actions mean the same thing.",
    what: "Keep the product internally consistent (same thing looks and behaves the same everywhere) and externally consistent with platform and industry conventions.",
    why: "People spend most of their time in other products (this is Jakob’s Law, in Water). Every inconsistency is something new to learn or a chance to misread.",
    affects:
      "“Continue” on one screen and “Next” styled differently on another makes people hesitate. A logo that doesn’t link home breaks a widely learned expectation.",
    products:
      "Design systems and component libraries exist largely to enforce this heuristic. Platform guidelines (Material, Apple HIG) document external standards.",
    apply: [
      "One label and one visual style per action across the product.",
      "Follow platform conventions unless research shows a clear benefit to breaking them.",
      "Keep components in a shared library so consistency is the default.",
    ],
    mistakes: [
      "Creative re-invention of standard controls.",
      "Mixing primary button styles so nothing reads as primary.",
      "Treating consistency as sameness — different things should look different.",
    ],
    practise: "UX Detective — the action buttons",
  },
  {
    n: 5,
    name: "Error prevention",
    short: "Good error messages matter, but preventing problems is better.",
    what: "Remove error-prone conditions, or check for them and ask before committing. NN/g distinguishes slips (unconscious mistakes, e.g. a typo) from mistakes (a wrong plan caused by a mismatched mental model).",
    why: "Every error costs time and confidence; some cost money or data. A constraint that makes the error impossible costs nothing to the user.",
    affects:
      "A free-text date field invites “12/03” — is that March or December? A date picker with past dates disabled removes the question.",
    products:
      "Disabled past dates in booking calendars, Gmail warning “you mentioned an attachment but didn’t attach one”, type-to-confirm before deleting a repository.",
    apply: [
      "Use constraints: pickers, sensible defaults, input masks, disabled invalid options.",
      "Validate inline as people go, not only on submit.",
      "Ask for confirmation only for rare, costly, irreversible actions.",
    ],
    mistakes: [
      "Confirmation dialogs on everything (they stop working).",
      "Constraints so rigid they reject valid input — names, addresses and phone numbers vary worldwide.",
      "Treating prevention as the user’s job (“read the instructions first”).",
    ],
    practise: "Fix the Interface",
  },
  {
    n: 6,
    name: "Recognition rather than recall",
    short: "Minimise memory load by making elements, actions and options visible.",
    what: "People should not have to remember information from one part of the interface to use it in another. Show options, recent items and needed information in context.",
    why: "Recognising something is far easier than recalling it from memory — a well-established finding in cognitive psychology (see Air).",
    affects:
      "Asking for a booking reference shown three screens earlier forces people to go back, write it down, or give up.",
    products:
      "Recently used files, autocomplete in search, menus that show keyboard shortcuts, form fields that keep their label visible while typing.",
    apply: [
      "Carry information forward instead of asking people to re-enter it.",
      "Show recent and suggested items.",
      "Keep labels visible — placeholder text disappears as soon as people type.",
    ],
    mistakes: [
      "Icon-only toolbars with no labels for infrequent actions.",
      "Instructions shown once, then gone when they’re needed.",
      "Codes and IDs people must copy between screens.",
    ],
    practise: "UX Detective — the promo code",
  },
  {
    n: 7,
    name: "Flexibility and efficiency of use",
    short: "Shortcuts — hidden from novices — can speed up interaction for experts.",
    what: "Let experienced people work faster (accelerators, shortcuts, saved preferences, personalisation) without making the product harder for newcomers.",
    why: "People’s skill grows with use. A product that only serves first-time users becomes tedious; one that only serves experts is impenetrable.",
    affects:
      "A frequent traveller forced to retype the same four passengers every week will notice every keystroke.",
    products:
      "Keyboard shortcuts in Figma or Gmail, “Buy again”, saved addresses, “Same as passenger 1”, customisable toolbars.",
    apply: [
      "Offer accelerators alongside the standard path, never instead of it.",
      "Remember what people did last time and offer it again.",
      "Let people tailor frequent actions.",
    ],
    mistakes: [
      "Shortcuts that are the only way to do something.",
      "Keyboard shortcuts that clash with assistive technology (WCAG 2.1.4 Character Key Shortcuts).",
      "Personalisation that silently rearranges the interface.",
    ],
    practise: "UX Detective — the traveller form",
  },
  {
    n: 8,
    name: "Aesthetic and minimalist design",
    short: "Interfaces should not contain irrelevant or rarely needed information.",
    what: "Every extra unit of information competes with the relevant units and lowers their relative visibility. Focus content and visuals on what supports the task.",
    why: "Attention is limited. When everything shouts, the important thing — the price, the error, the next step — gets lost.",
    affects:
      "Three promotional banners above a “Pay” button make people scan longer, miss the total, or click an ad by mistake.",
    products:
      "Search engines with one prominent field, checkout pages that remove site navigation, focused writing modes.",
    apply: [
      "Prioritise: decide the one thing each screen is for.",
      "Move rarely needed information behind progressive disclosure.",
      "Use visual hierarchy so importance is obvious at a glance.",
    ],
    mistakes: [
      "Reading “minimalist” as “flat and grey” — this heuristic is about relevance, not style.",
      "Hiding essential information to look clean.",
      "Removing labels to save space.",
    ],
    practise: "UX Detective — the promo banners",
  },
  {
    n: 9,
    name: "Help users recognise, diagnose and recover from errors",
    short:
      "Error messages in plain language that precisely indicate the problem and suggest a solution.",
    what: "When something goes wrong, say what happened, in human words, near where it happened, and how to fix it. Use visual treatment that makes the error noticeable.",
    why: "An error is the moment people are most likely to give up. A good message turns a dead end into a next step.",
    affects:
      "“Error 0x80042: invalid input” tells people something failed but not what or why. They retry the same thing, or leave.",
    products:
      "“That email is already registered — sign in instead?”, card forms that say “This card has expired” beside the expiry field.",
    apply: [
      "Plain language, no codes (log them for support instead).",
      "Place the message next to the problem and associate it with the field (accessibility: WCAG 3.3.1).",
      "Suggest the fix; keep what the user already entered.",
    ],
    mistakes: [
      "Blaming the user (“You entered an illegal value”).",
      "Clearing the whole form after an error.",
      "Showing errors only by turning a border red.",
    ],
    practise: "UX Detective — the error message",
  },
  {
    n: 10,
    name: "Help and documentation",
    short: "It’s best if the system needs no extra explanation, but help may still be necessary.",
    what: "Help should be easy to find, focused on the user’s task, list concrete steps, and appear in context when possible.",
    why: "Even well-designed products have edge cases. People look for help when they are already stuck, so it must be quick to reach and to the point.",
    affects:
      "A “?” that opens a 40-page PDF manual is technically help, but no one finds their answer in it mid-checkout.",
    products:
      "Inline hints beside complex fields, contextual tooltips, searchable help centres, onboarding tips that appear when a feature is first used.",
    apply: [
      "Put help where the question arises.",
      "Write help as tasks and steps, not as feature descriptions.",
      "Make it searchable and keep it short.",
    ],
    mistakes: [
      "Using documentation to excuse a confusing design.",
      "Tooltips that only appear on hover — keyboard and touch users miss them.",
      "Help that sends people away from what they were doing.",
    ],
    practise: "UX Detective — the help link",
  },
];

export const SEVERITY_SCALE = [
  {
    v: 0,
    name: "Not a problem",
    desc: "I don’t agree that this is a usability problem at all.",
  },
  {
    v: 1,
    name: "Cosmetic",
    desc: "Need not be fixed unless extra time is available.",
  },
  {
    v: 2,
    name: "Minor",
    desc: "Fixing this should be given low priority.",
  },
  {
    v: 3,
    name: "Major",
    desc: "Important to fix; should be given high priority.",
  },
  {
    v: 4,
    name: "Catastrophe",
    desc: "Imperative to fix before the product can be released.",
  },
];
