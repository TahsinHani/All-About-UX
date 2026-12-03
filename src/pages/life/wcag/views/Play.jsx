import { GAMES } from "../../../../data/life/wcag/content";
import { MasteryBlock, NextStep, PageHead, Tag, WLink } from "../components/ui";

function GameCard({ game: [page, title, description, helps] }) {
  if (!page)
    return (
      <article className="wp-card dashed">
        <Tag kind="lock">Coming in Release 2</Tag>
        <h3 className="wp-mt8">{title}</h3>
        <p className="wp-muted">{description}</p>
      </article>
    );
  return (
    <article className="wp-card link">
      <h3>
        <WLink className="cover" to={page}>
          {title}
        </WLink>
      </h3>
      <p className="wp-muted">{description}</p>
      <p className="what">
        <b>Helps you remember:</b> {helps}
      </p>
    </article>
  );
}

export function Play() {
  return (
    <div className="wrap">
      <PageHead title="Play to remember">
        <p className="wp-lead">
          Short games, each aimed at one part of WCAG people find hard to remember. Everything you
          answer feeds your mastery of each criterion.
        </p>
      </PageHead>
      <div className="wp-narrow wp-play-mastery">
        <NextStep />
        <div className="wp-mt18">
          <MasteryBlock />
        </div>
      </div>
      <h2>Memory games</h2>
      <div className="wp-cols c3 wp-mt14">
        {GAMES.memory.map((g) => (
          <GameCard key={g[1]} game={g} />
        ))}
      </div>
      <h2 className="wp-mt40">Apply it to real interfaces</h2>
      <div className="wp-cols c3 wp-mt14">
        {GAMES.apply.map((g) => (
          <GameCard key={g[1]} game={g} />
        ))}
      </div>
    </div>
  );
}
