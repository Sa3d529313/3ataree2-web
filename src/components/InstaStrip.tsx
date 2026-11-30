"use client";

import { useEffect, useRef } from "react";
import Image from "@/components/Img";
import { Wordmark } from "@/components/Brand";
import { InstagramIcon } from "@/components/Footer";
import { brand } from "@/data/brand";
import { withBase } from "@/lib/base";

// Their feed as a reel. The section holds still and scrolling down slides the
// posts across, on phones too; after the last card (their Instagram QR) the page
// carries on down. Each post keeps its own caption underneath.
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
    let distance = 0;
    let raf = 0;

    const measure = () => {
      // the track runs left to right and overflows off the right; keep the same gutter after the last card
      distance = Math.max(tr.scrollWidth - tr.clientWidth + parseFloat(getComputedStyle(tr).paddingRight), 0);
      // 100svh, not innerHeight, so a phone's address bar coming and going doesn't resize it
      sec.style.height = `calc(100svh + ${distance}px)`;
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
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={section} className="band-cream relative">
      <div className="flex flex-col justify-center overflow-hidden sticky top-0 h-[100svh] pt-[72px] md:pt-[100px]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <h2 className="display">من صفحتنا</h2>
            <p className="mt-3 max-w-[26rem] text-[16px] leading-7 md:mt-4 md:text-[18px] md:leading-8">كاساتنا، مواسمنا، وقعداتنا. تابعنا وشوف جديدنا أول بأول.</p>
          </div>
          <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-teal gap-3 self-start md:self-auto">
            <InstagramIcon className="h-5 w-5" />
            <span dir="ltr">{brand.instagramHandle}</span>
          </a>
        </div>

        <div
          ref={track}
          // laid left to right so scrolling down slides it to the left
          className="mt-8 flex gap-3 px-6 will-change-transform [direction:ltr] md:mt-14 md:gap-5 md:px-10"
        >
          {posts.map((p) => (
            <a
              key={p.src}
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              dir="rtl"
              className="group w-[min(72vw,44svh)] shrink-0 sm:w-[42vw] md:w-auto"
            >
              <div className="zoom relative aspect-[4/5] overflow-hidden bg-[var(--sand)] md:h-[54svh]">
                <Image src={p.src} alt={p.caption} fill sizes="(min-width: 768px) 30vw, 72vw" className="object-cover" />
              </div>
              <p className="mt-3 max-w-[30ch] text-[15px] leading-6 md:mt-4 md:text-[16px] md:leading-7">{p.caption}</p>
            </a>
          ))}

          {/* the reel ends on their Instagram card, like the one at the counter: scan it or tap it */}
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            dir="rtl"
            aria-label={`تابعنا ع انستغرام ${brand.instagramHandle}`}
            className="band-teal flex aspect-[4/5] w-[min(72vw,44svh)] shrink-0 flex-col items-center justify-center gap-[6%] p-[8%] sm:w-[42vw] md:h-[54svh] md:w-auto md:gap-[4%] md:p-[6%]"
          >
            <span className="flex w-[62%] flex-col items-center md:w-[44%]">
              <Wordmark paint="cream" className="w-full" />
              <span dir="ltr" className="mt-2 whitespace-nowrap text-[clamp(9px,0.9vw,12px)] font-semibold tracking-[0.35em] text-[var(--logo-gold)]">
                COFFEE HOUSE
              </span>
            </span>
            <span className="flex w-[74%] flex-col items-center bg-[var(--cream)] p-[7%] text-[var(--ink)] md:w-[90%] md:p-[5%]">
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
