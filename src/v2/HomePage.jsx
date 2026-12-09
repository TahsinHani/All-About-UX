import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AtlasSection } from "../pages/home/AtlasSection";
import { EarthBalance } from "../pages/home/EarthBalance";
import { Hero } from "./Hero";
import { Journey } from "./Journey";
import { Statements } from "./Statements";

export function HomePage() {
  // Web fonts change heights after first paint, so measure the triggers again once they arrive.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);
  return (
    <>
      <Hero />
      <Statements />
      <AtlasSection />
      <div id="earth">
        <EarthBalance />
      </div>
      <div id="territories">
        <Journey />
      </div>
    </>
  );
}
