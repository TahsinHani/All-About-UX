import { AtlasSection } from "./AtlasSection";
import { EarthBalance } from "./EarthBalance";
import { Hero } from "./Hero";
import { TerritoryList } from "./TerritoryList";

export function HomePage() {
  return (
    <>
      <Hero />
      <AtlasSection />
      <EarthBalance />
      <TerritoryList />
    </>
  );
}
