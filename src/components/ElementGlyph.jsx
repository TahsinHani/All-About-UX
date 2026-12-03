import { GLYPH_IMAGES } from "../assets/elements/index";

export function ElementGlyph({ id, size = 32, title }) {
  if (id !== "earth")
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
  const strokeProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role={title ? "img" : undefined}
      aria-hidden={!title || undefined}
      aria-label={title}
      style={{
        flex: "none",
      }}
    >
      <circle cx="24" cy="24" r="21" {...strokeProps} strokeWidth={1.4} opacity={0.55} />
      <path d="M24 3v42M3 24h42" {...strokeProps} opacity={0.6} />
      <circle cx="24" cy="24" r="9" {...strokeProps} />
      <circle cx="24" cy="24" r="2.4" fill="currentColor" />
    </svg>
  );
}
