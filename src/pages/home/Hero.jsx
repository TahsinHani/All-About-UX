import { ElementGlyph } from "../../components/ElementGlyph";
import { Link } from "../../components/Link";
import { ScrollLink } from "../../components/ScrollLink";
import { ELEMENTS, ELEMENT_ORDER } from "../../data/elements";
import { Arrow } from "../../components/ui";

export function Hero() {
  return (
    <section className="opening" aria-labelledby="hero-h">
      <svg
        className="opening-art"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="limb" cx="50%" cy="0%" r="70%">
            <stop offset="0" stopColor="#26362e" />
            <stop offset="1" stopColor="#0c110f" />
          </radialGradient>
          <linearGradient id="rim" x1="0" x2="1">
            <stop offset="0" stopColor="#9fdcc8" />
            <stop offset=".33" stopColor="#6cc0f5" />
            <stop offset=".66" stopColor="#ff7a45" />
            <stop offset="1" stopColor="#a3d977" />
          </linearGradient>
          <filter id="haze">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <g fill="#ece5d3">
          {Array.from(
            {
              length: 70,
            },
            (_, i) => {
              const cx = (i * 197) % 1440;
              const cy = (i * 113) % 560;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={i % 7 == 0 ? 1.6 : 0.9}
                  opacity={0.2 + (i % 5) * 0.12}
                  className={i % 6 == 0 ? "twinkle" : undefined}
                  style={{
                    animationDelay: `${(i % 9) * 0.6}s`,
                  }}
                />
              );
            },
          )}
        </g>
        <g fill="none" stroke="#9fdcc8" strokeWidth="2" strokeLinecap="round" className="stream">
          <path d="M-40 180C200 170 300 260 420 330s200 200 300 300" opacity=".55" />
          <path d="M-40 230C160 240 260 300 380 380s180 180 260 270" opacity=".3" />
          <path d="M120 150h120a16 16 0 1 0-16-16" opacity=".6" />
        </g>
        <g fill="none" stroke="#6cc0f5" strokeLinecap="round" className="stream s2">
          <path
            d="M-40 520c120-30 200 20 300 0s180-40 280 20 120 160 160 220"
            strokeWidth="3"
            opacity=".6"
          />
          <path
            d="M-40 548c120-30 200 20 300 0s180-40 280 20 120 160 160 220"
            strokeWidth="1.5"
            opacity=".35"
          />
        </g>
        <g fill="#ff7a45">
          {Array.from(
            {
              length: 16,
            },
            (_, i) => (
              <circle
                key={i}
                cx={1e3 + ((i * 53) % 300)}
                cy={560 + ((i * 37) % 200)}
                r={1.5 + (i % 3)}
                className="ember"
                style={{
                  animationDelay: `${(i % 8) * 0.7}s`,
                }}
                opacity=".8"
              />
            ),
          )}
        </g>
        <path
          d="M1480 500c-140 40-200 120-280 200s-160 140-200 200"
          fill="none"
          stroke="#ff7a45"
          strokeWidth="2.5"
          opacity=".45"
          className="stream s3"
        />
        <g
          fill="none"
          stroke="#a3d977"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="stream s4"
        >
          <path d="M1480 140C1260 160 1120 260 1010 360S860 560 800 640" opacity=".5" />
          <path d="M1400 80C1200 160 1080 300 990 420" opacity=".3" />
        </g>
        <g fill="#eef8dc">
          {[
            [1200, 220],
            [1100, 300],
            [1300, 180],
            [1050, 400],
            [1160, 120],
          ].map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="2.2"
              className="twinkle"
              style={{
                animationDelay: `${index * 0.8}s`,
              }}
            />
          ))}
        </g>
        <ellipse
          cx="720"
          cy="1560"
          rx="1020"
          ry="820"
          fill="url(#rim)"
          opacity=".5"
          filter="url(#haze)"
        />
        <ellipse cx="720" cy="1566" rx="1000" ry="800" fill="url(#limb)" />
        <ellipse
          cx="720"
          cy="1566"
          rx="1000"
          ry="800"
          fill="none"
          stroke="url(#rim)"
          strokeWidth="2.5"
        />
        <g fill="none" stroke="#34483d">
          <ellipse cx="720" cy="1566" rx="760" ry="700" />
          <ellipse cx="720" cy="1566" rx="480" ry="740" />
          <ellipse cx="720" cy="1566" rx="180" ry="790" />
        </g>
      </svg>
      <div className="wrap opening-in">
        <p className="eyebrow">
          <ElementGlyph id="earth" size={26} />
          {" All About UX"}
        </p>
        <h1 id="hero-h">
          Four Elements.
          <br />
          One Experience.
        </h1>
        <p className="lede">
          Explore the forces that shape how humans experience the digital world.
        </p>
        <div className="cta-row">
          <ScrollLink
            target="atlas"
            className="btn"
            style={{
              "--b": "var(--balance)",
            }}
          >
            {"Explore the Earth "}
            <Arrow>↓</Arrow>
          </ScrollLink>
          <Link to="air" className="btn ghost">
            Begin in Air
          </Link>
        </div>
        <ul className="element-strip" aria-label="The four elements">
          {ELEMENT_ORDER.map((id) => (
            <li key={id} data-element={id}>
              <ElementGlyph id={id} size={32} />
              <b>{ELEMENTS[id].discipline}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
