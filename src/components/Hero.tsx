"use client";

import { useEffect, useRef } from "react";
import Image from "@/components/Img";
import { brand } from "@/data/brand";
import { withBase } from "@/lib/base";

// The page opens on the bar itself, full screen: their teal cup under the
// espresso machine. Scrolling pulls the photo back into a framed window on the
// cup's teal, and the slogan takes its place above it. Everything is driven by
// one number, --e (1 full screen → 0 framed); the stylesheet turns it into
// geometry.
export default function Hero() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    const st = stage.current;
    if (!el || !st) return;
    let raf = 0;

    // The framed window's insets, and the move that lands the cup in its
    // middle: the photo glides and zooms toward the cup as the window closes,
    // so the last frame is the cup itself. Where the cup sits in the photo
    // (bar-wide-gpt.jpg, 1536×1024): centre 66.1% / 58.3%, height 39.5%.
    const frame = () => {
      const W = st.clientWidth;
      const H = st.clientHeight;
      const wide = W >= 768;
      const t = (wide ? 104 : 84) + 0.05 * H + (wide ? 150 : 220);
      const s = wide ? 0.1 * W : 0.06 * W;
      const b = wide ? 0.08 * H : 0.06 * H;
      st.style.setProperty("--t", `${t}px`);
      st.style.setProperty("--s", `${s}px`);
      st.style.setProperty("--b", `${b}px`);

      // the photo as object-cover draws it, positioned 66% / 50%
      const k = Math.max(W / 1536, H / 1024);
      const rw = 1536 * k;
      const rh = 1024 * k;
      const cupX = (W - rw) * 0.66 + 0.661 * rw;
      const cupY = (H - rh) * 0.5 + 0.583 * rh;
      const cupH = 0.395 * rh;

      // zoom so the cup fills most of the window's height, then centre it,
      // without ever letting the photo's edge show inside the window
      const winH = H - t - b;
      const z = Math.min(Math.max((0.72 * winH) / cupH, 1), 2.2);
      const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
      const tx = clamp(W / 2 - cupX, W - s - cupX - (W - cupX) * z, s - cupX + cupX * z);
      const ty = clamp(t + winH / 2 - cupY, H - b - cupY - (H - cupY) * z, t - cupY + cupY * z);
      st.style.setProperty("--ox", `${cupX}px`);
      st.style.setProperty("--oy", `${cupY}px`);
      st.style.setProperty("--tx", `${tx}px`);
      st.style.setProperty("--ty", `${ty}px`);
      st.style.setProperty("--zs", z.toFixed(3));
    };

    const update = () => {
      raf = 0;
      const span = window.innerHeight; // scroll it takes to close; the rest of the track is a hold
      const p = Math.min(Math.max(-el.getBoundingClientRect().top / span, 0), 1);
      const e = 1 - p * p * (3 - 2 * p);
      st.style.setProperty("--e", e.toFixed(4));
      st.toggleAttribute("data-open", e > 0.6);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      frame();
      onScroll();
    };
    frame();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={track} data-hero className="relative h-[230svh] bg-[var(--teal)]">
      <div ref={stage} className="bar-stage sticky top-0 h-[100svh] overflow-hidden bg-[var(--teal)] text-[var(--cream)]">
        {/* framed: the slogan and a way into the story, on the teal around the window */}
        <div className="bar-after absolute inset-x-0 top-0 mx-auto flex max-w-[1400px] flex-col gap-5 px-6 pt-[calc(84px+5svh)] md:pt-[calc(104px+5svh)] md:flex-row md:items-end md:justify-between md:px-10">
          {/* a plain image rather than a masked shape: phones redraw masks while they fade and move, which made it blink */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/brand/slogan-cream.svg")} alt="معك بكل طريق" className="aspect-[455/110] w-[min(78vw,440px)]" draggable={false} />
          <p className="max-w-[24rem] text-[17px] leading-8 text-[var(--on-teal-dim)] md:text-left">
            ع الدوام، ع الجامعة، أو طالع لفة بالسيارة: بتمرق، بتاخد كاستك، وبتكمّل.{" "}
            <a href={withBase("/about")} className="link font-semibold text-[var(--cream)]">قصتنا</a>
          </p>
        </div>

        {/* the photo */}
        <div className="bar-window absolute inset-0 bg-[#141414]">
          <Image
            src="/studio/bar-wide-gpt.jpg"
            alt="كاسة ع الطريق تحت ماكينة الإسبريسو ع البار الخشبي"
            fill
            priority
            sizes="100vw"
            className="bar-media object-cover object-[66%_50%]"
          />
          {/* the photo's own film grain, the strongest on the site */}
          <div className="grain-layer" aria-hidden="true" />
          <div className="bar-scrim absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.88),rgba(10,10,10,0.45)_40%,rgba(10,10,10,0.1)_75%)] md:bg-[linear-gradient(to_right,rgba(10,10,10,0.8),rgba(10,10,10,0.35)_45%,transparent_65%)]" />

          {/* full screen: what the place is, and the way to the menu, in the dark space beside the cup */}
          <div className="bar-copy absolute inset-0 mx-auto flex max-w-[1400px] flex-col justify-end px-6 pb-[9svh] md:items-end md:justify-center md:px-10 md:pb-0 md:pt-[104px]">
            <div className="md:w-[46%]">
            <h1 className="text-[clamp(48px,6.6vw,112px)] font-bold leading-[1.04] tracking-[-0.01em]">
              <span className="sr-only">ع الطريق Coffee House: </span>
              خذ كاستك،
              <br />
              وكمّل طريقك.
            </h1>
            {/* on a phone the cup's logo sits right behind this, so the line waits for wider screens */}
            <p className="mt-6 hidden max-w-[28rem] text-[clamp(17px,1.4vw,20px)] leading-8 text-[var(--cream)]/85 sm:block">
              كوفي هاوس بفروع بنابلس وبيرزيت وجنين. قهوة، ميلك شيك، موهيتو وسموذي، جاهزين بإيدك وإنت ع الطريق.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={withBase("/menu")} className="btn btn-gold">المنيو والأسعار</a>
              <a href={brand.order} target="_blank" rel="noopener noreferrer" className="link font-semibold">اطلب أونلاين</a>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
