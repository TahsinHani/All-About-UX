import { useId } from "react";

const QUADRANT_COLORS = {
  air: ["#9fdcc8", "#2c6e5d"],
  water: ["#6cc0f5", "#164f80"],
  fire: ["#ff7a45", "#7a2410"],
  life: ["#a3d977", "#3d6a22"],
};

const QUADRANT_ORIGINS = {
  air: [0, 0],
  water: [200, 0],
  fire: [200, 200],
  life: [0, 200],
};

function quadrantPatternPaths(element, x, y) {
  const paths = [];
  if (element === "air")
    for (let row = 0; row < 9; row++) {
      const rowY = y + 30 + row * 20;
      const rowX = x + 20 + (row % 3) * 18;
      paths.push(`M${rowX} ${rowY}h${90 + (row % 2) * 30}a8 8 0 1 0 -8 -8`);
    }
  else if (element === "water")
    for (let row = 0; row < 10; row++) {
      let wave = `M${x} ${y + 24 + row * 18}`;
      for (let step = 0; step < 200; step += 40) wave += " q10 -9 20 0 t20 0";
      paths.push(wave);
    }
  else if (element === "fire")
    for (let row = 0; row < 7; row++) {
      const peak = (row % 3) * 4;
      let zigzag = `M${x} ${y + 40 + row * 24}`;
      for (let step = 0; step < 200; step += 26) zigzag += ` l13 ${-10 - peak} l13 ${10 + peak}`;
      paths.push(zigzag);
    }
  else
    for (let root = 0; root < 8; root++) {
      const angle = Math.PI / 2 + (root / 7) * (Math.PI / 2);
      const endX = 200 + Math.cos(angle) * 190;
      const endY = 200 + Math.sin(angle) * 190;
      const ctrlX = 200 + Math.cos(angle + 0.35) * 100;
      const ctrlY = 200 + Math.sin(angle + 0.35) * 100;
      paths.push(
        `M200 200Q${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`,
      );
    }
  return paths;
}

const QUADRANT_STARS = {
  air: [
    [90, 70],
    [130, 120],
    [60, 150],
  ],
  water: [
    [280, 80],
    [330, 140],
    [250, 160],
  ],
  fire: [
    [260, 260],
    [320, 300],
    [280, 340],
    [240, 300],
  ],
  life: [
    [90, 300],
    [130, 340],
    [70, 250],
    [150, 270],
  ],
};

export function EarthGlobe({ balance, highlight, label, className, orbit = true }) {
  const uid = useId().replace(/:/g, "");
  const quadrants = ["air", "water", "fire", "life"];
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={!label || undefined}
    >
      <defs>
        <clipPath id={`c${uid}`}>
          <circle cx="200" cy="200" r="160" />
        </clipPath>
        <radialGradient id={`atm${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="78%" stopColor="#d9c27a" stopOpacity="0" />
          <stop offset="86%" stopColor="#d9c27a" stopOpacity=".22" />
          <stop offset="100%" stopColor="#d9c27a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`shade${uid}`} cx="36%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff" stopOpacity=".16" />
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity=".6" />
        </radialGradient>
        {quadrants.map((quadrant) => {
          const [originX, originY] = QUADRANT_ORIGINS[quadrant];
          return (
            <radialGradient
              key={quadrant}
              id={`g${quadrant}${uid}`}
              gradientUnits="userSpaceOnUse"
              cx={originX === 0 ? 120 : 280}
              cy={originY === 0 ? 120 : 280}
              r="170"
            >
              <stop offset="0%" stopColor={QUADRANT_COLORS[quadrant][0]} />
              <stop offset="100%" stopColor={QUADRANT_COLORS[quadrant][1]} />
            </radialGradient>
          );
        })}
      </defs>
      <circle cx="200" cy="200" r="196" fill={`url(#atm${uid})`} />
      <circle cx="200" cy="200" r="161" fill="#0a0f0d" />
      <g clipPath={`url(#c${uid})`}>
        {quadrants.map((quadrant) => {
          const [originX, originY] = QUADRANT_ORIGINS[quadrant];
          const level = Math.max(0, Math.min(1, balance[quadrant]));
          const fillOpacity = 0.38 + level * 0.62;
          return (
            <g
              key={quadrant}
              className="q"
              style={{
                opacity: highlight && highlight !== quadrant ? 0.35 : 1,
                transition: "opacity 320ms",
              }}
            >
              <rect
                x={originX}
                y={originY}
                width="200"
                height="200"
                fill={`url(#g${quadrant}${uid})`}
                opacity={fillOpacity}
              />
              <rect
                x={originX}
                y={originY}
                width="200"
                height="200"
                fill="#58605c"
                opacity={(1 - level) * 0.4}
                style={{
                  mixBlendMode: "saturation",
                }}
              />
              <g
                fill="none"
                stroke={QUADRANT_COLORS[quadrant][0]}
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity={0.25 + level * 0.55}
              >
                {quadrantPatternPaths(quadrant, originX, originY).map((item, index) => (
                  <path key={index} d={item} />
                ))}
              </g>
              {QUADRANT_STARS[quadrant].map(([starX, starY], index) => (
                <circle
                  key={index}
                  cx={starX}
                  cy={starY}
                  r={2.5 + (index % 2)}
                  fill="#fff"
                  opacity={level > index / QUADRANT_STARS[quadrant].length ? 0.85 : 0.1}
                />
              ))}
            </g>
          );
        })}
        <path d="M200 40V360M40 200H360" stroke="#ece5d3" strokeOpacity=".35" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="160" fill={`url(#shade${uid})`} />
      </g>
      <circle cx="200" cy="200" r="46" fill="#0c110f" stroke="#d9c27a" strokeWidth="2" />
      <circle
        cx="200"
        cy="200"
        r="54"
        fill="none"
        stroke="#d9c27a"
        strokeOpacity=".35"
        strokeDasharray="2 6"
      />
      <circle cx="200" cy="184" r="9" fill="#ece5d3" />
      <path d="M180 222c2-16 10-24 20-24s18 8 20 24" fill="#ece5d3" />
      <circle
        cx="200"
        cy="200"
        r="160"
        fill="none"
        stroke="#ece5d3"
        strokeOpacity=".5"
        strokeWidth="1.5"
      />
      {orbit && (
        <ellipse
          cx="200"
          cy="200"
          rx="188"
          ry="54"
          fill="none"
          stroke="#d9c27a"
          strokeOpacity=".35"
          transform="rotate(-18 200 200)"
        />
      )}
    </svg>
  );
}
