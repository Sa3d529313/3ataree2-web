"use client";

import { useEffect, useState } from "react";
import { withBase } from "@/lib/base";

// The shop sign switching on: on every visit or refresh the screen starts on
// the night colour, the logo in the middle flickers on like neon and holds its
// glow, then once the page has loaded the logo fades first and the screen
// follows a beat later. It's in the first HTML so it shows before anything
// else; if scripts never run, CSS fades it out on its own after a few seconds.
//
// The sign is two plain pictures with the gold and the glow already baked in
// (the unlit tube, and the lit sign with its halo), so a phone only has to
// draw ordinary images: no masks or filters that phones draw oddly. The sign
// only goes up once both are in, and its flicker starts from that moment.
const MIN_MS = 2600; // the flicker plays out, then the glow holds a moment
const DIM = withBase("/brand/sign-dim.png");
const LIT = withBase("/brand/sign-lit.png");

export default function Loader() {
  const [phase, setPhase] = useState<"on" | "out" | "gone">("on");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let t: number;
    let alive = true;
    const load = (src: string) =>
      new Promise<void>((res) => {
        const img = new Image();
        img.onload = img.onerror = () => res();
        img.src = src;
        if (img.complete) res();
      });
    // never wait more than a moment for the images
    const giveUp = new Promise<void>((res) => window.setTimeout(res, 1500));
    const markIn = Promise.race([Promise.all([load(DIM), load(LIT)]), giveUp]).then(() => {
      if (alive) setReady(true);
      return performance.now();
    });
    const pageIn = new Promise<void>((res) => {
      if (document.readyState === "complete") res();
      else window.addEventListener("load", () => res(), { once: true });
    });
    Promise.all([markIn, pageIn]).then(([shownAt]) => {
      if (!alive) return;
      const wait = Math.max(0, MIN_MS - (performance.now() - shownAt));
      t = window.setTimeout(() => {
        setPhase("out");
        t = window.setTimeout(() => setPhase("gone"), 1600);
      }, wait);
    });
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`loader ${phase === "out" ? "loader-out" : ""}`} aria-hidden="true">
      {/* the pictures carry the glow's room around the logo, so they're wider
          than the logo itself (190px here shows a 150px logo) */}
      <div className="loader-mark relative w-[190px] md:w-[240px]">
        {ready && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={DIM} alt="" className="block w-full opacity-20" draggable={false} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LIT} alt="" className="loader-lit absolute inset-0 w-full" draggable={false} />
          </>
        )}
      </div>
    </div>
  );
}
