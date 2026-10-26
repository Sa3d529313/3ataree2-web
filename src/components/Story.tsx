import Image from "@/components/Img";
import { Wordmark } from "@/components/Brand";
import { withBase } from "@/lib/base";

// Laid out like an editorial poster: the name boxed in a corner, small
// sideways captions, a numbered photo with the name outlined up its edge, a
// big headline whose full stop is a gold drop, a dictionary-style "[اسم]",
// and the slogan quoted at the foot. Lots of empty sand around it all, and
// every piece kept inside a narrower frame so nothing hugs the screen's edge.
export default function Story() {
  return (
    <section className="band-sand py-20 md:py-28">
      <div className="px-6 md:px-16 lg:px-24">
        <div className="relative mx-auto max-w-[1040px] md:h-[720px]">
          {/* the name, boxed, in the corner */}
          <div className="inline-block border-2 border-[var(--teal)] p-2.5 md:absolute md:left-0 md:top-0">
            <Wordmark paint="teal" className="h-[30px] w-auto md:h-[38px]" />
          </div>

          {/* sideways captions */}
          <div className="absolute right-0 top-6 hidden items-start gap-3 md:flex">
            <span className="text-[13px] font-semibold text-[var(--teal)] [writing-mode:vertical-rl]">(نابلس) ▾</span>
            <span dir="ltr" className="text-[10px] font-semibold tracking-[0.3em] text-[var(--teal)]/80 [writing-mode:vertical-rl]">&quot;COFFEE ON THE WAY&quot;</span>
          </div>

          {/* the photo, numbered, with the name outlined up its edge */}
          <div className="relative mt-12 md:absolute md:left-0 md:top-[140px] md:mt-0 md:h-[460px] md:w-[46%]">
            <div dir="ltr" className="absolute -top-9 left-0 text-[13px] font-semibold tracking-[0.15em] text-[var(--teal)]">
              001
              <span className="mt-1 block h-[5px] border-y border-[var(--teal)]" />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-full">
              <Image
                src="/photos/clean-takeaway-bag.jpg"
                alt="كيس وكاسة ع الطريق قدام البار الخشبي"
                fill
                sizes="(min-width: 768px) 46vw, 100vw"
                className="object-cover brightness-[0.88]"
              />
              <span
                dir="ltr"
                className="absolute left-4 top-5 rotate-180 text-[30px] font-bold leading-none tracking-[0.04em] text-transparent [-webkit-text-stroke:1px_rgba(246,239,226,0.75)] [writing-mode:vertical-rl] md:text-[38px]"
                aria-hidden="true"
              >
                3a Taree2
              </span>
            </div>
          </div>

          {/* headline, the dictionary line and the story */}
          <div className="relative mt-10 md:absolute md:right-0 md:top-[270px] md:mt-0 md:w-[44%]">
            <h2 className="display !text-[clamp(2.4rem,5vw,4.4rem)] !leading-[1.05]">
              اسمنا هو فكرتنا<span className="ms-1 inline-block h-[0.2em] w-[0.2em] rounded-full bg-[var(--logo-gold)] [filter:none]" />
            </h2>
            <p className="mt-3 text-[13px] italic text-[var(--teal)]">[اسم، ومكان]</p>
            <p className="mt-3 max-w-[24rem] text-[14px] leading-[1.9] opacity-80 md:text-[15px]">
              إحنا الكوفي اللي بتمرق عليه وإنت رايح ع الدوام، ع الجامعة، أو طالع لفة بالسيارة.
              بتاخد كاستك وبتكمّل طريقك، أو بتقعد وبتروق.
            </p>
          </div>

          {/* the slogan, quoted, at the foot */}
          <div className="mt-14 text-center md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
            <p className="flex items-center justify-center gap-3 text-[15px] text-[var(--teal)]">
              <span className="text-[22px] leading-none text-[var(--logo-gold)]">”</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase("/brand/slogan.svg")} alt="معك بكل طريق" className="h-[22px] w-auto" draggable={false} />
              <span className="text-[22px] leading-none text-[var(--logo-gold)]">“</span>
            </p>
            <p dir="ltr" className="mt-3 text-[10px] font-semibold tracking-[0.5em] text-[var(--teal)]/70">COFFEE HOUSE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
