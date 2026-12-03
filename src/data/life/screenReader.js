// Screen Reader Perspective: the same card built twice, and what a screen reader says
// as you move through it item by item. Announcements are simplified: real screen readers
// differ in wording and verbosity.
export const SR_VERSIONS = {
  soup: {
    name: "Built with <div>s",
    summary:
      "Looks identical, but has no structure. Some parts say too little; one says nothing at all.",
    steps: [
      {
        part: "heading",
        code: '<div class="title">Summer Sale</div>',
        say: "Summer Sale",
        note: "Styled to look like a heading, but announced as plain text. People who jump between headings will never land here.",
      },
      {
        part: "image",
        code: '<img src="sale-banner-final-v2.png">',
        say: "sale-banner-final-v2.png, image",
        note: "No alt attribute, so many screen readers fall back to the file name.",
      },
      {
        part: "text",
        code: "<div>Up to 40% off outdoor gear until Sunday.</div>",
        say: "Up to 40% off outdoor gear until Sunday.",
        note: "Plain text is fine as plain text.",
      },
      {
        part: "list",
        code: "<div>✓ Free delivery</div>\n<div>✓ 30-day returns</div>",
        say: "check mark Free delivery. check mark 30-day returns.",
        note: "No list, so no count — and the decorative tick characters are read aloud.",
      },
      {
        part: "more",
        code: '<span class="link" onclick="…">Read more</span>',
        say: "Read more",
        note: "Not announced as a link, and Tab skips it. Even if found, “Read more” doesn’t say about what.",
      },
      {
        part: "save",
        code: '<div class="icon-heart" onclick="…"></div>',
        say: "",
        note: "Silence. An icon drawn with CSS has no name, no role and no state, so the screen reader skips it entirely.",
      },
    ],
  },
  semantic: {
    name: "Built with semantic HTML",
    summary:
      "The same card, built with the right elements. Every part says what it is and what it does.",
    steps: [
      {
        part: "heading",
        code: "<h2>Summer Sale</h2>",
        say: "Summer Sale, heading, level 2",
        note: "A real heading: it appears in the headings list, and its level shows its place in the page.",
      },
      {
        part: "image",
        code: '<img src="…" alt="Two hikers on a ridge at sunset">',
        say: "Two hikers on a ridge at sunset, image",
        note: "The alt text says what the picture shows, briefly.",
      },
      {
        part: "text",
        code: "<p>Up to 40% off outdoor gear until Sunday.</p>",
        say: "Up to 40% off outdoor gear until Sunday.",
        note: "Same as before — text was never the problem.",
      },
      {
        part: "list",
        code: '<ul class="ticks">\n  <li>Free delivery</li>\n  <li>30-day returns</li>\n</ul>',
        say: "List, 2 items. Free delivery. 30-day returns. End of list.",
        note: "A real list announces its size, so people know how much is coming. The ticks are CSS, so they stay silent.",
      },
      {
        part: "more",
        code: '<a href="/sale">Read more<span class="visually-hidden"> about the Summer Sale</span></a>',
        say: "Read more about the Summer Sale, link",
        note: "A real link: focusable, announced as a link, and its name makes sense on its own.",
      },
      {
        part: "save",
        code: '<button aria-pressed="false" aria-label="Save to wishlist">♡</button>',
        say: "Save to wishlist, toggle button, not pressed",
        note: "Name, role and state — everything someone needs to use it.",
      },
    ],
  },
};
