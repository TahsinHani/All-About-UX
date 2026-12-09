// Oversized headline that slides in behind the four element icons, with scroll parallax.
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { GLYPH_IMAGES } from "../assets/elements/index";
import { Link } from "../components/Link";
import { ScrollLink } from "../components/ScrollLink";
import { Arrow } from "../components/ui";
import { ELEMENT_ORDER } from "../data/elements";
import { HeroArt } from "../pages/home/HeroArt";
import { MOTION_OK } from "./motion";

const LINES = ["Four Elements.", "One Experience."];

export function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    media.add(MOTION_OK, () => {
      gsap.from(".v2-word > span", {
        yPercent: 115,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.09,
      });
    });
    // Parallax only where there is room for it.
    media.add(`${MOTION_OK} and (min-width: 721px)`, () => {
      const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      root.current.querySelectorAll(".opening-art > *").forEach((layer, i) => {
        gsap.to(layer, { y: 60 + (i % 4) * 55, ease: "none", scrollTrigger: scrub });
      });
      root.current.querySelectorAll(".v2-orb").forEach((orb, i) => {
        gsap.to(orb, { y: -(90 + i * 45), ease: "none", scrollTrigger: scrub });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="opening v2-hero" aria-labelledby="hero-h">
      <HeroArt />
      <div className="wrap opening-in">
        <div className="v2-title">
          <h1 id="hero-h">
            {LINES.map((line) => (
              <span className="v2-line" key={line}>
                {line.split(" ").map((word) => (
                  <span className="v2-word" key={word}>
                    <span>{word}</span>{" "}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          {ELEMENT_ORDER.map((id) => (
            <span className={`v2-orb v2-orb-${id}`} key={id} aria-hidden="true">
              <img src={GLYPH_IMAGES[id]} alt="" width="160" height="160" draggable={false} />
            </span>
          ))}
        </div>
        <p className="lede">
          Explore the forces that shape how humans experience the digital world.
        </p>
        <div className="cta-row">
          <ScrollLink target="atlas" className="btn" style={{ "--b": "var(--balance)" }}>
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
