"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CoffeeWord, NameAr } from "@/components/Brand";
import Btn from "@/components/Btn";
import { brand, branchCount } from "@/data/brand";
import { withBase } from "@/lib/base";

gsap.registerPlugin(ScrollTrigger);

// The opening: their cup on a stone block in late sun, full screen. The name
// (in its own lettering) stands on one side of the cup and COFFEE on the other,
// sharing a line with the cup's middle; the slogan sits under COFFEE. The
// product column is sized from the photo's real proportions (see .hero in the
// stylesheet) so the words never touch the cup. On phones the portrait photo
// is pinned to the bottom and the words stack above the cup.
//
// It rises in on arrival (photo settles from 1.08, the words come up out of
// masks) and drifts away on scroll (content up and out, photo slower), both
// reversing on the way back up.
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.timeline()
          .from(".hero__img", { scale: 1.08, duration: 2.4, ease: "expo.out" }, 0)
          .from(".hero__line > *", { yPercent: 115, duration: 1.1, stagger: 0.09, ease: "expo.out" }, 0.35)
          .from(".hero__fade", { y: 24, opacity: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" }, 0.7);

        const scrub = { trigger: el, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero__content", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero__bg", { yPercent: 20, ease: "none", scrollTrigger: scrub });
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="hero" data-hero>
      <div className="hero__bg">
        <picture>
          {/* sizes = the width the photo is drawn at under object-fit: cover */}
          <source
            media="(max-width: 770px)"
            srcSet={`${withBase("/hero/cup-tall.jpg")} 1200w, ${withBase("/hero/cup-tall-hd.jpg")} 2000w`}
            sizes="(max-aspect-ratio: 8/10) 80vh, 100vw"
          />
          <img
            className="hero__img"
            src={withBase("/hero/cup-wide.jpg")}
            srcSet={`${withBase("/hero/cup-wide.jpg")} 2000w, ${withBase("/hero/cup-wide-hd.jpg")} 3400w`}
            sizes="(max-aspect-ratio: 2327/1000) 233vh, 100vw"
            alt="كاسة ع الطريق ع حجر، بضو العصر"
          />
        </picture>
        <div className="hero__shade" />
      </div>

      <div className="hero__content">
        <h1 className="hero__head">
          <span className="sr-only">ع الطريق Coffee House، معك بكل طريق</span>
          <span className="hero__word hero__word--name hero__line" aria-hidden="true">
            <NameAr className="hero__name" label="" />
          </span>
          <span className="hero__gap" aria-hidden="true" />
          <span className="hero__word hero__word--en" aria-hidden="true">
            <span className="hero__line">
              <CoffeeWord className="hero__coffee" label="" />
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero__slogan hero__fade" src={withBase("/brand/slogan-cream.svg")} alt="" draggable={false} />
          </span>
        </h1>

        <div className="hero__bar">
          <p className="hero__where hero__fade">
            {brand.city}
            <em className="en" lang="en">{branchCount} branches across Palestine</em>
          </p>
          <span className="hero__fade">
            <Btn href={withBase("/menu")} variant="glass">المنيو والأسعار</Btn>
          </span>
        </div>
      </div>
    </section>
  );
}
