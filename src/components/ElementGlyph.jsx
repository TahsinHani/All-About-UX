import { GLYPH_IMAGES } from "../assets/elements/index";

/** Element image. Earth has no glyph, so it renders nothing. */
export function ElementGlyph({ id, size = 32, title }) {
  if (id === "earth") return null;
  return (
    <img
      src={GLYPH_IMAGES[id]}
      width={size}
      height={size}
      alt={title ?? ""}
      aria-hidden={!title || undefined}
      className="glyph"
      decoding="async"
      draggable={false}
      style={{
        flex: "none",
        objectFit: "contain",
      }}
    />
  );
}
