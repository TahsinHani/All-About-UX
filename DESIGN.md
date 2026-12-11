---
name: UX Playground
description: An explorable atlas of UX, mapped as elemental territories on dark ground.
colors:
  deep-soil: "#0c110f"
  moss-shade: "#121a16"
  forest-floor: "#1a2620"
  lichen-track: "#26362e"
  contour-line: "#34483d"
  parchment: "#ece5d3"
  parchment-dim: "#b9b4a3"
  parchment-mute: "#8f8c7e"
  atlas-gold: "#d9c27a"
  atlas-gold-deep: "#8a7637"
  wind-mint: "#9fdcc8"
  wind-mint-deep: "#2f7f6b"
  river-blue: "#6cc0f5"
  river-blue-deep: "#1f6fae"
  ember-orange: "#ff7a45"
  ember-orange-deep: "#c2401c"
  leaf-green: "#a3d977"
  leaf-green-deep: "#4f8a2b"
  correct-green: "#6fd39a"
  wrong-coral: "#ff8b8b"
typography:
  display:
    fontFamily: "Sora, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.6rem + 5vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Sora, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Sora, Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 1vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
  subtitle:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
  body:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  caption:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
  pill: "999px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
components:
  button-primary:
    backgroundColor: "{colors.atlas-gold}"
    textColor: "{colors.deep-soil}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "48px"
  button-ghost:
    textColor: "{colors.parchment}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "48px"
  button-quiet:
    textColor: "{colors.atlas-gold}"
    rounded: "{rounded.pill}"
    padding: "12px 8px"
    height: "48px"
  choice:
    backgroundColor: "{colors.forest-floor}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
    height: "56px"
  panel:
    backgroundColor: "{colors.moss-shade}"
    rounded: "{rounded.lg}"
    padding: "clamp(20px, 3vw, 36px)"
  input:
    textColor: "{colors.parchment}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
    height: "48px"
  nav-link:
    textColor: "{colors.parchment-dim}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 8px"
    height: "48px"
---

# Design System: UX Playground

## Overview

**Creative North Star: "The Elemental Atlas"**

The site is an atlas a visitor explores. Dark, earthy ground carries parchment text, and each
territory is marked by one element accent: Air, Water, Fire, Life, with gold for Earth, where they
meet. Moving between territories changes the tint of the ground and the accent, while type, shape
and controls stay the same, so it reads as one map rather than five sites.

Depth is flat and tonal. Controls are rounded and inviting, because every concept asks the visitor
to try something. The dark theme is the base; a light theme re-points the same roles
(`src/styles/theme-light.css`). Exact token values live in `src/styles/tokens.css`.

The site should never drift into a generic SaaS landing page, dry documentation or childish
gamification.

**Key Characteristics:**

- One system, tinted per element.
- Sora headings over a Figtree body.
- Flat surfaces separated by tone and 1px lines.
- Pill controls with 48px targets.
- Practical tasks with feedback, not pages of text alone.

## Colors

Natural materials: soil and parchment for structure, one elemental hue for identity.

### Primary

- **Atlas Gold** (`atlas-gold`, `--balance`): the default accent, used by Earth, Home and Balance.

### Secondary: element accents

Each replaces `--accent` inside its `data-element` subtree.

- **Wind Mint** (`wind-mint`): Air, UX psychology.
- **River Blue** (`river-blue`): Water, UX laws.
- **Ember Orange** (`ember-orange`): Fire, usability heuristics.
- **Leaf Green** (`leaf-green`): Life, accessibility.

The `-deep` variants are the paired `--accent-deep` values.

### Tertiary: feedback

- **Correct Green** (`correct-green`) and **Wrong Coral** (`wrong-coral`): answer states. These are
  literal values in the CSS, not tokens yet.

### Neutral

- **Deep Soil** (`deep-soil`): page background, and text on accent fills.
- **Moss Shade** (`moss-shade`): panels.
- **Forest Floor** (`forest-floor`): choices and raised fills.
- **Lichen Track** (`lichen-track`): meter tracks.
- **Contour Line** (`contour-line`): borders and dividers.
- **Parchment** (`parchment`): primary text, focus ring, toast fill.
- **Parchment Dim** (`parchment-dim`): ledes and secondary text.
- **Parchment Mute** (`parchment-mute`): evidence notes and captions.

Territory pages override the surface neutrals with element-tinted ones (`src/styles/territory.css`).

### Named Rules

**The One Element Rule.** A territory uses its own accent. Several accents appear together only
where the elements are being compared or combined.

**The Mute Floor Rule.** Parchment Mute stays off Lichen Track: that pair measures 3.77:1.

## Typography

**Display Font:** Sora (with Figtree)
**Body Font:** Figtree (with system-ui)
**Mono:** system monospace, in exercises only

**Character:** a wide, geometric sans gives headings presence; a friendly, open sans keeps tasks and
explanations easy to read. Sora has no italic, so never slant it.

### Hierarchy

- **Display** (`display`): page h1.
- **Headline** (`headline`): section h2.
- **Title** (`title`): h3.
- **Subtitle** (`subtitle`): h4, in the body font.
- **Body** (`body`): running text, capped at 68ch (ledes 60ch).
- **Label** (`label`): kickers, field labels, small text.
- **Caption** (`caption`): tags and evidence notes.

Headings use `text-wrap: balance`. Territory heroes and the Heuristics Lab set their own smaller
heading sizes.

## Layout

Content is centred up to 1440px, with the whole app capped at 1920px and a side gutter of
`max(5vw, 16px)`. Full-width bands use `clamp(56px, 8vw, 120px)` of vertical padding. Spacing
follows the 4px-based `s-1` to `s-9` scale.

Territory pages share one order: hero, sticky section navigation, method and evidence note,
exercise sections, closing. The layout is desktop-first with `max-width` breakpoints: two-column
exercises stack at 900px, grids collapse at 860px, and at 720px the header becomes a menu button
and the section navigation stops sticking.

## Elevation & Depth

Flat and tonal. Layers are told apart by surface tone and 1px borders. Shadows respond to state or
mark something floating; resting cards have none. The sticky header is translucent with a 10px
backdrop blur.

### Shadow Vocabulary

- **Hover glow** (`box-shadow: 0 8px 28px -10px` in the button's colour): filled buttons on hover.
- **Float** (`box-shadow: 0 18px 40px -12px #000`): the toast.
- **Focus ring** (`--focus`): a 3px Deep Soil ring inside a 3px Parchment ring.

### Named Rules

**The Flat-At-Rest Rule.** In new work, add no resting shadow to a card or panel.

## Shapes

Rounded and soft: pills for buttons, navigation links, tags and status; 20px for panels; 12px for
answer choices; 6px for inputs and focus outlines. Borders are thin (1px on surfaces, 1.5px on
controls). Territory marks are the four element glyphs and the stroked Earth compass.

## Components

### Buttons

Rounded and inviting. Pill, at least 48px tall, weight 700.

- **Primary:** accent fill, Deep Soil text. Hover lifts 1px with a glow; any arrow slides 4px.
- **Ghost:** transparent with a faint Parchment outline that solidifies on hover.
- **Quiet:** accent-coloured text only.
- **Disabled:** 45% opacity, no movement.

### Answer choices

A grid of left-aligned buttons, at least 56px tall. Hover and pressed states take the accent;
right and wrong tint the fill and border. Feedback text accompanies the colour.

### Feedback

A tinted box with a 3px leading rule, in the accent, Correct Green or Wrong Coral.

### Cards / Containers

Panels: 20px corners, Moss Shade lightly mixed with the accent, 1px Contour Line border, no shadow.

### Inputs / Fields

Label above control; 1.5px border, 6px corners, 48px tall, 16px text. Focus turns the border to the
accent and shows the focus ring.

### Navigation

Sticky translucent header. Each link pairs an element glyph with discipline and element name; the
current territory gets an accent-tinted pill.

### Fragment status

A pill on each exercise section: dashed while open, solid accent once recovered.

### Sub-areas

The Heuristics Lab, UX Psychology Playground, UX Laws and WCAG Playground scope their own classes
(`hl-`, `ap-`, `lm-`, `wp-`) and have local rules. Fictional app specimens stay light on purpose.

## Do's and Don'ts

### Do:

- **Do** theme with `data-element` and use `--accent` and existing tokens.
- **Do** keep surfaces flat at rest.
- **Do** keep 48px targets and the visible focus ring.
- **Do** pair colour with text or shape for any state.
- **Do** offer reduced-motion behaviour for new animation.

### Don't:

- **Don't** make it look like a generic SaaS landing page.
- **Don't** let a page become dry documentation with nothing to do or explore.
- **Don't** use childish gamification.
- **Don't** add a new hex value where a token exists.
- **Don't** restyle Fire or the Heuristics Lab without the owner asking.
