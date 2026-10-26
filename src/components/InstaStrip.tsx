"use client";

import { useEffect, useRef } from "react";
import Image from "@/components/Img";
import { Wordmark } from "@/components/Brand";
import { InstagramIcon } from "@/components/Footer";
import { brand } from "@/data/brand";
import { withBase } from "@/lib/base";

// Their feed as a reel. On wide screens the section holds still and scrolling
// slides the posts off to the left; on phones it's a row you swipe. Each post
// keeps its own caption underneath.
const posts = [
  { src: "/photos/coffee-splash.jpg", caption: "السعادة بسيطة.. كوب قهوة ورفقة حلوة" },
  { src: "/photos/purple-mojito.jpg", caption: "حرك و اشرب و تمتع بمزيج خرافي من النكهات" },
  { src: "/photos/morning-reward.jpg", caption: "مكافأة كل صباح" },
  { src: "/photos/hot-lotus-2.jpg", caption: "كوب من المتعة" },
  { src: "/photos/eid-tray.jpg", caption: "مشروبك الأول بعد العيد" },
  { src: "/photos/oreo-blue.jpg", caption: "ميلك شيك اوريو.. السعادة في كوب" },
  { src: "/photos/miss-cherry.jpg", caption: "منشن صاحبك مدمن الموهيتو" },
  { src: "/photos/campus-shake.jpg", caption: "الدوام بزعلك ومشروبك براضيك" },
];

export default function InstaStrip() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current;
    const tr = track.current;
    if (!sec || !tr) return;
    const wide = window.matchMedia("(min-width: 768px)");
    let distance = 0;
    let raf = 0;

    const measure = () => {
      if (!wide.matches) {
        sec.style.height = "";
        tr.style.transform = "";
        distance = 0;
        return;
      }
      // the track runs left to right and overflows off the right; keep the same gutter after the last card
      distance = Math.max(tr.scrollWidth - tr.clientWidth + parseFloat(getComputedStyle(tr).paddingRight), 0);
      sec.style.height = `${window.innerHeight + distance}px`;
      update();
    };
    const update = () => {
      raf = 0;
      if (!distance) return;
      const p = Math.min(Math.max(-sec.getBoundingClientRect().top / distance, 0), 1);
      tr.style.transform = `translate3d(${(-p * distance).toFixed(1)}px,0,0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={section} className="band-cream relative">
      <div className="flex flex-col justify-center overflow-hidden py-24 md:sticky md:top-0 md:h-[100svh] md:py-0">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <h2 className="display">من صفحتنا</h2>
            <p className="mt-4 max-w-[26rem] text-[18px] leading-8">كاساتنا، مواسمنا، وقعداتنا. تابعنا وشوف جديدنا أول بأول.</p>
          </div>
          <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-teal gap-3 self-start md:self-auto">
            <InstagramIcon className="h-5 w-5" />
            <span dir="ltr">{brand.instagramHandle}</span>
          </a>
        </div>

        <div
          ref={track}
          data-lenis-prevent-touch
          // a phone swipes it the natural RTL way; wide screens lay it left to right so scrolling slides it left
          className="mt-10 flex [direction:rtl] md:[direction:ltr] snap-x snap-mandatory gap-3 overflow-x-auto px-6 [scrollbar-width:none] will-change-transform md:mt-14 md:snap-none md:gap-5 md:overflow-visible md:px-10"
        >
          {posts.map((p) => (
            <a
              key={p.src}
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              dir="rtl"
              className="group w-[72vw] shrink-0 snap-start sm:w-[42vw] md:w-auto"
            >
              <div className="zoom relative aspect-[4/5] overflow-hidden bg-[var(--sand)] md:h-[54svh]">
                <Image src={p.src} alt={p.caption} fill sizes="(min-width: 768px) 30vw, 72vw" className="object-cover" />
              </div>
              <p className="mt-4 max-w-[30ch] text-[16px] leading-7">{p.caption}</p>
            </a>
          ))}

          {/* the reel ends on their Instagram card, like the one at the counter: scan it or tap it */}
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            dir="rtl"
            aria-label={`تابعنا ع انستغرام ${brand.instagramHandle}`}
            className="band-teal flex aspect-[4/5] w-[72vw] shrink-0 snap-start flex-col items-center justify-center gap-[6%] p-[8%] sm:w-[42vw] md:h-[54svh] md:w-auto"
          >
            <span className="flex w-[62%] flex-col items-center">
              <Wordmark paint="cream" className="w-full" />
              <span dir="ltr" className="mt-2 whitespace-nowrap text-[clamp(9px,0.9vw,12px)] font-semibold tracking-[0.35em] text-[var(--logo-gold)]">
                COFFEE HOUSE
              </span>
            </span>
            <span className="flex w-[74%] flex-col items-center bg-[var(--cream)] p-[7%] text-[var(--ink)]">
              <span className="relative block aspect-square w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={withBase("/brand/qr-instagram.svg")} alt="" className="h-full w-full" />
                <span className="absolute left-1/2 top-1/2 grid h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 place-items-center bg-[var(--cream)]">
                  <InstagramIcon className="h-[72%] w-[72%]" />
                </span>
              </span>
              <span dir="ltr" className="mt-3 text-[clamp(11px,1vw,14px)] font-bold tracking-wide">{brand.instagramHandle.toUpperCase()}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
