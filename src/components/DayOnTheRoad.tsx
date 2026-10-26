"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/Img";
import { scrollFeel } from "@/components/SmoothScroll";

// A day "on the road", told with lines from their own posts, inside one card
// on the page. Scrolling with the cursor over the card glides through it as
// smoothly as the page scrolls (anywhere else, the page just scrolls): the
// one you're on rises away as the next comes up, and every moment
// is a shade darker than the last (morning teal to night). Each carries its
// own sun at its place in the sky, a huge title that drifts as you pass, and a
// photo that opens as it arrives. A road on the card's edge keeps your place.
// Past the last moment (or before the first, going up) the page carries on.
// The card is sized so the title and the whole card fit on screen together.
const moments = [
  { when: "الصبح", line: "صباح الجرعات الإضافيّة من الكافيين! فرنش ڤانيلا أو كابتشينو سخن، مكافأة كل صباح.", photo: "/photos/clean-espresso-pour.jpg" },
  { when: "أول الدوام", line: "مصدع وبدك قهوة؟ ما في غير ع الطريق بعدّلك مزاجك: اسبرسو، امريكانو، أو ايس لاتيه ع السريع.", photo: "/photos/clean-iced-lineup.jpg" },
  { when: "الضهر", line: "الدّوام بزعلك، ومشروبك من عَ الطريق براضيك. ميلك شيك لوتس، نوتيلا، أو اوريو.", photo: "/studio/lotus-milkshake.jpg" },
  { when: "بعد المحاضرة", line: "بستناك عند الدرجات: ايس باشن فروت، موهيتو مكس بيري، والشلة كلها.", photo: "/photos/passion-fruit.jpg", crop: true },
  { when: "العصر", line: "تطلع لفة بالسيارة؟ و نجيب اشي من ع الطريق. الكاسات جاهزة بعلبتها.", photo: "/photos/clean-carrier-tray.jpg" },
  { when: "المسا", line: "قعدة الرواق بدها هيك رفيق: سموذي فراولة طبيعي، سحلب سخن، أو هوت لوتس و روق.", photo: "/photos/clean-cookies.jpg" },
];

const digits = ["١", "٢", "٣", "٤", "٥", "٦"];
const last = moments.length - 1;

// morning teal → night, one step per moment
const shade = (i: number) => `color-mix(in oklab, var(--teal) ${Math.round((1 - i / last) * 100)}%, #031d1f)`;

// the sun's place on a half circle for this time of day, rising on the right
function Sky({ i, className = "" }: { i: number; className?: string }) {
  const a = (Math.PI * (i + 0.5)) / moments.length;
  const night = i === last;
  return (
    <svg viewBox="0 0 200 100" className={className} aria-hidden="true">
      <path d="M16 96 A84 84 0 0 1 184 96" fill="none" stroke="var(--cream)" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="3 5" />
      <circle cx={100 + 84 * Math.cos(a)} cy={96 - 84 * Math.sin(a)} r="9" fill={night ? "var(--cream)" : "var(--gold)"} />
    </svg>
  );
}

export default function DayOnTheRoad() {
  const group = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sc = card.current;
    const g = group.current;
    if (!sc || !g) return;

    // Everything in the card follows one number, --pos: where you are in the
    // day, in moments (0 = morning … 5 = night). The moments slide as one
    // layer and each moment's animations are worked out from --pos in CSS,
    // so a frame only ever changes that one value.
    let pos = 0;
    const setPos = (v: number) => {
      pos = v;
      g.style.setProperty("--pos", v.toFixed(4));
      setActive(Math.round(v));
    };

    // the room under the lid that the title and card share
    const lockTop = () => (window.innerWidth >= 768 ? 112 : 96);
    const size = () => {
      const head = g.firstElementChild as HTMLElement;
      const gap = parseFloat(getComputedStyle(sc.parentElement!).marginTop);
      const h = Math.min(760, Math.max(380, window.innerHeight - lockTop() - head.offsetHeight - gap - 24));
      g.style.setProperty("--card-h", `${Math.round(h)}px`);
    };

    // Free, smooth scrolling inside the card, moving exactly like the page:
    // each wheel turn adds to where the card is heading, and it glides there
    // with the site's own duration and easing. It can rest anywhere.
    let glideRaf = 0;
    let target = 0;
    const H = () => sc.clientHeight;
    const clampPos = (v: number) => Math.min(Math.max(v, 0), last);
    const glideTo = (to: number) => {
      target = clampPos(to);
      cancelAnimationFrame(glideRaf);
      const from = pos;
      const t0 = performance.now();
      const dur = scrollFeel.duration * 1000;
      const step = (t: number) => {
        const k = Math.min((t - t0) / dur, 1);
        setPos(from + (target - from) * scrollFeel.easing(k));
        if (k < 1) glideRaf = requestAnimationFrame(step);
      };
      glideRaf = requestAnimationFrame(step);
    };
    const canMove = (dir: number) => (dir > 0 ? target < last - 0.001 : target > 0.001);

    // The card only takes the scroll while the cursor is over it; anywhere else
    // (and past the first or last moment) the page scrolls as normal.
    // the card only exists on wide screens; phones get the flowing day below
    const wide = () => window.innerWidth >= 768;
    const onWheel = (e: WheelEvent) => {
      const d = e.deltaY;
      if (!d || !wide()) return;
      if (!(e.target instanceof Node) || !sc.contains(e.target)) return;
      if (!canMove(Math.sign(d))) return;
      // keep the page's smooth scroll out of it while the card is moving
      e.preventDefault();
      (e as WheelEvent & { lenisStopPropagation?: boolean }).lenisStopPropagation = true;
      glideTo(target + (d * scrollFeel.wheelMultiplier) / H());
    };

    // Phones: when the card is in view, a swipe on it moves it with the finger
    // and carries on a little after letting go; otherwise the page scrolls
    let y0 = 0;
    let p0 = 0;
    let lastY = 0;
    let lastT = 0;
    let vel = 0;
    let claimed: boolean | null = null;
    const onTouchStart = (e: TouchEvent) => {
      y0 = lastY = e.touches[0].clientY;
      lastT = performance.now();
      p0 = pos;
      vel = 0;
      claimed = null;
      cancelAnimationFrame(glideRaf);
      target = pos;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!wide()) return;
      const y = e.touches[0].clientY;
      const dy = y0 - y;
      if (claimed === null && Math.abs(dy) > 8) {
        const r = sc.getBoundingClientRect();
        const inView = r.top > -r.height * 0.15 && r.bottom < window.innerHeight + r.height * 0.15;
        claimed = inView && canMove(Math.sign(dy));
      }
      if (!claimed) return;
      e.preventDefault();
      const t = performance.now();
      vel = (lastY - y) / Math.max(t - lastT, 1); // px per ms
      lastY = y;
      lastT = t;
      setPos(clampPos(p0 + (dy * scrollFeel.touchMultiplier) / H()));
      target = pos;
    };
    const onTouchEnd = () => {
      if (claimed) glideTo(pos + (vel * 260 * scrollFeel.touchMultiplier) / H());
      claimed = null;
    };

    const onResize = () => size();

    size();
    setPos(0);
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("resize", onResize);
    sc.addEventListener("touchstart", onTouchStart, { passive: true });
    sc.addEventListener("touchmove", onTouchMove, { passive: false });
    sc.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("resize", onResize);
      sc.removeEventListener("touchstart", onTouchStart);
      sc.removeEventListener("touchmove", onTouchMove);
      sc.removeEventListener("touchend", onTouchEnd);
      cancelAnimationFrame(glideRaf);
    };
  }, []);

  // desktop only: on phones the page goes straight from the story to Instagram
  return (
    <>
    <section className="band-cream hidden py-24 md:block md:py-32">
      <div ref={group} className="mx-auto max-w-[1400px] px-6 [--card-h:min(68svh,640px)] md:px-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="display">يومك كلّه، ع الطريق.</h2>
          <p className="max-w-[24rem] text-[17px] leading-7 text-[var(--ink)]/75 md:text-[18px] md:leading-8">من أول كاسة الصبح، لآخر قعدة بالمسا. انزل جوّا الكرت.</p>
        </div>

        <div className="relative mt-6 md:mt-10">
          {/* the card: one moment per card height; it moves a moment at a time once it's locked in view */}
          <div
            ref={card}
            className="day-card h-[var(--card-h)] overflow-hidden text-[var(--on-teal)]"
          >
            <div className="day-track">
            {moments.map((m, i) => {
              const flip = i % 2 === 1;
              return (
                <article
                  key={m.when}
                  data-moment
                  className="day-panel relative h-[var(--card-h)] overflow-hidden"
                  style={{ background: shade(i), "--i": i } as React.CSSProperties}
                >
                  <div className="grid h-full grid-rows-[auto_minmax(0,1fr)] gap-5 p-6 pl-12 md:grid-cols-2 md:grid-rows-1 md:items-center md:gap-14 md:px-20 md:py-12">
                    {/* the words */}
                    <div className={`day-words ${flip ? "md:order-2" : ""}`}>
                      <div className="flex items-center gap-4">
                        <span className="text-[16px] font-bold text-[var(--gold)] md:text-[18px]">
                          {digits[i]} <span className="text-[var(--cream)]/40">/ {digits[last]}</span>
                        </span>
                        <Sky i={i} className="w-20 md:w-24" />
                      </div>
                      <h3 className="day-title ink mt-3 text-[clamp(44px,7vw,112px)] font-bold leading-[0.98] text-[var(--cream)] [text-wrap:balance] md:mt-6">
                        {m.when}
                      </h3>
                      <p className="mt-4 max-w-[28rem] text-[16px] leading-7 md:mt-7 md:text-[20px] md:leading-9">{m.line}</p>
                    </div>

                    {/* the photo, opening as it arrives and drifting a little slower than the card */}
                    <div className={`day-photo relative h-full min-h-0 overflow-hidden bg-black/20 md:aspect-[4/5] md:h-auto md:max-h-full ${flip ? "md:order-1" : ""}`}>
                      <Image
                        src={m.photo}
                        alt={m.when}
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className={`day-media object-cover ${m.crop ? "day-media-crop" : ""}`}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
            </div>
          </div>

          {/* the road on the card's edge: six stops, filling in gold as you go */}
          <div ref={rail} className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center md:w-14" aria-hidden="true">
            {/* stops joined by short pieces of road that stop shy of each dot; a
                piece fades in above the first stop and fades out below the last */}
            <div className="flex h-[64%] flex-col items-center">
              <span className="day-seg day-seg-in" />
              {moments.map((m, i) => {
                const on = i === active;
                const passed = i < active;
                return (
                  <span key={m.when} className="contents">
                    <span className="relative grid h-[18px] w-[18px] shrink-0 place-items-center">
                      {/* a soft halo marks where you are */}
                      <span className={`absolute -inset-1.5 rounded-full bg-[var(--gold)]/25 transition-transform duration-500 ease-[var(--ease-out)] ${on ? "scale-100" : "scale-0"}`} />
                      <span
                        className={`relative rounded-full transition-all duration-500 ease-[var(--ease-out)] ${
                          on
                            ? "h-[18px] w-[18px] bg-[var(--gold)]"
                            : passed
                              ? "h-3 w-3 bg-[var(--gold)]"
                              : "h-3.5 w-3.5 border-[2.5px] border-[var(--cream)]/45"
                        }`}
                      />
                    </span>
                    {i < last ? (
                      <span className="day-seg" style={{ "--k": i } as React.CSSProperties}>
                        <span className="day-seg-fill" />
                      </span>
                    ) : (
                      <span className="day-seg day-seg-out" />
                    )}
                  </span>
                );
              })}
            </div>
          </div>

          {/* a nudge to scroll inside, gone once you start */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-5 flex justify-center text-[var(--cream)] transition-opacity duration-500 ${active === 0 ? "opacity-80" : "opacity-0"}`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="day-nudge h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
