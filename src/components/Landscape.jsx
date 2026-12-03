export function Landscape({ id }) {
  switch (id) {
    case "air":
      return <AirLandscape />;
    case "water":
      return <WaterLandscape />;
    case "fire":
      return <FireLandscape />;
    case "life":
      return <LifeLandscape />;
  }
}

function AirLandscape() {
  return (
    <g>
      <g className="drift">
        <path d="M-70 0h90l-12 14-18 28-14 22-12-30-20-18Z" fill="#1d3e36" />
        <path d="M-28 64-40 34-70 0h48Z" fill="#142c26" />
        <path d="M-70 0h90" stroke="#9fdcc8" strokeWidth="3" strokeLinecap="round" />
        <path d="M-56 -2c4-14 10-18 16-18s10 6 12 18" fill="#2d6656" />
        <path d="M-6 -2v-24l8-8 8 8v24" fill="#d6f2e8" opacity=".9" />
        <path d="M2 -34v-10" stroke="#d6f2e8" strokeWidth="2" />
      </g>
      <g className="drift d2">
        <path d="M44 -42h46l-8 10-12 18-8-18Z" fill="#1d3e36" />
        <path d="M44 -42h46" stroke="#9fdcc8" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M52 -44c2-8 6-10 10-10s7 4 8 10" fill="#2d6656" />
      </g>
      <g fill="#ece5d3" opacity=".85">
        <path
          d="M-104 -46a14 14 0 0 1 24-10a18 18 0 0 1 32 6a11 11 0 0 1 0 22h-52a10 10 0 0 1-4-18Z"
          opacity=".55"
        />
        <path
          d="M20 -78a10 10 0 0 1 18-6a13 13 0 0 1 24 4a8 8 0 0 1 0 16h-38a8 8 0 0 1-4-14Z"
          opacity=".4"
        />
      </g>
      <g fill="none" stroke="#9fdcc8" strokeWidth="2" strokeLinecap="round" className="wind">
        <path d="M-110 30h60a8 8 0 1 0-8-8" />
        <path d="M30 22h70a10 10 0 1 1-10 10" />
        <path d="M-20 -60h36" opacity=".6" />
      </g>
    </g>
  );
}

function WaterLandscape() {
  return (
    <g>
      <path d="M-100 60V-30l26-30 34 6 18 24V60Z" fill="#16304a" />
      <path d="M-22 -30V60h-20V-40Z" fill="#0e2238" />
      <path
        d="M-100 -30l26-30 34 6 18 24"
        fill="none"
        stroke="#6cc0f5"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g
        className="fall"
        stroke="#cbe9fc"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="10 8"
      >
        <path d="M-30 -32V44" />
        <path d="M-24 -30V46" />
        <path d="M-36 -26V42" opacity=".6" />
      </g>
      <ellipse cx="-30" cy="52" rx="34" ry="9" fill="#1f6fae" />
      <path
        d="M-4 54c30 0 40-14 70-14s40 10 50 10"
        fill="none"
        stroke="#6cc0f5"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M-4 54c30 0 40-14 70-14s40 10 50 10"
        fill="none"
        stroke="#cbe9fc"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 10"
        className="flow"
      />
      <g fill="none" stroke="#6cc0f5" strokeWidth="1.6" strokeLinecap="round" opacity=".7">
        <path d="M30 -10q10-8 20 0t20 0t20 0" />
        <path d="M40 8q10-8 20 0t20 0" opacity=".6" />
      </g>
    </g>
  );
}

function FireLandscape() {
  return (
    <g>
      <defs>
        <radialGradient id="crater" cx="50%" cy="20%" r="60%">
          <stop offset="0" stopColor="#ffe0b8" />
          <stop offset=".4" stopColor="#ff7a45" />
          <stop offset="1" stopColor="#ff7a45" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy="-48" rx="56" ry="40" fill="url(#crater)" opacity=".55" className="glow" />
      <path d="M-96 62-26-44h40L96 62Z" fill="#3a1a12" />
      <path d="M14 -44 96 62H20L-2 -44Z" fill="#26100b" />
      <path
        d="M-96 62-26-44h40L96 62"
        fill="none"
        stroke="#ff7a45"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M-6 -42c-4 20 8 30 0 50s-14 30-8 54"
        fill="none"
        stroke="#ff9d6b"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M8 -40c6 16 0 28 10 44"
        fill="none"
        stroke="#ff7a45"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />
      <g transform="translate(46 30)">
        <path d="M-22 32V0h44v32" fill="#1a0b07" />
        <path d="M-26 0h52l-26-14Z" fill="#ff7a45" />
        <path d="M-14 32V8M0 32V8M14 32V8" stroke="#ffc59e" strokeWidth="3" />
      </g>
      <g fill="#ffc59e" className="embers">
        <circle cx="-10" cy="-60" r="2.5" />
        <circle cx="12" cy="-72" r="2" />
        <circle cx="0" cy="-86" r="1.6" />
        <circle cx="-20" cy="-80" r="1.4" />
      </g>
    </g>
  );
}

function LifeLandscape() {
  return (
    <g>
      <defs>
        <radialGradient id="aura" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#a3d977" stopOpacity=".7" />
          <stop offset="1" stopColor="#a3d977" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="-30" r="80" fill="url(#aura)" className="glow" />
      <g fill="none" stroke="#4f8a2b" strokeWidth="2.2" strokeLinecap="round">
        <path d="M0 50c-20 6-50 4-100 16" />
        <path d="M0 50c20 6 50 4 100 16" />
        <path d="M0 50c-8 10-20 16-40 22" />
        <path d="M0 50c8 10 20 16 40 22" />
      </g>
      <path d="M-8 52c2-24 4-46 0-64l8-6 8 6c-4 18-2 40 0 64Z" fill="#3a2e1f" />
      <path
        d="M0 -18c-12-8-22-10-34-24M0 -18c12-10 20-14 30-28"
        fill="none"
        stroke="#3a2e1f"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g fill="#a3d977">
        <circle cx="-34" cy="-46" r="24" opacity=".55" />
        <circle cx="30" cy="-50" r="26" opacity=".55" />
        <circle cx="0" cy="-68" r="30" opacity=".7" />
        <circle cx="-6" cy="-74" r="12" fill="#eef8dc" opacity=".8" />
      </g>
      <g fill="#eef8dc" className="motes">
        <circle cx="-60" cy="-20" r="2" />
        <circle cx="58" cy="-14" r="2.4" />
        <circle cx="40" cy="-96" r="1.8" />
        <circle cx="-44" cy="-96" r="1.6" />
        <circle cx="-70" cy="20" r="1.4" />
      </g>
    </g>
  );
}
