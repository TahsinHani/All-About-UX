import { Link } from "../../components/Link";
import { TerritoryArt } from "../../components/territory/TerritoryArt";
import { TerritoryPage } from "../../components/territory/TerritoryPage";
import { BALANCE_INFO, BALANCE_PAGE } from "../../data/balance/page";
import { ELEMENT_COLORS, ELEMENT_ORDER } from "../../data/elements";
import { BalanceChallenge } from "./BalanceChallenge";

const EXERCISES = { challenge: <BalanceChallenge /> };

// Hero decoration: four quarter-rings in the element colours around a still centre.
function BalanceArt() {
  const arcs = { air: [-90, 0], water: [0, 90], fire: [90, 180], life: [180, 270] };
  const point = (angle, radius) => {
    const rad = (angle * Math.PI) / 180;
    return `${880 + Math.cos(rad) * radius} ${360 + Math.sin(rad) * radius}`;
  };
  return (
    <TerritoryArt element="earth">
      <g fill="none" strokeWidth="18" strokeLinecap="round" opacity=".55">
        {ELEMENT_ORDER.map((id) => {
          const [from, to] = arcs[id];
          return (
            <path
              key={id}
              d={`M${point(from + 6, 170)} A170 170 0 0 1 ${point(to - 6, 170)}`}
              stroke={ELEMENT_COLORS[id]}
            />
          );
        })}
      </g>
      <circle
        cx="880"
        cy="360"
        r="120"
        fill="#d9c27a"
        fillOpacity=".08"
        stroke="#d9c27a"
        strokeOpacity=".4"
      />
      <circle cx="880" cy="360" r="40" fill="#0c110f" stroke="#d9c27a" strokeWidth="2" />
    </TerritoryArt>
  );
}

export function BalancePage() {
  return (
    <TerritoryPage
      element="earth"
      info={BALANCE_INFO}
      art={<BalanceArt />}
      {...BALANCE_PAGE}
      exercises={EXERCISES}
      extraLinks={ELEMENT_ORDER.map((id) => (
        <Link key={id} to={id} className="btn quiet">
          Visit {id[0].toUpperCase() + id.slice(1)}
        </Link>
      ))}
    />
  );
}
