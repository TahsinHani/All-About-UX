// Four full-screen statements. CSS position: sticky pins them; GSAP only adds the motion,
// so without it (reduced motion, small screens) they are simply four stacked sections.
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { GLYPH_IMAGES } from "../assets/elements/index";
import { ELEMENTS, ELEMENT_ORDER, ELEMENT_STATEMENTS } from "../data/elements";
import { MOTION_OK } from "./motion";

export function Statements() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    media.add(`${MOTION_OK} and (min-width: 721px)`, () => {
      root.current.querySelectorAll(".v2-slide").forEach((slide) => {
        const q = gsap.utils.selector(slide);
        gsap.fromTo(
          q(".v2-ghost"),
          { yPercent: 22, rotate: -14 },
          {
            yPercent: -12,
            rotate: 8,
            ease: "none",
            scrollTrigger: { trigger: slide, start: "top bottom", end: "+=200%", scrub: true },
          },
        );
        gsap.from(q(".v2-slide-in > *"), {
          y: 90,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: slide, start: "top 85%", end: "top top", scrub: true },
        });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="v2-slides">
      {ELEMENT_ORDER.map((id) => (
        <section className="v2-slide" data-element={id} key={id} aria-labelledby={`slide-${id}`}>
          <img className="v2-ghost" src={GLYPH_IMAGES[id]} alt="" aria-hidden="true" />
          <div className="wrap v2-slide-in">
            <h2 id={`slide-${id}`}>{ELEMENT_STATEMENTS[id]}</h2>
            <p>
              {ELEMENTS[id].name} · {ELEMENTS[id].discipline}
            </p>
          </div>
        </section>
      ))}
    </div>
  );
}
