import Image from "@/components/Img";
import { Wordmark } from "@/components/Brand";
import { InstagramIcon } from "@/components/Footer";
import { brand } from "@/data/brand";
import { withBase } from "@/lib/base";

// Their feed as a reel that drifts slowly sideways on its own, like the text on
// the strap, and loops forever (the set is laid twice so the seam never shows).
// It has nothing to do with scrolling; hovering it on a computer pauses it.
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
  return (
    <section className="band-cream relative overflow-hidden py-24 md:py-32">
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

      <div className="reel mt-10 md:mt-14" dir="ltr">
        <div className="reel__track">
          <Set />
          <Set copy />
        </div>
      </div>
    </section>
  );
}

// one full run of the posts and the QR card; the copy is for the loop only
function Set({ copy = false }: { copy?: boolean }) {
  const hide = copy ? { "aria-hidden": true, tabIndex: -1 } : {};
  return (
    <div className="reel__set">
      {posts.map((p) => (
        <a key={p.src} href={brand.instagram} target="_blank" rel="noopener noreferrer" dir="rtl" className="reel__card group" {...hide}>
          <div className="zoom relative aspect-[4/5] overflow-hidden bg-[var(--sand)]">
            <Image src={p.src} alt={copy ? "" : p.caption} fill loading="eager" sizes="(min-width: 768px) 360px, 64vw" className="object-cover" />
          </div>
          <p className="mt-4 max-w-[30ch] text-[15px] leading-6 md:text-[16px] md:leading-7">{p.caption}</p>
        </a>
      ))}

      {/* their Instagram card, like the one at the counter: scan it or tap it */}
      <a
        href={brand.instagram}
        target="_blank"
        rel="noopener noreferrer"
        dir="rtl"
        aria-label={copy ? undefined : `تابعنا ع انستغرام ${brand.instagramHandle}`}
        className="reel__card band-teal flex aspect-[4/5] flex-col items-center justify-center gap-[6%] p-[8%] md:gap-[4%] md:p-[6%]"
        {...hide}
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
  );
}
