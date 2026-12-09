// "One world. Four ways in." On wide screens the section stays pinned while scrolling moves four
// panels sideways around a fixed Earth orb. Otherwise the panels are simply stacked.
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { GLYPH_IMAGES } from "../assets/elements/index";
import { useProgress } from "../app/progress/useProgress";
import { EarthGlobe } from "../components/EarthGlobe";
import { Link } from "../components/Link";
import { Arrow } from "../components/ui";
import { ELEMENTS, ELEMENT_ORDER } from "../data/elements";
import { CONCEPTS } from "../data/knowledgeMap";

// Keep in step with the media query in v2.css.
const PINNED =
  "(min-width: 961px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
const LAST = ELEMENT_ORDER.length - 1;

export function Journey() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const { ratio } = useProgress();

  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    media.add(PINNED, () => {
      gsap.to(".v2-track", {
        x: () => -LAST * root.current.querySelector(".v2-view").clientWidth,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.round(self.progress * LAST)),
        },
      });
    });
    return () => media.revert();
  }, []);

  const goTo = (index) => {
    const section = root.current;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (index / LAST) * travel });
  };

  const lit = Object.fromEntries(ELEMENT_ORDER.map((id, i) => [id, i <= active ? 1 : 0]));

  return (
    <section ref={root} className="v2-journey" aria-labelledby="disc-h">
      <div className="v2-view">
        <header className="v2-journey-head">
          <h2 id="disc-h">One world. Four ways in.</h2>
        </header>
        <div className="v2-orb-earth">
          <EarthGlobe balance={lit} orbit={false} />
        </div>
        <ul className="v2-track">
          {ELEMENT_ORDER.map((id, i) => {
            const element = ELEMENTS[id];
            const explored = Math.round(ratio(id) * 100);
            return (
              <li
                className="v2-panel"
                data-element={id}
                key={id}
                // Tabbing into an off-screen panel scrolls it into view.
                onFocus={(event) => {
                  if (matchMedia(PINNED).matches && event.target.matches(":focus-visible")) goTo(i);
                }}
              >
                <span className="v2-word-ghost" aria-hidden="true">
                  {element.name}
                </span>
                <div className="v2-panel-main">
                  <img src={GLYPH_IMAGES[id]} width="88" height="88" alt="" />
                  <h3>
                    {element.name} <span>{element.discipline}</span>
                  </h3>
                  <p>{element.card.text}</p>
                  <Link to={id} className="btn" style={{ "--b": "var(--accent)" }}>
                    {`Enter ${element.name}`} <Arrow />
                  </Link>
                  {explored > 0 && <p className="v2-explored">{`${explored}% explored`}</p>}
                </div>
                <ul className="v2-ideas" aria-label={`Ideas in ${element.name}`}>
                  {CONCEPTS.filter((concept) => concept.el === id).map((concept) => (
                    <li key={concept.id}>{concept.name}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="v2-progress" role="group" aria-label="Territory panels">
          {ELEMENT_ORDER.map((id, i) => (
            <button
              type="button"
              key={id}
              data-element={id}
              aria-label={ELEMENTS[id].name}
              aria-current={active === i ? "step" : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
