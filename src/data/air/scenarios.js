// Question sets for Air's Mental Model Challenge, Psychology in Action and UX Psychology Quiz.

export const MENTAL_MODEL_PREDICTIONS = [
  {
    scene:
      "On a computer, you drag a file from one folder to another on the same drive. What happens?",
    options: [
      { id: "move", label: "The file moves" },
      { id: "copy", label: "The file is copied" },
      { id: "link", label: "A shortcut is created" },
    ],
    answer: "move",
    why: "On the same drive, dragging moves the file — in both Windows and macOS.",
    note: "Now drag it to a USB stick and it copies instead. Same gesture, different result: one of computing’s best-known mental-model traps.",
  },
  {
    scene: "You select a photo in your phone’s gallery and tap Delete. What happens to it?",
    options: [
      { id: "gone", label: "It is gone for good" },
      { id: "bin", label: "It moves to a “Recently deleted” album for about 30 days" },
      { id: "cloud", label: "It is removed from the phone but kept in the cloud forever" },
    ],
    answer: "bin",
    why: "iOS, Android’s Google Photos and most galleries keep deleted photos for around 30 days. The product matches the desktop “trash” model people already hold.",
    note: "Matching the existing model meant people could delete confidently — and recover from slips.",
  },
  {
    scene:
      "In a phone’s settings, you flip a toggle switch to turn on dark mode. What do you expect?",
    options: [
      { id: "now", label: "It takes effect immediately" },
      { id: "save", label: "Nothing until you press Save" },
      { id: "restart", label: "It applies after a restart" },
    ],
    answer: "now",
    why: "A switch mimics a physical switch: flip it and the light comes on. People expect toggles to act immediately.",
    note: "If a setting needs Save, use a checkbox instead — that pairing is what platform guidelines recommend.",
  },
  {
    scene:
      "On a shopping site, you click the logo in the top-left corner. Where do you expect to go?",
    options: [
      { id: "home", label: "The home page" },
      { id: "about", label: "An “About us” page" },
      { id: "nothing", label: "Nowhere — it’s just a picture" },
    ],
    answer: "home",
    why: "Years of the web have taught people that the logo means “home”. Most people don’t even think about it — they just click it.",
    note: "This is Jakob’s Law in action: people expect your site to work like the sites they already use.",
  },
  {
    scene:
      "You’re writing a long email and the app crashes. When you reopen it, what do most people now expect?",
    options: [
      { id: "lost", label: "The email is lost" },
      { id: "draft", label: "A draft has been saved" },
      { id: "sent", label: "The email was sent" },
    ],
    answer: "draft",
    why: "Autosave in email, documents and forms has shifted the model. People now assume their work is kept — and are badly hurt when it isn’t.",
    note: "Mental models change over time. A product that ignores a new norm feels broken, even if it once was standard.",
  },
  {
    scene:
      "A cloud storage app shows a folder. You delete a file from it on your laptop. What happens on your phone?",
    options: [
      { id: "both", label: "It is deleted on every device" },
      { id: "laptop", label: "It is only deleted on the laptop" },
      { id: "ask", label: "The phone asks what to do" },
    ],
    answer: "both",
    why: "Sync means one copy, everywhere. But many people hold a different model — “my laptop has its own copy” — and lose files they meant to keep.",
    note: "When a product’s real model differs from the one people bring, say so at the moment it matters: “This will delete it from all your devices.”",
  },
];

export const PSYCHOLOGY_IN_ACTION = [
  {
    scene: "A checkout page removes the site’s main navigation, footer links and search bar.",
    options: [
      { id: "load", label: "Reducing cognitive load" },
      { id: "anchor", label: "Anchoring" },
      { id: "motivation", label: "Motivation" },
      { id: "memory", label: "Working memory" },
    ],
    answer: "load",
    why: "Fewer things to process means more effort available for the task. Every link not shown is a decision not considered.",
  },
  {
    scene:
      "A plans page shows a £99 “Enterprise” plan first, then the £29 plan most people choose.",
    options: [
      { id: "anchor", label: "Anchoring" },
      { id: "proximity", label: "Proximity" },
      { id: "load", label: "Cognitive load" },
      { id: "emotion", label: "Emotional design" },
    ],
    answer: "anchor",
    why: "The first number seen becomes the reference point, so £29 feels like good value. Honest if the plans are real; manipulative if the expensive plan exists only to anchor.",
  },
  {
    scene:
      "A banking app shows the payee’s name and amount on the confirmation step, so you don’t have to go back to check.",
    options: [
      { id: "memory", label: "Supporting working memory" },
      { id: "bias", label: "Social proof" },
      { id: "attention", label: "Inattentional blindness" },
      { id: "motivation", label: "Motivation" },
    ],
    answer: "memory",
    why: "People can’t reliably hold details across screens. Showing them again means recognition replaces recall.",
  },
  {
    scene:
      "After you finish a language course unit, the app shows a short animation and your new streak count.",
    options: [
      { id: "motivation", label: "Motivation — competence and progress" },
      { id: "load", label: "Reducing cognitive load" },
      { id: "gestalt", label: "Gestalt grouping" },
      { id: "anchor", label: "Anchoring" },
    ],
    answer: "motivation",
    why: "Visible progress feeds the need for competence. It works because the task itself has value — it can’t rescue a task people don’t want to do.",
  },
  {
    scene: "A product page says “12,400 people bought this in the last month”.",
    options: [
      { id: "social", label: "Social proof" },
      { id: "load", label: "Cognitive load" },
      { id: "model", label: "Mental models" },
      { id: "memory", label: "Working memory" },
    ],
    answer: "social",
    why: "When unsure, people look at what others do. Real numbers help people decide; invented ones are deceptive.",
  },
  {
    scene:
      "A form shows an error in red text right under the field you just left, instead of in a banner at the top.",
    options: [
      { id: "attention", label: "Attention — feedback where the eyes already are" },
      { id: "emotion", label: "Emotional design" },
      { id: "anchor", label: "Anchoring" },
      { id: "motivation", label: "Motivation" },
    ],
    answer: "attention",
    why: "People are focused on the field they’re working on. A banner at the top is outside their attention and often missed entirely.",
  },
];

export const PSYCHOLOGY_QUIZ = [
  {
    scene:
      "A colleague says “menus must have at most seven items — Miller’s Law”. What’s the best response?",
    options: [
      { id: "agree", label: "Agree — it’s an established rule" },
      { id: "misread", label: "Miller described short-term memory, not menus you can see" },
      { id: "five", label: "Correct it to five items" },
    ],
    answer: "misread",
    why: "Visible menus don’t need to be memorised, so memory span doesn’t limit them. Group and order long menus instead of cutting them to an arbitrary number.",
  },
  {
    scene:
      "Testing shows people miss an important notice placed in a colourful box at the top of the page. What is the likely cause?",
    options: [
      { id: "banner", label: "It looks like an advert, so people ignore it" },
      { id: "font", label: "The font is too small" },
      { id: "memory", label: "Working memory is full" },
    ],
    answer: "banner",
    why: "Banner blindness: people learn to skip anything that looks like advertising. Put the notice in the content, where they are looking.",
  },
  {
    scene:
      "A team wants more sign-ups. Which change is most likely to help, according to the Fogg Behavior Model?",
    options: [
      { id: "easier", label: "Cut the sign-up form from 9 fields to 3" },
      { id: "copy", label: "Write more persuasive copy" },
      { id: "badges", label: "Add badges for signing up" },
    ],
    answer: "easier",
    why: "Raising ability (making it easier) is usually more reliable than raising motivation. If something is easy enough, even low motivation is enough.",
  },
  {
    scene:
      "Users keep pressing “Delete” instead of “Save”, which sits right beside it in the same style. What type of error is this?",
    options: [
      { id: "slip", label: "A slip — the right plan, executed wrongly" },
      { id: "mistake", label: "A mistake — the wrong plan" },
      { id: "user", label: "User error — they should be more careful" },
    ],
    answer: "slip",
    why: "They meant to save and hit the wrong target. Slips are fixed with spacing, different styles and undo — not by asking people to be careful.",
  },
  {
    scene:
      "A beautiful prototype scores well in testing, but people struggle with the live product. What might explain the test result?",
    options: [
      { id: "aesthetic", label: "The aesthetic-usability effect" },
      { id: "anchor", label: "Anchoring" },
      { id: "proximity", label: "Proximity" },
    ],
    answer: "aesthetic",
    why: "Attractive designs are perceived as easier to use, which can mask problems in testing. Watch what people do, not just what they say.",
  },
  {
    scene:
      "An unsubscribe dialog offers “Stay subscribed” and “No thanks, I don’t want great deals”. What is this?",
    options: [
      { id: "shame", label: "Confirmshaming — a deceptive pattern" },
      { id: "emotional", label: "Good emotional design" },
      { id: "clarity", label: "Clear microcopy" },
    ],
    answer: "shame",
    why: "Guilt is used to steer a choice. It may work once, but it erodes trust — and in some regions it attracts regulators.",
  },
  {
    scene:
      "An enrolment form asks people to opt out of a pension instead of opting in, and participation rises sharply. Which concept explains this?",
    options: [
      { id: "default", label: "The default effect" },
      { id: "social", label: "Social proof" },
      { id: "load", label: "Cognitive load" },
    ],
    answer: "default",
    why: "Most people keep the default. That is why defaults should be chosen in the user’s interest — they are a decision made on people’s behalf.",
  },
  {
    scene:
      "A study is cited showing “people decide in 50 ms”. How should a designer treat a single striking finding like this?",
    options: [
      { id: "check", label: "Check what was measured, and whether it has replicated" },
      { id: "apply", label: "Apply it everywhere — it’s published research" },
      { id: "ignore", label: "Ignore all research findings" },
    ],
    answer: "check",
    why: "That study measured first impressions of visual appeal, not decisions. Read beyond the headline, and prefer findings that have been replicated.",
  },
];
