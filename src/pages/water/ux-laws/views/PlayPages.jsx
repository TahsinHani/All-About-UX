// The games room and the page around each game.
import { Link } from "../../../../components/Link";
import { GAMES } from "../../../../data/water/ux-laws/games";
import { GAME_COMPONENTS } from "../games";
import { Icon } from "../components/icons";
import { game } from "../uxLawsData";
import { uxLaws } from "../uxLawsPaths";
import { useUxLaws } from "../state/uxLawsStore";

export function PlayRoom() {
  const { games } = useUxLaws();
  return (
    <div className="lm-wrap flex flex-col gap-8 pb-20 pt-10">
      <div className="flex flex-col gap-3">
        <span className="lm-placard">Play · the games room</span>
        <h1 className="lm-h1-page">Play with the laws</h1>
        <p className="max-w-[36em] text-[18px] text-ink-soft">
          Four games. Each one teaches by letting you get it wrong first. Scores stay on this
          device.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {GAMES.map((item, index) => {
          const score = games[item.id];
          return (
            <Link key={item.id} to={uxLaws("play", item.id)} className="lm-card p-6">
              <span className="lm-placard flex justify-between">
                <span>
                  Game {String(index + 1).padStart(2, "0")} · {item.minutes}
                </span>
                {score && (
                  <span>
                    Best {score.best}/{score.max}
                  </span>
                )}
              </span>
              <strong className="mt-4 font-display text-[clamp(28px,3vw,36px)] leading-none tracking-tight">
                {item.name}
              </strong>
              <span className="mt-3 text-[16px] leading-snug text-ink-soft">{item.blurb}</span>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                {score ? "Play again" : "Play"}
                <Icon name="arrowRight" size={18} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function GamePage({ id }) {
  const item = game(id);
  const { games } = useUxLaws();
  if (!item) {
    return (
      <div className="lm-wrap flex flex-col items-start gap-6 py-24">
        <h1 className="lm-h1-page">Huh. No such game.</h1>
        <Link to={uxLaws("play")} className="lm-btn lm-btn-ink">
          All games
        </Link>
      </div>
    );
  }
  const Game = GAME_COMPONENTS[item.id];
  const score = games[item.id];
  return (
    <div className="lm-wrap flex flex-col gap-8 pb-20 pt-8">
      <nav aria-label="Breadcrumb" className="lm-placard flex gap-2">
        <Link to={uxLaws("play")} className="lm-link">
          Play
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{item.name}</span>
      </nav>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="lm-h1-page">{item.name}</h1>
          <p className="max-w-[36em] text-[17px] text-ink-soft">{item.how}</p>
        </div>
        {score && (
          <span className="lm-badge">
            Best {score.best}/{score.max} · played {score.plays}×
          </span>
        )}
      </div>
      <Game />
      <div className="lm-rule-top flex flex-col gap-3 pt-6">
        <span className="lm-placard">More games</span>
        <div className="flex flex-wrap gap-2">
          {GAMES.filter((other) => other.id !== item.id).map((other) => (
            <Link key={other.id} to={uxLaws("play", other.id)} className="lm-btn lm-btn-s">
              {other.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
