import { Logo } from "../../components/Logo";
import { Link } from "../../components/Link";
import { ScrollLink } from "../../components/ScrollLink";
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
      </svg>
      <div className="wrap opening-in">
        <p className="eyebrow">
          <Logo height={64} />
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
      </div>
    </section>
  );
}
