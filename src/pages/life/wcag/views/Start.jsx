import { START_STEPS } from "../../../../data/life/wcag/content";
import { Lvl, PageHead, Term, WLink } from "../components/ui";
import { useLearning } from "../state/wcagStore";
import { stepDone } from "../wcagData";

export function Start() {
  const learning = useLearning();
  return (
    <div className="wrap">
      <PageHead title="Start here">
        <p className="wp-lead">
          A short path for beginners. Each step takes about 3 to 5 minutes. You can stop at any time
          — your place is remembered.
        </p>
      </PageHead>
      <ol className="wp-path">
        {START_STEPS.map((step) => {
          const done = stepDone(step, learning);
          return (
            <li key={step.id} className={done ? "done" : undefined}>
              <div>
                <b>{step.title}</b>
                <br />
                <span className="wp-small wp-muted">
                  {step.meta}
                  {done ? " · done" : ""}
                </span>
              </div>
              <WLink className={`wp-btn ${done ? "sec" : ""}`} to={step.to}>
                {done ? "Revisit" : "Go"}
                <span className="vh">: {step.title}</span>
              </WLink>
            </li>
          );
        })}
      </ol>
      <div className="wp-prose wp-mt44">
        <h2 id="what">What is digital accessibility?</h2>
        <p>
          Accessibility means people with disabilities can perceive, understand, navigate and
          interact with websites and apps. That includes people who are blind or have low vision,
          are deaf or hard of hearing, have limited movement, or have cognitive or learning
          disabilities.
        </p>
        <p>
          It also helps everyone else: captions in a noisy café, high contrast in bright sun, a
          keyboard when your mouse breaks.
        </p>
        <h2 id="wcag" className="wp-mt32">
          What is WCAG?
        </h2>
        <p>
          <b>WCAG</b> (Web Content Accessibility Guidelines) is the international standard for web
          accessibility, published by the W3C. This site teaches version 2.2, published in October
          2023.
        </p>
        <p>WCAG is organised like a tree:</p>
        <ul>
          <li>
            <b>4 principles</b> — the big ideas (Perceivable, Operable, Understandable, Robust).
          </li>
          <li>
            <b>13 guidelines</b> — goals under each principle.
          </li>
          <li>
            <b>
              86 <Term term="success criterion">success criteria</Term>
            </b>{" "}
            — testable rules, each numbered like <span className="wp-mono">1.4.3</span>.
          </li>
        </ul>
        <h2 id="levels" className="wp-mt32">
          What do A, AA and AAA mean?
        </h2>
        <p>
          Each success criterion has a <Term term="conformance level">conformance level</Term>:
        </p>
        <ul>
          <li>
            <Lvl level="A" /> — the minimum. Without these, some people can’t use the content at
            all.
          </li>
          <li>
            <Lvl level="AA" /> — the usual target. Many laws and policies ask for level AA, which
            includes all level A criteria.
          </li>
          <li>
            <Lvl level="AAA" /> — enhanced. Not usually required for a whole website.
          </li>
        </ul>
      </div>
    </div>
  );
}
