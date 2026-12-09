import { Logo } from "../../components/Logo";
import { Link } from "../../components/Link";
import { ScrollLink } from "../../components/ScrollLink";
import { Arrow } from "../../components/ui";
import { HeroArt } from "./HeroArt";

export function Hero() {
  return (
    <section className="opening" aria-labelledby="hero-h">
      <HeroArt />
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
