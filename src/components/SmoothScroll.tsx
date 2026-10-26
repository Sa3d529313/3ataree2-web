"use client";

import { useEffect } from "react";
import { ReactLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerUpdater() {
  useEffect(() => {
    const onScroll = () => ScrollTrigger.update();
    window.addEventListener("scroll", onScroll, { passive: true });
    gsap.ticker.lagSmoothing(0);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}

// The site's one scroll feel, shared with anything that scrolls on its own
// (the day card), so every scroll on the page moves the same way.
export const scrollFeel = {
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.2,
};

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={scrollFeel}>
      <ScrollTriggerUpdater />
      {children}
    </ReactLenis>
  );
}
