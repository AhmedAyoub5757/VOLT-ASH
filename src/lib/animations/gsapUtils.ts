import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

let initialized = false;

export function initGsap() {
  if (initialized) return;
  gsap.registerPlugin(ScrollTrigger);
  initialized = true;
}

export function syncLenisWithScrollTrigger(lenis: Lenis) {
  const removeScrollListener = lenis.on("scroll", ScrollTrigger.update);
  const updateLenis = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(updateLenis);

  return () => {
    removeScrollListener();
    gsap.ticker.remove(updateLenis);
  };
}