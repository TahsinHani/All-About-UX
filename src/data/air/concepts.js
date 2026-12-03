// The concepts of the mind shown in Air's codex.
export const MIND_CONCEPTS = [
  {
    name: "Cognitive load",
    short:
      "Every interface spends some of the person’s limited mental effort. Spend it on the task.",
    what: "The mental effort a task demands. Cognitive load theory separates intrinsic load (the complexity of the task itself) from extraneous load (effort added by how it is presented).",
    why: "When load exceeds what someone can handle, they slow down, make mistakes or give up. Designers can rarely remove intrinsic load, but they control most of the extraneous load.",
    research:
      "Cognitive load theory (Sweller, 1988) came from instructional design and has been widely applied to interfaces.",
    seen: "Checkout pages that hide site navigation, forms split into short steps, “simple mode” in tax software.",
    apply: [
      "Remove anything that doesn’t help the current task.",
      "Use familiar patterns so people don’t have to learn new ones.",
      "Offload work: defaults, autofill, remembered choices.",
    ],
    mistakes: [
      "Hiding essential information to look “clean” — that adds load, it doesn’t remove it.",
      "Splitting a task into so many steps that people lose track of where they are.",
    ],
  },
  {
    name: "Working memory",
    short: "A small, short-lived mental scratchpad. Interfaces shouldn’t depend on it.",
    what: "The store we use to hold and manipulate information for a few seconds — a code we just read, the price on the last screen, the step we’re on.",
    why: "It is small and fragile. Anything people must carry between screens competes with the task, and an interruption can wipe it.",
    research:
      "Baddeley & Hitch’s working memory model (1974). Cowan (2001) estimates capacity at about four chunks — fewer than the often-quoted “7 ± 2”.",
    seen: "Verification codes that autofill, order summaries that stay visible at payment, “recently viewed” lists.",
    apply: [
      "Show information where it is needed instead of asking people to remember it.",
      "Chunk long strings: phone numbers, card numbers, reference codes.",
      "Keep context visible across steps (summaries, breadcrumbs).",
    ],
    mistakes: [
      "Asking people to copy a code from one screen to another.",
      "Treating “7 ± 2” as a rule for menu length.",
    ],
  },
  {
    name: "Attention",
    short: "People see what they are looking for — and often miss the rest.",
    what: "The selective focus that decides what gets processed. It is pulled by goals (what I came to do) and by salience (motion, contrast, faces).",
    why: "If something important sits outside where people are looking, or looks like something they’ve learned to ignore, it may as well not exist.",
    research:
      "Inattentional blindness (Simons & Chabris, 1999) and “banner blindness” (Benway & Lane, 1998; confirmed in later NN/g eye-tracking studies).",
    seen: "Error messages placed beside the field, not at the top; notifications that use motion sparingly.",
    apply: [
      "Put feedback where the person’s eyes already are.",
      "Reserve motion and strong colour for what truly matters.",
      "Don’t style real content like an advert.",
    ],
    mistakes: [
      "Using animation everywhere, so nothing stands out.",
      "Putting key information in a right-hand column that looks like an ad slot.",
    ],
  },
  {
    name: "Perception and Gestalt",
    short: "Before anyone reads a word, layout has already told them what belongs together.",
    what: "Gestalt principles describe how we organise what we see into groups and shapes: proximity, similarity, closure, continuity, common region and figure–ground.",
    why: "Grouping is automatic. If the visual grouping doesn’t match the real structure, people misread forms, tables and menus.",
    research:
      "Gestalt psychology (Wertheimer, 1923; Koffka; Köhler). Common region was added later (Palmer, 1992).",
    seen: "Cards that group related details, form labels placed close to their fields, dividers in menus.",
    apply: [
      "Put related items closer together than unrelated ones.",
      "Make things that behave the same look the same.",
      "Use containers (cards, panels) to show what belongs together.",
    ],
    mistakes: [
      "Equal spacing everywhere, which removes all grouping.",
      "A label that sits closer to the wrong field.",
    ],
  },
  {
    name: "Mental models",
    short: "People predict how a product works from what they already know.",
    what: "A person’s internal explanation of how something works. It is built from past experience — mostly with other products — and is often simpler than reality.",
    why: "When the product’s behaviour matches the model, it feels obvious. When it doesn’t, people make confident mistakes.",
    research:
      "Popularised in design by Don Norman (The Design of Everyday Things, 1988; revised 2013), drawing on Johnson-Laird’s work on mental models (1983).",
    seen: "A shopping cart, a trash can you can restore from, folders for files.",
    apply: [
      "Research what people expect before inventing new behaviour.",
      "Make the system’s state visible so people can correct their model.",
      "Use metaphors only if they hold up all the way through.",
    ],
    mistakes: [
      "Assuming users share the engineering model of the system.",
      "Changing a well-learned behaviour without warning.",
    ],
  },
  {
    name: "Decision-making",
    short:
      "People rarely weigh every option. They use shortcuts — and design shapes which shortcut wins.",
    what: "How people choose between options. Most everyday choices use fast, intuitive shortcuts (heuristics) rather than careful comparison.",
    why: "Defaults, ordering and the number of options change what people choose, so every one of those is a design decision with consequences.",
    research:
      "Kahneman & Tversky’s heuristics-and-biases research; the default effect (Johnson & Goldstein, 2003). Evidence for “choice overload” is mixed (Scheibehenne et al., 2010).",
    seen: "Recommended plans, pre-selected shipping options, comparison tables.",
    apply: [
      "Choose defaults that serve the user, because most people keep them.",
      "Make differences between options easy to compare.",
      "Recommend when you can justify it — and say why.",
    ],
    mistakes: [
      "Pre-ticking add-ons the user didn’t ask for (a deceptive pattern).",
      "Assuming fewer options is always better — it depends on the task.",
    ],
  },
  {
    name: "Motivation",
    short: "People act when they want to, can, and are prompted at the right moment.",
    what: "What gets people to start and keep going. Self-determination theory names three needs: autonomy, competence and relatedness. The Fogg Behavior Model says behaviour happens when motivation, ability and a prompt meet.",
    why: "If a task is hard, motivation has to be high. Making it easier is usually more reliable than trying to raise motivation.",
    research:
      "Self-determination theory (Deci & Ryan, 1985, 2000); Fogg Behavior Model (Fogg, 2009).",
    seen: "Streaks and progress in learning apps, onboarding that delivers value in the first minute.",
    apply: [
      "Reduce effort before adding incentives.",
      "Show progress and competence growing.",
      "Prompt when people are able to act, not at random.",
    ],
    mistakes: [
      "Adding points and badges to a task nobody wants to do.",
      "Guilt-driven prompts that erode trust.",
    ],
  },
  {
    name: "Emotional design",
    short: "How a product feels changes how well it seems to work.",
    what: "Design that considers emotional response at three levels: visceral (first impression), behavioural (the experience of use) and reflective (what it means to me afterwards).",
    why: "Positive feelings make people more tolerant of small problems and more likely to return. Frustration does the opposite.",
    research:
      "Norman, Emotional Design (2004). The aesthetic-usability effect (Kurosu & Kashimura, 1995): attractive designs are perceived as easier to use.",
    seen: "A small celebration after finishing a hard task, friendly empty states, calm error messages.",
    apply: [
      "Get the behavioural level right first — delight can’t rescue a broken flow.",
      "Mark meaningful moments, not every click.",
      "Write error messages that are calm and helpful.",
    ],
    mistakes: [
      "Letting a beautiful prototype hide usability problems in testing.",
      "Jokes in error messages when someone has just lost work.",
    ],
  },
  {
    name: "Human factors and error",
    short: "Errors are usually a design problem, not a user problem.",
    what: "The study of how people interact with systems, including how errors happen. A slip is doing the wrong thing by accident; a mistake is doing the wrong thing because of a wrong plan.",
    why: "Different errors need different fixes: slips need constraints and spacing; mistakes need clearer models and feedback.",
    research:
      "Norman’s slips (1981); Reason, Human Error (1990). Human factors grew from aviation and industrial safety research.",
    seen: "“Undo send”, confirm-by-typing for destructive actions, distinct shapes for different controls.",
    apply: [
      "Separate and differentiate destructive actions.",
      "Provide undo wherever you can.",
      "Make system state obvious so people form the right plan.",
    ],
    mistakes: [
      "Blaming “user error” instead of redesigning.",
      "Putting Delete right beside Save in the same style.",
    ],
  },
  {
    name: "Cognitive biases",
    short: "Predictable shortcuts in judgement — powerful, and easy to misuse.",
    what: "Systematic patterns in how people judge and decide: anchoring, framing, social proof, loss aversion and many more.",
    why: "They influence choices whether or not designers intend it. Knowing them helps you avoid accidental pressure — and recognise deceptive patterns.",
    research:
      "Tversky & Kahneman on anchoring (1974) and framing (1981); prospect theory and loss aversion (Kahneman & Tversky, 1979); Cialdini on social proof (1984).",
    seen: "“Most popular” plan labels, reviews and ratings, original-price strike-throughs.",
    apply: [
      "Use honest anchors and real social proof.",
      "Frame information so it is easy to understand, not to pressure.",
      "Test whether a design helps people choose well, not just choose more.",
    ],
    mistakes: [
      "Fake scarcity (“Only 1 left!”) and countdown timers that reset.",
      "Confirmshaming: “No thanks, I don’t like saving money.”",
    ],
  },
];
