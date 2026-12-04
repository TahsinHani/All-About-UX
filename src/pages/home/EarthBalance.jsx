import { EarthGlobe } from "../../components/EarthGlobe";
import { ElementGlyph } from "../../components/ElementGlyph";
import { ELEMENTS, ELEMENT_ORDER } from "../../data/elements";
import { BADGES, FRAGMENTS } from "../../data/progress";
import { useProgress } from "../../app/progress/useProgress";
import { Link } from "../../components/Link";
import { Arrow, Kicker, Meter } from "../../components/ui";

export function EarthBalance() {
  const { ratio, state } = useProgress();
  const balance = {
    air: ratio("air"),
    water: ratio("water"),
    fire: ratio("fire"),
    life: ratio("life"),
  };
  const total = ELEMENT_ORDER.reduce((sum, item) => sum + FRAGMENTS[item].length, 0);
  // Earth's own fragment (the challenge) isn't part of the four territories' total.
  const recovered = ELEMENT_ORDER.reduce(
    (sum, item) =>
      sum + FRAGMENTS[item].filter((fragment) => state.done.includes(fragment.id)).length,
    0,
  );
  return (
    <section className="band earth-sec" aria-labelledby="earth-h">
      <div className="wrap earth-grid">
        <div className="earth-art">
          <EarthGlobe
            balance={balance}
            label={`The Earth of User Experience. Balance: Air ${toPercent(balance.air)}, Water ${toPercent(balance.water)}, Fire ${toPercent(balance.fire)}, Life ${toPercent(balance.life)}.`}
            className="earth-big"
          />
        </div>
        <div>
          <Kicker glyph="earth">The destination</Kicker>
          <h2 id="earth-h">Earth is not a fifth element. It is what the four create together.</h2>
          <p className="lede">
            A product can be beautiful and still fail people. Balance comes from understanding
            minds, respecting behaviour, testing usability and including everyone. As you recover
            knowledge in each territory, its quarter of the Earth comes alight.
          </p>
          <ul className="balance-list">
            {ELEMENT_ORDER.map((id) => {
              const element = ELEMENTS[id];
              const count = FRAGMENTS[id].length;
              const found = FRAGMENTS[id].filter((item) => state.done.includes(item.id)).length;
              return (
                <li key={id} data-element={id}>
                  <ElementGlyph id={id} size={40} />
                  <div>
                    <div className="bl-top">
                      <b>{element.name}</b>
                      <span className="small muted">{`${found} of ${count} fragments`}</span>
                    </div>
                    <Meter
                      value={found / count}
                      role="img"
                      aria-label={`${element.name}: ${found} of ${count} fragments recovered`}
                    />
                    {found === count && <span className="tag badge">{BADGES[id]}</span>}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="small muted">
            {recovered
              ? `${recovered} of ${total} fragments recovered so far.`
              : "Nothing recovered yet — every territory is open and waiting."}
            {
              " When you’re ready, the Earth Balance Challenge brings all four disciplines together."
            }
          </p>
          <div className="earth-cta">
            <Link to="balance" className="btn">
              {state.done.includes("earth.balance")
                ? "Revisit the Earth Balance Challenge"
                : "Take the Earth Balance Challenge"}{" "}
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const toPercent = (value) => `${Math.round(value * 100)}%`;
