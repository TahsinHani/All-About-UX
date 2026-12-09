// Smooth scrolling (Lenis) kept in step with GSAP ScrollTrigger. Off for reduced motion.
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

let lenis = null;

/** Pause or resume smooth scrolling, for example while the drawer is open. */
export const setScrollLock = (locked) => (locked ? lenis?.stop() : lenis?.start());

export function useSmoothScroll(route) {
  useEffect(() => {
    const query = matchMedia(MOTION_OK);
    let tick = null;
    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      tick = null;
    };
    const start = () => {
      stop();
      if (!query.matches) return;
      lenis = new Lenis({ allowNestedScroll: true });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (seconds) => lenis.raf(seconds * 1000);
      gsap.ticker.add(tick);
    };
    start();
    query.addEventListener("change", start);
    return () => {
      query.removeEventListener("change", start);
      stop();
    };
  }, []);

  // A new route starts at the top, even if a smooth scroll was still running.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [route]);
}
