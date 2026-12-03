export function ForgeArt() {
  return (
    <svg
      className="t-art"
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="fg-heat" cx="70%" cy="70%" r="55%">
          <stop offset="0" stopColor="#ff7a45" stopOpacity=".55" />
          <stop offset=".5" stopColor="#c2401c" stopOpacity=".18" />
          <stop offset="1" stopColor="#140906" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fg-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9bf" />
          <stop offset="1" stopColor="#ff8b59" />
        </linearGradient>
      </defs>
      <rect width="1200" height="640" fill="url(#fg-heat)" />
      <path d="M560 640 760 300h70l180 340Z" fill="#26100b" />
      <path d="M760 300h70l-20 30h-30Z" fill="#ff7a45" opacity=".8" />
      <path d="M690 640 900 380l130 260Z" fill="#1c0c08" />
      <g transform="translate(860 520)">
        <path d="M-150 -40h300l-40 40H-90l-60-20Z" fill="#2c1a15" />
        <path d="M-150 -40h300" stroke="#ff9d6b" strokeWidth="3" />
        <path d="M-60 0h120l20 70H-80Z" fill="#1d110d" />
        <path d="M-110 70h220v20h-220Z" fill="#2c1a15" />
        <g transform="translate(0 -52) skewX(-14)">
          <rect
            x="-96"
            y="-82"
            width="192"
            height="80"
            rx="6"
            fill="url(#fg-screen)"
            className="fg-hot"
          />
          <rect x="-84" y="-72" width="80" height="8" rx="4" fill="#7a2410" />
          <rect x="-84" y="-56" width="168" height="10" rx="3" fill="#fff" opacity=".7" />
          <rect x="-84" y="-40" width="168" height="10" rx="3" fill="#fff" opacity=".7" />
          <rect x="24" y="-24" width="60" height="14" rx="7" fill="#7a2410" />
          <path d="M-30 -48l14 22" stroke="#7a2410" strokeWidth="2" />
        </g>
      </g>
      <g fill="#ffd2a6">
        {Array.from(
          {
            length: 22,
          },
          (_, i) => (
            <circle
              key={i}
              cx={820 + ((i * 41) % 120)}
              cy={430}
              r={1.4 + (i % 3) * 0.8}
              className="spark"
              style={{
                "--dx": `${((i * 37) % 160) - 80}px`,
                "--dy": `${-120 - ((i * 53) % 200)}px`,
                animationDelay: `${(i % 11) * 0.25}s`,
              }}
            />
          ),
        )}
      </g>
    </svg>
  );
}
