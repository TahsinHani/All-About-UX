import { ELEMENT_COLORS } from "../../data/elements";
import { Landscape } from "../Landscape";

/**
 * Decorative hero background for a territory page: a glow in the element's colour,
 * the element's landscape drawn large on the right, and slowly drifting particles.
 * Pass `children` to draw something other than the landscape (used by Earth).
 */
export function TerritoryArt({ element, children }) {
  const color = ELEMENT_COLORS[element] ?? "#d9c27a";
  const glowId = `t-glow-${element}`;
  return (
    <svg
      className="t-art"
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="74%" cy="58%" r="55%">
          <stop offset="0" stopColor={color} stopOpacity=".32" />
          <stop offset=".55" stopColor={color} stopOpacity=".07" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="640" fill={`url(#${glowId})`} />
      <g fill="none" stroke={color} strokeOpacity=".14">
        <ellipse cx="880" cy="380" rx="340" ry="200" />
        <ellipse cx="880" cy="380" rx="230" ry="135" />
      </g>
      {children ?? (
        <g transform="translate(880 360) scale(2.1)">
          <Landscape id={element} />
        </g>
      )}
      <g fill={color}>
        {Array.from({ length: 26 }, (_, i) => (
          <circle
            key={i}
            cx={560 + ((i * 97) % 620)}
            cy={60 + ((i * 61) % 520)}
            r={1.2 + (i % 3) * 0.9}
            opacity={0.25 + (i % 4) * 0.15}
            className="t-particle"
            style={{
              "--dx": `${((i * 29) % 40) - 20}px`,
              "--dy": `${((i * 17) % 40) - 20}px`,
              animationDelay: `${(i % 9) * 0.7}s`,
            }}
          />
        ))}
      </g>
    </svg>
  );
}
