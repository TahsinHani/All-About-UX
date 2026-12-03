// Content for the Heuristics Lab (Fire territory): the ten heuristics, lessons, games and
// achievements. Text lives here, apart from the components, so it is easy to edit.
// Explanations are original; the heuristics themselves are Jakob Nielsen’s (Nielsen Norman Group).

export const NNG = {
  t: "Nielsen Norman Group: 10 Usability Heuristics for User Interface Design (1994, updated 2020; last reviewed 2024)",
  u: "https://www.nngroup.com/articles/ten-usability-heuristics/",
};

export const H = [
  {
    id: "01",
    name: "Visibility of System Status",
    handle: "Tell me what's happening",
    analogy: "A lift's floor display tells you where you are and which way you're going.",
    pub: true,
  },
  {
    id: "02",
    name: "Match Between the System and the Real World",
    handle: "Speak my language",
    analogy: 'A recipe says "a pinch of salt", not "0.36 g of sodium chloride".',
    pub: true,
  },
  {
    id: "03",
    name: "User Control and Freedom",
    handle: "Let me out",
    analogy: "A shop that lets you return things without an argument.",
    pub: true,
  },
  {
    id: "04",
    name: "Consistency and Standards",
    handle: "Same thing, same way",
    analogy: "Every socket in a country takes the same plug.",
    pub: true,
  },
  {
    id: "05",
    name: "Error Prevention",
    handle: "Stop the slip",
    analogy: "A microwave won't start while its door is open.",
    pub: true,
  },
  {
    id: "06",
    name: "Recognition Rather than Recall",
    handle: "Show me, don't quiz me",
    analogy: "A menu shows you the dishes, so you never have to name one from memory.",
    pub: true,
  },
  {
    id: "07",
    name: "Flexibility and Efficiency of Use",
    handle: "Shortcuts for regulars",
    analogy: 'Regulars at a café can just order "the usual".',
    pub: true,
  },
  {
    id: "08",
    name: "Aesthetic and Minimalist Design",
    handle: "Only what matters",
    analogy: "A road sign with four words, not forty.",
    pub: true,
  },
  {
    id: "09",
    name: "Help Users Recognize, Diagnose, and Recover from Errors",
    handle: "Say what broke and how to fix it",
    analogy: 'A mechanic who says "your brake pads are worn, replace them", not "fault 47".',
    pub: true,
  },
  {
    id: "10",
    name: "Help and Documentation",
    handle: "Help where I'm stuck",
    analogy: "A map at the museum door, right where you'll need it.",
    pub: true,
  },
];

/* Relationship map: our own design analysis, not Nielsen's claims. */
export const REL = [
  ["01", "09", "comp", "A clear error message is a form of system status."],
  [
    "03",
    "05",
    "comp",
    "Prevention stops slips before they happen; undo fixes the ones that get through.",
  ],
  ["05", "09", "over", "Inline validation does both jobs."],
  ["04", "06", "comp", "Familiar patterns are easier to recognise than to recall."],
  ["08", "02", "compete", "Cutting words can remove the plain-language label people need."],
  [
    "08",
    "06",
    "compete",
    "Hiding options reduces clutter but makes people remember where things are.",
  ],
  [
    "07",
    "08",
    "compete",
    "Power features add surface area; progressive disclosure is the usual compromise.",
  ],
  ["05", "07", "compete", "Confirmation dialogs slow experts down; undo is often the better fix."],
  ["10", "08", "comp", "Help that appears in context keeps the main screen clean."],
  ["01", "08", "compete", "Too many status messages turn into noise."],
  ["02", "04", "comp", "Real-world conventions are standards people already know."],
  ["10", "06", "comp", "Help beside a field turns something to remember into something to read."],
  ["07", "04", "comp", "Shortcuts only pay off when they work the same way everywhere."],
];
export const RELNAME = {
  comp: "Complementary",
  over: "Overlapping",
  compete: "Potentially competing",
};

/* ---------- Lessons (all ten) ---------- */
export const L = {
  "01": {
    def: "People should always be able to tell what the system is doing and what just happened. Feedback has to arrive quickly enough, and in the right place, to be useful.",
    why: "When nothing visibly happens, people guess. They tap Pay again and get charged twice, reload a page halfway through an upload, or give up on something that was working fine. Clear status builds trust and lets people decide their next step.",
    exp: "upload",
    expIntro:
      "Upload the same file four ways. After each run, say how sure you were that it worked.",
    bad: {
      title: "Upload with no feedback",
      notes: [
        "The button looks the same before, during and after the upload.",
        "There's no file name or size, so you can't tell which file is going.",
        "Nothing says when it's done, or where the file went.",
      ],
    },
    good: {
      title: "Upload that keeps you informed",
      notes: [
        "The button changes to Uploading… and can’t be pressed twice.",
        "A progress bar with percent and time left, because the duration is known.",
        "A clear success message with a link to the uploaded file.",
      ],
    },
    violations: [
      "A button with no pressed or loading state",
      "Saves that happen silently, with no message either way",
      "A spinner on a task that takes minutes, with no sign of progress",
      'Status hidden on another page ("check your order history")',
      "No confirmation after a payment or a booking",
      "An empty list that looks the same as a list that failed to load",
    ],
    recs: [
      [
        "UX principle",
        "Respond within about a tenth of a second so a tap feels instant. Past about a second, show that work is happening. Past about ten seconds, show progress and let people do something else. (Nielsen’s response-time limits.)",
      ],
      [
        "Pattern",
        "Use a determinate progress bar when you know how long a task will take. Keep spinners for short, unknown waits.",
      ],
      [
        "Recommendation",
        "Put feedback where people are looking: next to the button they pressed, not in a far corner.",
      ],
      [
        "Recommendation",
        'Say what finished and what’s next: "Paid £42.50. Receipt sent to sam@example.com."',
      ],
      [
        "Pattern",
        'Show skeleton placeholders while content loads, so loading never looks like "no results".',
      ],
    ],
    scenarios: [
      [
        "Checkout",
        "After Pay, the button reads Paying…, then a confirmation shows the order number and where the receipt went.",
      ],
      [
        "Banking transfer",
        "Sent, Processing and Arrived are shown as separate states, so people know whether to wait or call the bank.",
      ],
    ],
    quiz: [
      {
        q: "Which heuristic is about keeping people informed about what the system is doing?",
        o: [
          "Visibility of System Status",
          "Recognition Rather than Recall",
          "Help and Documentation",
          "Consistency and Standards",
        ],
        a: 0,
        e: "Visibility of System Status: feedback, at the right time and in the right place.",
      },
      {
        q: "Someone presses Save. The data is saved, but nothing on screen changes. What’s the main problem?",
        o: [
          "There’s no feedback, so they may save again or think it failed",
          'The label "Save" is jargon',
          "There’s no undo",
          "The screen is cluttered",
        ],
        a: 0,
        e: "The system did its job but kept it secret. People act on what they can see.",
      },
      {
        q: "Exporting a 2 GB report takes about 3 minutes. Which feedback fits best?",
        o: [
          "A spinner with no text",
          "A progress bar with percent and time left, then a message when it’s ready",
          "A success message straight away",
          "Nothing: they can check their downloads folder",
        ],
        a: 1,
        e: "For long tasks with a known size, determinate progress lets people plan, and a clear finish tells them it worked.",
      },
    ],
    refs: [NNG, { t: "Jakob Nielsen (1993). Usability Engineering. Response-time limits." }],
  },
  "03": {
    def: "People change their minds, explore and make mistakes. Give them a clearly marked way out, such as undo, cancel, back or close, that doesn’t require a long detour.",
    why: "When every action feels permanent, people slow down, stop exploring and lose work when they slip. A visible way out makes it safe to try things, which is how people learn an interface.",
    exp: "editor",
    expIntro:
      "Make a few changes to the poster, then press Clear canvas. Try to get your poster back, first without undo and then with it.",
    bad: {
      title: "Onboarding with no way out",
      notes: [
        "No Close or Skip, so the only way out is through all 7 steps.",
        "No Back button, so a wrong answer on step 1 can’t be fixed.",
        "The small print says these choices can’t be changed later.",
      ],
    },
    good: {
      title: "Onboarding you can leave",
      notes: [
        "Close and Skip for now are always visible.",
        "Back keeps every earlier answer.",
        '"You can change this later in Settings" removes the pressure.',
      ],
    },
    violations: [
      "A dialog with no close button",
      "Onboarding you can’t skip",
      "No undo after delete, archive or send",
      "A Back button that empties a long form",
      "Cancelling a subscription takes far more steps than joining",
      "Changes saved instantly with no way to revert",
    ],
    recs: [
      [
        "Pattern",
        "Offer undo for frequent actions (archive, delete, move) instead of asking for confirmation every time.",
      ],
      [
        "Pattern",
        "Give every dialog and flow a visible exit: Close, Cancel or Skip, and let the Escape key close dialogs.",
      ],
      ["Recommendation", "Keep what people typed when they go Back."],
      [
        "Recommendation",
        "Make leaving as easy as joining: cancelling shouldn’t take more steps than signing up.",
      ],
      ["Pattern", "Keep version history for documents, so people can restore an earlier state."],
    ],
    scenarios: [
      ["Email", 'A short "Undo send" window catches the message sent to the wrong person.'],
      [
        "Photo editing",
        "An edit history lets people step back through every change, or return to the original.",
      ],
    ],
    quiz: [
      {
        q: "Which heuristic is about giving people a clearly marked way out of something they didn’t mean to do?",
        o: [
          "Error Prevention",
          "User Control and Freedom",
          "Flexibility and Efficiency of Use",
          "Visibility of System Status",
        ],
        a: 1,
        e: "User Control and Freedom: undo, cancel, back and close.",
      },
      {
        q: "A product tour has 6 steps and no Close or Skip button. What’s the main problem?",
        o: [
          "People who want to explore on their own are trapped",
          "Six steps is too cluttered",
          "There’s no progress indicator",
          "The buttons aren’t consistent",
        ],
        a: 0,
        e: "The issue is the missing exit, not the number of steps.",
      },
      {
        q: "Archiving an email is frequent and low-risk. What’s the best protection against archiving by accident?",
        o: [
          "A confirmation dialog every time",
          'Archive straight away and show "Archived. Undo" for a few seconds',
          "Hide Archive in a menu",
          "Nothing",
        ],
        a: 1,
        e: "Undo protects people without slowing down the 99% who meant it. Confirmations on frequent actions get clicked through.",
      },
    ],
    refs: [NNG],
  },
  "05": {
    def: "Good error messages help, but it’s better to stop errors from happening at all. Remove the conditions that cause them, or check with people before they commit to something that’s hard to undo.",
    why: "Every error costs time, and some cost money or data. People also blame themselves for errors the design invited. Preventing the common ones is usually cheaper than explaining them afterwards.",
    note: {
      h: "Slips and mistakes",
      p: "A slip is when people mean to do the right thing but do something else, often while their attention is elsewhere, like tapping Delete instead of Download. A mistake is when their understanding of the system is wrong, so they aim for the wrong goal. Constraints, good defaults and spacing prevent slips. Clearer language and better mental models prevent mistakes. (The distinction comes from Don Norman’s work on human error.)",
    },
    exp: "booking",
    expIntro:
      "Sam is booking a delivery. Switch fixes on, run Sam through the form, and see how many slips the design prevents.",
    bad: {
      title: "Booking form that invites slips",
      notes: [
        "A free-text date accepts dates that don’t exist.",
        "Quantity defaults to 0, which nobody wants.",
        "Cancel sits right next to Confirm and looks the same.",
      ],
    },
    good: {
      title: "Booking form that prevents them",
      notes: [
        "A date picker only offers real, available dates.",
        "Quantity starts at 1.",
        "Cancel is a quiet link, set apart, and asks before cancelling.",
      ],
    },
    violations: [
      "A destructive button next to the main one, styled the same",
      "Free text where a list of choices would do",
      "No check before something irreversible",
      "Defaults that are wrong for most people",
      "Accepting impossible input until the very last step",
      'Strict formats ("no spaces") that reject valid entries',
    ],
    recs: [
      [
        "Pattern",
        "Constrain input when the valid options are known: date pickers, dropdowns and steppers instead of free text.",
      ],
      ["Recommendation", "Choose defaults that are right for most people."],
      ["Recommendation", "Accept input in any reasonable format and tidy it up yourself."],
      [
        "Pattern",
        "Ask for confirmation only before actions that are rare, serious and hard to undo. For frequent ones, offer undo.",
      ],
      ["Pattern", "Check input as people go, not only when they submit."],
    ],
    scenarios: [
      [
        "Deleting a project",
        "People type the project’s name to confirm, so it can’t happen by reflex.",
      ],
      ["Flight search", "The return-date picker won’t let people pick a date before departure."],
    ],
    quiz: [
      {
        q: "Which heuristic says the best designs stop problems before they happen?",
        o: [
          "Help Users Recognize, Diagnose, and Recover from Errors",
          "Error Prevention",
          "User Control and Freedom",
          "Help and Documentation",
        ],
        a: 1,
        e: "Error Prevention. Recovery (09) is about what happens after an error.",
      },
      {
        q: '"Delete all" sits right next to "Save" and looks the same. Someone deletes everything. Slip or mistake?',
        o: [
          "A slip: they meant to Save but hit the wrong button",
          "A mistake: they misunderstood what Delete does",
          "Neither",
          "It depends on the colour",
        ],
        a: 0,
        e: "Right intention, wrong action: a slip. Spacing and different styling prevent it.",
      },
      {
        q: "Which design prevents the most errors in a date-of-birth field?",
        o: [
          "Free text, with the format shown only after an error",
          "Separate day, month and year boxes, numbers only, with an example shown up front",
          "A calendar picker that opens on today",
          "A dropdown of every date since 1900",
        ],
        a: 1,
        e: "Constrained, familiar fields with an example. Calendar pickers are slow for dates decades in the past.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Don Norman (2013). The Design of Everyday Things, revised edition. Chapter on human error.",
      },
    ],
  },
  "02": {
    def: "Use the words, ideas and order that people already know from their own world, not the system’s internal names. Put information in the order people expect to find it.",
    why: "People bring a lifetime of experience to every screen. When an interface speaks in codes, internal terms or an unfamiliar order, they have to translate before they can act, and they often translate wrongly. Familiar words make the right choice obvious.",
    exp: "oven",
    expIntro:
      "You’re cooking with a smart oven app. Do three everyday jobs with the engineer’s labels, then again with everyday labels. Count how many wrong buttons you press.",
    bad: {
      title: "Oven panel written by its engineers",
      notes: [
        "Modes are named by number and heating element, not by what they cook.",
        "Temperature is shown in kelvin, which no cook uses.",
        "“Execute program” instead of “Start”.",
      ],
    },
    good: {
      title: "Oven panel written for cooks",
      notes: [
        "Modes are named for what you’re doing: Bake, Grill, Defrost, Keep warm.",
        "Temperature in degrees, with a familiar label (“Moderate oven”).",
        "A plain Start button that says what will happen.",
      ],
    },
    violations: [
      "Error codes or internal IDs shown to customers",
      "Menus organised by department instead of by task",
      "Icons whose metaphor only makes sense to the team",
      "Units people don’t use (kelvin, bytes, epoch time)",
      "Steps in an order that doesn’t match the real-world task",
      "Legal or technical wording where an everyday word exists",
    ],
    recs: [
      [
        "UX principle",
        "Write labels in the words people use when they describe the task to a friend. Listen to support calls and search logs to find them.",
      ],
      [
        "Pattern",
        "Follow real-world order: an address form goes house, street, town, postcode in the order people say it in that country.",
      ],
      [
        "Recommendation",
        "Use metaphors only when they carry the right expectations: a bin you can still open, a basket you can still change.",
      ],
      [
        "Recommendation",
        "Show amounts in the units of the people using it, and let them change units.",
      ],
      ["Pattern", "Test labels with a card sort or a first-click test before you commit to them."],
    ],
    scenarios: [
      [
        "Banking app",
        "“Available to spend: £340” instead of “Ledger balance less pending authorisations”.",
      ],
      ["Hospital portal", "“Blood test results” instead of “Pathology – haematology panel”."],
    ],
    quiz: [
      {
        q: "Which heuristic says an interface should use the words and order people know from their own world?",
        o: [
          "Consistency and Standards",
          "Match Between the System and the Real World",
          "Aesthetic and Minimalist Design",
          "Help and Documentation",
        ],
        a: 1,
        e: "Match Between the System and the Real World: speak the person’s language, not the system’s.",
      },
      {
        q: "A delivery app shows “Status: DSP-4 (OFD)”. What’s the main problem?",
        o: [
          "It uses internal codes instead of “Out for delivery today”",
          "It’s too short",
          "It should be in bold",
          "There’s no undo",
        ],
        a: 0,
        e: "The information is there, but only staff can read it. Translate it into the customer’s words.",
      },
      {
        q: "Which label best fits a button that moves a file to a place it can be recovered from for 30 days?",
        o: ["Purge", "Move to Bin", "Unlink inode", "Execute delete"],
        a: 1,
        e: "“Bin” borrows a real-world object that works the same way: you can take things back out until it’s emptied.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Nielsen Norman Group: Match Between the System and the Real World (heuristic 2) article.",
        u: "https://www.nngroup.com/articles/match-system-real-world/",
      },
    ],
  },
  "04": {
    def: "People shouldn’t have to wonder whether different words, buttons or actions mean the same thing. Keep things consistent inside your product, and follow the conventions people know from other products.",
    why: "People spend most of their time on other sites and apps, so that’s where their expectations come from. Every inconsistency forces them to stop and check, and a familiar control in an unfamiliar place causes slips. Consistency lets habits work for people instead of against them.",
    note: {
      h: "Internal and external consistency",
      p: "Internal consistency means your own product does the same thing the same way everywhere. External consistency means following the conventions of the platform and the wider web: a logo that goes home, a basket in the top right, links that look like links. You need both.",
    },
    exp: "dialogs",
    expIntro:
      "Eight dialogs will appear one after another. Each time, press the button that saves your work, as fast as you can. Play once with inconsistent dialogs, then with consistent ones.",
    bad: {
      title: "Three dialogs, three different rules",
      notes: [
        "The main button moves from right to left between dialogs.",
        "The same action is called Save, Keep and Apply.",
        "The destructive button sometimes gets the bold, primary style.",
      ],
    },
    good: {
      title: "Dialogs that follow one pattern",
      notes: [
        "The main action is always on the right.",
        "It’s always called Save, and always in the primary style.",
        "Don’t save is always quiet and always on the left.",
      ],
    },
    violations: [
      "The same action with different names on different screens",
      "Primary buttons that swap sides between dialogs",
      "Links that look like plain text, or text that looks like links",
      "A logo that doesn’t go to the home page",
      "Custom controls that ignore platform behaviour (swipe, back, scroll)",
      "Icons reused for different meanings",
    ],
    recs: [
      [
        "Pattern",
        "Keep a design system: one button style, one wording and one position per kind of action.",
      ],
      [
        "UX principle",
        "Jakob’s Law: people spend most of their time on other sites, so they expect yours to work like those. (Jakob Nielsen.)",
      ],
      [
        "Recommendation",
        "Write a short word list (“Delete” not “Remove”, “Sign in” not “Log on”) and use it everywhere.",
      ],
      ["Recommendation", "Break a convention only when the gain is large and you’ve tested it."],
      ["Pattern", "Follow platform guidelines for navigation, gestures and system dialogs."],
    ],
    scenarios: [
      [
        "Online shop",
        "The basket is in the top-right corner on every page, like on every other shop people use.",
      ],
      ["Office suite", "Ctrl + S saves and Ctrl + Z undoes in every app in the suite."],
    ],
    quiz: [
      {
        q: "Which heuristic is about the same things looking and working the same way, and following familiar conventions?",
        o: [
          "Consistency and Standards",
          "Recognition Rather than Recall",
          "Error Prevention",
          "Flexibility and Efficiency of Use",
        ],
        a: 0,
        e: "Consistency and Standards: internal consistency plus the conventions of the platform.",
      },
      {
        q: "One screen says “Remove”, another says “Delete” and a third says “Discard” for the same action. What’s the main risk?",
        o: [
          "People wonder whether they do different things",
          "The screens look cluttered",
          "It’s jargon",
          "There’s no feedback",
        ],
        a: 0,
        e: "Different words suggest different outcomes, so people hesitate or guess.",
      },
      {
        q: "A new shop puts its basket in the bottom-left corner to stand out. Which is the best fix?",
        o: [
          "Add a tooltip pointing at it",
          "Move it to the top right, where people already look for it",
          "Make it flash",
          "Add it to the help page",
        ],
        a: 1,
        e: "Following the external convention is cheaper and more reliable than teaching a new one.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Nielsen Norman Group: Jakob’s Law of Internet User Experience.",
        u: "https://www.nngroup.com/videos/jakobs-law-internet-ux/",
      },
    ],
  },
  "06": {
    def: "Reduce how much people have to remember. Make objects, actions and options visible, or easy to bring back, so people can recognise what they need instead of recalling it from memory.",
    why: "Recognising something is far easier than remembering it unprompted: a list of names jogs your memory, an empty box doesn’t. Short-term memory is small and easily wiped by interruptions, so anything people must carry between screens is a likely point of failure.",
    exp: "reorder",
    expIntro:
      "Glance at last week’s grocery order, deal with a quick interruption, then try to reorder it: first from memory, then with a “Buy again” list.",
    bad: {
      title: "Reordering from memory",
      notes: [
        "An empty search box: you have to remember every item.",
        "The order number from another screen has to be typed in.",
        "Icons with no labels in an app used once a month.",
      ],
    },
    good: {
      title: "Reordering by recognition",
      notes: [
        "Last order shown as a list, with Add all.",
        "Recent searches appear as soon as you tap the box.",
        "Icons carry labels.",
      ],
    },
    violations: [
      "Asking for information shown on a previous screen",
      "Unlabelled icons in an app people use rarely",
      "Commands that must be typed from memory with no suggestions",
      "Instructions that disappear once you start the task",
      "Placeholder text used as the only label, gone once you type",
      "No recent items or history",
    ],
    recs: [
      [
        "UX principle",
        "Recognition beats recall: show options instead of asking people to produce them.",
      ],
      [
        "Pattern",
        "Offer recent items, favourites and “Buy again”, so returning tasks start from a list.",
      ],
      ["Pattern", "Use autocomplete and suggestions in search and command fields."],
      [
        "Recommendation",
        "Carry information forward between steps instead of asking people to note it down.",
      ],
      [
        "Recommendation",
        "Keep labels visible above fields. Placeholders vanish once people start typing.",
      ],
    ],
    scenarios: [
      [
        "Code editor",
        "A command palette lists matching commands as you type, so nobody needs to memorise them.",
      ],
      [
        "Checkout",
        "The order summary stays visible on the payment step, so people can check it without going back.",
      ],
    ],
    quiz: [
      {
        q: "Which heuristic is about showing options so people don’t have to remember them?",
        o: [
          "Help and Documentation",
          "Recognition Rather than Recall",
          "Visibility of System Status",
          "Aesthetic and Minimalist Design",
        ],
        a: 1,
        e: "Recognition Rather than Recall: let people pick from what they can see.",
      },
      {
        q: "A form asks for “the 8-digit code shown on the previous page”. What’s the main problem?",
        o: [
          "It makes people remember information from another screen",
          "Eight digits is too long",
          "It should be optional",
          "The field is the wrong size",
        ],
        a: 0,
        e: "Carry the code forward, or show it again, instead of relying on memory.",
      },
      {
        q: "A travel app used twice a year has a toolbar of icons with no labels. Best fix?",
        o: [
          "Add labels under the icons",
          "Make the icons bigger",
          "Add a tutorial on first launch",
          "Use more colourful icons",
        ],
        a: 0,
        e: "Occasional users never learn icons. A label lets them recognise rather than recall.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Nielsen Norman Group: Memory Recognition and Recall in User Interfaces.",
        u: "https://www.nngroup.com/articles/recognition-and-recall/",
      },
    ],
  },
  "07": {
    def: "Let newcomers and experienced people both work well. Shortcuts, which newcomers can ignore, speed up frequent users, and people can tailor frequent actions to the way they work.",
    why: "The same person is a beginner on day one and a regular a month later. A design that only serves beginners makes regulars wade through the same steps forever; one that only serves experts locks newcomers out. Accelerators let a design grow with the person.",
    exp: "inbox",
    expIntro:
      "Clear the four newsletters out of this inbox. First with menus only, then with shortcuts switched on. The timer starts on your first action.",
    bad: {
      title: "One slow path for everyone",
      notes: [
        "Every action needs the ⋯ menu, then a submenu.",
        "No keyboard shortcuts, no multi-select.",
        "No way to save a frequent search.",
      ],
    },
    good: {
      title: "A fast lane for regulars",
      notes: [
        "Select several messages and archive them in one go.",
        "One-tap archive on each row, and the E key on the keyboard.",
        "The menu still works for newcomers, and shows each shortcut beside its item so people pick it up on the way.",
      ],
    },
    violations: [
      "No keyboard shortcuts in a tool used all day",
      "Repeated tasks that can’t be saved, templated or batched",
      "No multi-select for actions people do to many items",
      "Forcing experts through a wizard every time",
      "Shortcuts that exist but are never shown anywhere",
      "Personalisation that resets with every update",
    ],
    recs: [
      ["Pattern", "Show shortcut keys beside menu items so people discover them on the way."],
      [
        "Pattern",
        "Offer bulk actions, saved searches, templates and recent items for repeated work.",
      ],
      ["Recommendation", "Keep accelerators optional. The slow, visible route must still exist."],
      [
        "Recommendation",
        "Let people customise what they use most: pinned items, default views, quick actions.",
      ],
      [
        "UX principle",
        "Design for the intermediate user: most people are neither beginners nor experts for long.",
      ],
    ],
    scenarios: [
      ["Email", "Swipe to archive on a phone, E on a keyboard, and a menu item for everyone else."],
      ["Design tool", "Every tool has a single-key shortcut shown in its tooltip."],
    ],
    quiz: [
      {
        q: "Which heuristic is about shortcuts and customisation for frequent users?",
        o: [
          "Flexibility and Efficiency of Use",
          "Consistency and Standards",
          "User Control and Freedom",
          "Aesthetic and Minimalist Design",
        ],
        a: 0,
        e: "Flexibility and Efficiency of Use: accelerators that newcomers can ignore.",
      },
      {
        q: "An accounting app has keyboard shortcuts, but they’re only listed on page 84 of the manual. What’s the problem?",
        o: [
          "Few people will ever discover them",
          "Shortcuts are bad for beginners",
          "The app has too many features",
          "The manual is too short",
        ],
        a: 0,
        e: "An accelerator nobody knows about doesn’t accelerate anything. Show hints where the action lives.",
      },
      {
        q: "A support agent tags 200 tickets a day, one at a time, through a three-step menu. Best fix?",
        o: [
          "A bigger menu",
          "Multi-select with a single Tag action, plus a keyboard shortcut",
          "A confirmation after each tag",
          "Hide the Tag option for beginners",
        ],
        a: 1,
        e: "Batch actions and shortcuts cut repeated work without changing the path newcomers use.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Nielsen Norman Group: Flexibility and Efficiency of Use (heuristic 7) article.",
        u: "https://www.nngroup.com/articles/flexibility-efficiency-heuristic/",
      },
    ],
  },
  "08": {
    def: "Every extra piece of information competes with what matters and makes it harder to see. Keep what people need for the task in front of them and remove, move or quieten the rest. This is about focus, not about a flat or fashionable look.",
    why: "Attention is limited. Each banner, badge and duplicate link takes a little of it, and on a busy screen the one thing people came for gets lost. Clear hierarchy makes the important things findable at a glance.",
    exp: "trains",
    expIntro:
      "You’re at the station and your train to Leeds leaves soon. Find it on the departures screen as quickly as you can, first on a cluttered screen, then on a clean one.",
    bad: {
      title: "A departures screen fighting for attention",
      notes: [
        "Adverts and promotions take the top half.",
        "Every row has the same weight, with extra columns nobody needs.",
        "Service notices scroll in three places at once.",
      ],
    },
    good: {
      title: "A departures screen that answers the question",
      notes: [
        "Destination, time and platform first, in large type.",
        "The next departures only; the rest is one tap away.",
        "One notice area, used only when something changes.",
      ],
    },
    violations: [
      "Promotions above the main task",
      "Every element styled with the same weight",
      "Duplicate links and buttons that do the same thing",
      "Long paragraphs where a line would do",
      "Decoration that looks clickable",
      "Rarely used settings shown alongside everyday ones",
    ],
    recs: [
      [
        "UX principle",
        "Every element should earn its place by helping the main task on this screen.",
      ],
      [
        "Pattern",
        "Use progressive disclosure: show the common options, put the rest behind “More” or “Advanced”.",
      ],
      [
        "Recommendation",
        "Build a clear hierarchy with size, weight and space before reaching for colour and boxes.",
      ],
      ["Recommendation", "Cut copy in half, then cut again: front-load the words people scan for."],
      ["Pattern", "Group related things and separate groups with space rather than lines."],
    ],
    scenarios: [
      [
        "News site",
        "An article page with the story first and related links after it, not ads between every paragraph.",
      ],
      [
        "Weather app",
        "Now, today’s high and low, and the chance of rain first; humidity and pressure one tap away.",
      ],
    ],
    quiz: [
      {
        q: "Which heuristic is about removing information that competes with what matters?",
        o: [
          "Aesthetic and Minimalist Design",
          "Visibility of System Status",
          "Match Between the System and the Real World",
          "Help and Documentation",
        ],
        a: 0,
        e: "Aesthetic and Minimalist Design: focus, not decoration.",
      },
      {
        q: "A banking home screen shows four promotions above the balance. What’s the main problem?",
        o: [
          "Low-priority content crowds out what people came for",
          "Promotions should be animated",
          "The balance should be hidden",
          "There’s no undo",
        ],
        a: 0,
        e: "Most people open a banking app to check their balance. Put that first.",
      },
      {
        q: "Does “minimalist” mean you should remove labels from icons to make the screen cleaner?",
        o: [
          "Yes, fewer words is always better",
          "No: remove what’s irrelevant, not what people need to understand the screen",
          "Yes, if the icons are well drawn",
          "Only on mobile",
        ],
        a: 1,
        e: "Minimalism removes noise, not signal. Cutting useful labels breaks heuristics 02 and 06.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Nielsen Norman Group: Aesthetic and Minimalist Design (heuristic 8) article.",
        u: "https://www.nngroup.com/articles/aesthetic-minimalist-design/",
      },
    ],
  },
  "09": {
    def: "When something goes wrong, say so in plain language, explain exactly what the problem is, and suggest a fix. Keep what people already entered so they only correct the part that’s wrong.",
    why: "An error is the moment people are most likely to give up. A code or a vague “something went wrong” leaves them guessing; a cleared form makes them start over. A good message turns a dead end into one more small step.",
    exp: "signup",
    expIntro:
      "Create an account. The site has rules you don’t know yet. Try with vague errors first, then with helpful ones, and count how many attempts each takes.",
    bad: {
      title: "An error that blames and hides",
      notes: [
        "“Error 0x8004: request rejected.” Which field? Why?",
        "Every field is cleared, including the ones that were fine.",
        "The message sits at the top, far from the problem.",
      ],
    },
    good: {
      title: "An error that helps you finish",
      notes: [
        "Each message sits next to its field and names the problem.",
        "It says how to fix it, and offers a fix where it can.",
        "Everything you typed is kept.",
      ],
    },
    violations: [
      "Error codes with no explanation",
      "“Something went wrong” with no next step",
      "Clearing the whole form after one mistake",
      "Messages far from the field they’re about",
      "Blaming language (“Illegal input”, “You failed to…”)",
      "Red colour alone with no text or icon",
    ],
    recs: [
      ["Pattern", "Put the message next to the problem, and say what’s wrong and how to fix it."],
      ["Recommendation", "Keep everything people entered. Only the faulty part needs attention."],
      ["Recommendation", "Use a calm, plain tone. No codes, no blame, no exclamation marks."],
      ["Pattern", "Offer a one-tap fix where you can: “Did you mean gmail.com?”"],
      [
        "Pattern",
        "Don’t rely on colour alone. Pair red with an icon and words, for colour-blind and screen-reader users.",
      ],
    ],
    scenarios: [
      [
        "Email sign-up",
        "“Did you mean sam@gmail.com?” catches the typo in “gmial.com” with one tap.",
      ],
      [
        "Card payment",
        "“Your bank declined this card. Try another card, or call the number on the back of yours.”",
      ],
    ],
    quiz: [
      {
        q: "Which heuristic is about error messages that explain the problem and suggest a fix?",
        o: [
          "Error Prevention",
          "Help Users Recognize, Diagnose, and Recover from Errors",
          "Visibility of System Status",
          "Help and Documentation",
        ],
        a: 1,
        e: "Heuristic 09 is about after the error; 05 is about stopping it happening.",
      },
      {
        q: "A form shows “Invalid input” at the top and clears every field. What are the two problems?",
        o: [
          "It doesn’t say which field or why, and it throws away correct answers",
          "It’s red and too big",
          "It’s at the top and uses capitals",
          "There’s no help link and no logo",
        ],
        a: 0,
        e: "People can’t diagnose the problem, and they have to redo work that was right.",
      },
      {
        q: "Which message is best for a password that’s too short?",
        o: [
          "Error 422",
          "Invalid password!",
          "Use at least 10 characters. You have 7.",
          "Password does not meet requirements",
        ],
        a: 2,
        e: "It names the rule, shows how far off they are, and implies the fix.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Nielsen Norman Group: Error-Message Guidelines.",
        u: "https://www.nngroup.com/articles/error-message-guidelines/",
      },
    ],
  },
  10: {
    def: "The best designs need little explanation, but some help is still needed. Make it easy to find, focused on the task people are doing, and short: concrete steps, right where the question comes up.",
    why: "People don’t read manuals before they start; they look for help at the moment they’re stuck, usually mid-task. If help means leaving the page and searching a long document, many give up. Help placed in context answers the question and keeps them going.",
    exp: "parcel",
    expIntro:
      "You’re sending a knitted jumper abroad and the form wants a “commodity code”. Find it using the help on offer: first a full shipping guide, then help right beside the field.",
    bad: {
      title: "Help that sends you away",
      notes: [
        "A single “Help centre” link at the bottom of the page.",
        "A long guide with chapters, written for customs agents.",
        "Nothing beside the field that actually confuses people.",
      ],
    },
    good: {
      title: "Help where the question comes up",
      notes: [
        "“What’s this?” beside the confusing field, with a one-line answer.",
        "A small lookup: type what you’re sending, pick the code.",
        "A link to the full guide for anyone who wants more.",
      ],
    },
    violations: [
      "Help only in a separate centre or PDF",
      "Help pages that describe features, not tasks",
      "Tooltips that repeat the label (“Code: enter code”)",
      "Search that only matches exact technical terms",
      "Long onboarding tours instead of help at the point of need",
      "Out-of-date screenshots and steps",
    ],
    recs: [
      ["Pattern", "Put brief help beside tricky fields: a line of explanation and an example."],
      [
        "Recommendation",
        "Write help around tasks (“How to send a parcel abroad”), not around features.",
      ],
      [
        "Recommendation",
        "Keep steps concrete and numbered, and show the result people should see.",
      ],
      [
        "Pattern",
        "Make help searchable in people’s words, including common misspellings and synonyms.",
      ],
      [
        "UX principle",
        "Help is a backstop. If many people need it for the same thing, fix the design first.",
      ],
    ],
    scenarios: [
      [
        "Tax return",
        "A “What counts as income?” link beside the field opens a short answer with examples.",
      ],
      [
        "Spreadsheet",
        "Typing a formula shows its arguments and an example in a small hint as you type.",
      ],
    ],
    quiz: [
      {
        q: "Which heuristic is about making help easy to find and focused on the task?",
        o: [
          "Recognition Rather than Recall",
          "Help and Documentation",
          "Match Between the System and the Real World",
          "Aesthetic and Minimalist Design",
        ],
        a: 1,
        e: "Help and Documentation: short, task-focused, and where people need it.",
      },
      {
        q: "When do most people look for help?",
        o: [
          "Before they start, by reading the manual",
          "When they’re stuck in the middle of a task",
          "Only after they’ve finished",
          "Never",
        ],
        a: 1,
        e: "People look for help at the moment of need, so that’s where it should be.",
      },
      {
        q: "A field labelled “IBAN” confuses many customers. What’s the best first fix?",
        o: [
          "A link to the 60-page help centre",
          "A short “What’s this?” beside it: where to find the IBAN, with an example",
          "A longer label in capitals",
          "A video tutorial on the home page",
        ],
        a: 1,
        e: "In-context help answers the question without sending people away from the form.",
      },
    ],
    refs: [
      NNG,
      {
        t: "Nielsen Norman Group: Help and Documentation (heuristic 10) article.",
        u: "https://www.nngroup.com/articles/help-and-documentation/",
      },
    ],
  },
};

/* ---------- Homepage mysteries (daily, same for everyone) ---------- */
export const MYST = [
  {
    id: "signup",
    h: "05",
    cue: "A sign-up screen. One part is a trap.",
    parts: [
      { z: "head", ok: "A clear heading tells you where you are." },
      { z: "fields", ok: "Labels stay visible above each field." },
      { z: "actions", bad: true },
      { z: "login", ok: "A route for people who already have an account." },
    ],
    options: ["05", "08", "02"],
    reveal:
      "Clear form sits right beside Create account and looks identical. One slip wipes everything you typed. Separate it, make it quiet, or remove it.",
  },
  {
    id: "upload",
    h: "01",
    cue: "You pressed Upload 8 seconds ago.",
    parts: [
      { z: "head", ok: "The heading says what this screen is for." },
      { z: "file", ok: "You can see which file you picked and its size." },
      { z: "button", bad: true },
      { z: "share", ok: "It’s clear who will be able to see the file." },
    ],
    options: ["01", "06", "10"],
    reveal:
      "Eight seconds in, and the Upload button looks exactly as it did before you pressed it. Is it working? Did it fail? You can’t tell, so you’ll probably press it again.",
  },
  {
    id: "onboard",
    h: "03",
    cue: "You only wanted to look around first. Look for what’s missing, too.",
    parts: [
      { z: "top", bad: true },
      { z: "step", ok: '"Step 2 of 7" tells you where you are.' },
      { z: "choices", ok: "Clear choices, nothing hidden." },
      { z: "next", ok: "Continue is easy to find." },
    ],
    options: ["03", "04", "08"],
    reveal:
      "There’s no Close and no Skip. The only way out of this dialog is through all seven steps.",
  },
];

/* ---------- Spot the Violation rounds ---------- */
export const SPOT = [
  {
    id: "basket",
    title: "Basket&Co checkout",
    task: "Task: pay for two items and get to the confirmation.",
    zones: [
      { z: "brand", decoy: "The logo and a cart count: a standard, expected header." },
      {
        z: "stepper",
        h: "03",
        why: "Step 3 of 3 with no Back link. To change the delivery address you’d have to start over.",
        r: [
          "There’s no way back to the earlier steps",
          "The step names are too long",
          "It should show percentages",
        ],
        ra: 0,
      },
      {
        z: "postcode",
        h: "09",
        why: '"Invalid input (code 0x13)" names neither the problem nor the fix.',
        r: [
          "It doesn’t say what’s wrong or how to fix it",
          "It’s in the wrong colour",
          "Postcodes shouldn’t be required",
        ],
        ra: 0,
      },
      {
        z: "secure",
        decoy: 'A small "Secure checkout" note is reassuring and gets out of the way.',
      },
      {
        z: "summary",
        decoy: "Line items and a clear total: exactly what people check before paying.",
      },
      {
        z: "pay",
        h: "02",
        why: '"Execute transaction" is system language. People expect "Pay £58.00".',
        r: [
          "It uses system jargon instead of everyday words",
          "The button is too big",
          "It should be a link",
        ],
        ra: 0,
      },
      {
        z: "remove",
        h: "05",
        why: '"Empty basket" sits right under the pay button, styled the same. One slip and the order’s gone.',
        r: [
          "A destructive action is placed and styled like the main action",
          'It should say "Delete"',
          "It’s not visible enough",
        ],
        ra: 0,
      },
    ],
  },
  {
    id: "ledgerly",
    title: "Ledgerly banking: payments",
    task: "Scenario: you just tapped Send to pay £250 to Priya.",
    zones: [
      { z: "logout", decoy: "Log out in the top corner: where people expect it." },
      {
        z: "promos",
        h: "08",
        why: "Four promotions push your balance below the fold on the screen you use most.",
        r: [
          "Low-priority content crowds out what people came for",
          "The promos use too many colours",
          "Banks shouldn’t advertise",
        ],
        ra: 0,
      },
      {
        z: "balance",
        decoy: "A masked account number (•••• 4821) is a familiar, safe convention.",
      },
      {
        z: "send",
        h: "01",
        why: "After tapping Send the form simply clears. Did £250 leave your account? Nothing says.",
        r: [
          "There’s no confirmation that the payment went",
          "The button should be green",
          "The amount field is too small",
        ],
        ra: 0,
      },
      {
        z: "ref",
        h: "06",
        why: 'It asks for "the 8-digit reference from the previous screen", so you have to remember it or go back.',
        r: [
          "It makes people remember information from another screen",
          "References should be optional",
          "The field needs a label",
        ],
        ra: 0,
      },
      {
        z: "buttons",
        h: "04",
        why: "Three cards do the same thing with three different buttons: Save, Confirm and OK.",
        r: [
          "The same action looks and reads differently each time",
          "There are too many buttons",
          "The buttons are too small",
        ],
        ra: 0,
      },
      { z: "recent", decoy: "Recent payments with dates and amounts: useful, scannable context." },
      {
        z: "limit",
        h: "10",
        why: 'The help icon only says "See documentation", with no link and no answer.',
        r: [
          "The help doesn’t help at the moment it’s needed",
          "Help icons are always a bad idea",
          "It should be bigger",
        ],
        ra: 0,
      },
    ],
  },
];

/* ---------- Usability Showdown ---------- */
export const SHOW = [
  {
    id: "draft",
    ctx: "Mail app. People delete draft emails many times a day.",
    a: { t: "Ask first", d: "confirm" },
    b: { t: "Delete, then offer Undo", d: "undo" },
    best: "b",
    h: ["03", "05", "07"],
    r: [
      "Undo protects people without slowing every deletion",
      "Dialogs are always bad",
      "Toasts look more modern",
    ],
    ra: 0,
    fb: "For a frequent, low-stakes action, a confirmation becomes a reflex click. Undo catches the rare slip without taxing everyone else.",
  },
  {
    id: "project",
    ctx: "Team workspace. Deleting a project removes two years of files for 40 people.",
    a: { t: "Delete, then offer Undo", d: "undo" },
    b: { t: "Type the name to confirm", d: "typed" },
    best: "b",
    h: ["05", "03"],
    r: [
      "It’s rare, serious and affects other people, so a deliberate step is worth it",
      "Typing is more fun",
      "Undo toasts are hard to see",
    ],
    ra: 0,
    fb: "Same choice as the last round, opposite answer. When the action is rare and the damage is large, a deliberate check beats a short undo window.",
  },
  {
    id: "video",
    ctx: "Uploading a 2 GB video over a home connection.",
    a: { t: "Spinner", d: "spin" },
    b: { t: "Progress with time left", d: "bar" },
    best: "b",
    h: ["01"],
    r: [
      "On a long, measurable task, people need to know how long it will take",
      "Spinners use more battery",
      "Bars look nicer",
    ],
    ra: 0,
    fb: 'A spinner says "working". A progress bar also says "how long", which is what people need to decide whether to wait.',
  },
  {
    id: "settings",
    ctx: "Settings for a photo-editing app used by beginners and professionals.",
    a: { t: "All 40 options visible", d: "all" },
    b: { t: "Common options + Advanced", d: "adv" },
    best: "depends",
    h: ["08", "07", "06"],
    r: [
      "It depends who uses it most, and how often they change advanced settings",
      "Fewer options is always better",
      "More options is always better",
    ],
    ra: 0,
    fb: "B suits most people, but professionals who change advanced settings daily may find it slower. Progressive disclosure plus search often serves both.",
  },
  {
    id: "toolbar",
    ctx: "A travel-booking app that most people open twice a year.",
    a: { t: "Icons only", d: "icons" },
    b: { t: "Icons with labels", d: "labels" },
    best: "b",
    h: ["06", "02"],
    r: [
      "Occasional users can’t be expected to remember what each icon means",
      "Labels make the toolbar look bigger",
      "Icons are always confusing",
    ],
    ra: 0,
    fb: "Infrequent users don’t build up memory for icons. Labels let them recognise instead of recall.",
  },
  {
    id: "declined",
    ctx: "A card payment is declined at checkout.",
    a: { t: "Error code", d: "code" },
    b: { t: "Plain message + next step", d: "plain" },
    best: "b",
    h: ["09"],
    r: [
      "It says what happened and what to do next, in plain words",
      "It’s shorter",
      "Error codes are illegal",
    ],
    ra: 0,
    fb: "People need to know what went wrong and what they can do about it. A code helps support staff, not the customer.",
  },
];

export const ACH = [
  ["first-find", "First find", "Found your first violation."],
  ["decoy", "Didn’t take the bait", "Finished a Spot round without flagging a decoy."],
  ["three", "Full set", "Opened all ten lessons."],
  ["showdown", "Weighed it up", "Finished the Usability Showdown."],
  ["undo", "Undo hero", "Got your poster back in the editor experiment."],
  ["recall5", "Five from memory", "Five correct in one Recall Drill."],
  ["prevent4", "Nothing slipped", "Prevented all four slips in the booking form."],
  ["mystery", "Mystery solved", "Solved a homepage mystery."],
  ["lab10", "Lab regular", "Finished five experiments."],
];

export const SOON = {
  cases: [
    ["Basket&Co", "E-commerce checkout", "05 · 09"],
    ["Ledgerly", "Banking dashboard", "01 · 06"],
    ["Snackr", "Food ordering", "06 · 08"],
  ],
  games: [
    ["Fix This UI", "Rearrange, relabel and add feedback to repair a broken screen."],
    ["Heuristic Detective", "Read a user’s story, open clue cards and name the heuristic."],
  ],
};
