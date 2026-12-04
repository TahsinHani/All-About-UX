import { PRINCIPLES } from "../../../../data/life/wcag/content";
import { useRouter } from "../../../../app/router/useRouter";
import { Lvl, MTag, MasteryBlock, PageHead, Term, WLink } from "../components/ui";
import { DECK_KEY, FLASHCARDS_KEY, newFlashcards } from "../games/sessions";
import { setKept, useLearning } from "../state/wcagStore";
import { CRITERIA, GUIDELINES, mstate, wcag } from "../wcagData";

export function Learn() {
  const learning = useLearning();
  const { go } = useRouter();

  // "Study X flashcards": the whole deck, filtered to that principle, starting a fresh session.
  const study = (prin) => {
    setKept(DECK_KEY, "all");
    setKept(FLASHCARDS_KEY, newFlashcards({ mode: "num", prin }, "all"));
    go(wcag("flashcards"));
  };

  return (
    <div className="wrap">
      <PageHead title="Learn the structure of WCAG 2.2">
        <p className="wp-lead">
          WCAG is organised like a tree: 4 <Term term="principle">principles</Term> → 13{" "}
          <Term term="guideline">guidelines</Term> → 86{" "}
          <Term term="success criterion">success criteria</Term>. Each criterion has a{" "}
          <Term term="conformance level">level</Term>: A, AA or AAA.
        </p>
        <p>
          Open a guideline to see its criteria. Tip: you don’t need to learn all 86 at once — start
          with the <WLink to="flashcards">12 essentials</WLink>.
        </p>
      </PageHead>
      <div className="wp-cols c3 wp-level-cards">
        <div className="wp-card">
          <Lvl level="A" />
          <p className="wp-mt8">
            <b>31 criteria.</b> The essentials. Without them, some people can’t use the content at
            all.
          </p>
        </div>
        <div className="wp-card">
          <Lvl level="AA" />
          <p className="wp-mt8">
            <b>24 criteria.</b> The usual target. Many laws and policies ask for level AA, which
            includes all of level A.
          </p>
        </div>
        <div className="wp-card">
          <Lvl level="AAA" />
          <p className="wp-mt8">
            <b>31 criteria.</b> Enhanced. Not usually required for a whole website.
          </p>
        </div>
      </div>
      {Object.entries(PRINCIPLES).map(([d, [k, t, q, col]]) => {
        const cs = CRITERIA.filter((c) => c.p === d);
        return (
          <section key={d} aria-labelledby={`wp-pl-${k}`} className="wp-mt40">
            <div className="wp-principle-h" style={{ borderBottomColor: `var(${col})` }}>
              <div>
                <p className="wp-mono wp-b wp-m0">Principle {d}</p>
                <h2 id={`wp-pl-${k}`}>{t}</h2>
                <p className="wp-muted wp-m0">{q}</p>
              </div>
              <button className="wp-btn sec" type="button" onClick={() => study(d)}>
                Study {t} flashcards
              </button>
            </div>
            <div className="wp-mt10 wp-max520">
              <MasteryBlock list={cs} />
            </div>
            {GUIDELINES.filter((g) => g.p === d).map((g) => {
              const gs = cs.filter((c) => c.g === g.id);
              return (
                <details key={g.id} className="wp-gl">
                  <summary>
                    <span className="wp-mono">{g.id}</span> {g.t}{" "}
                    <span className="wp-small wp-muted wp-normal">
                      {gs.length} criteria ·{" "}
                      {gs.filter((c) => mstate(learning, c.id) === "remembered").length} remembered
                    </span>
                  </summary>
                  <ul>
                    {gs.map((c) => (
                      <li key={c.id} className="wp-sc-row">
                        <span className="num">{c.id}</span>
                        <span className="wp-sc-text">
                          <b>{c.t}</b>
                          <br />
                          <span className="wp-small wp-muted">{c.s}</span>
                        </span>
                        <Lvl level={c.l} /> <MTag id={c.id} />
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
