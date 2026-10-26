import Image from "@/components/Img";
import { withBase } from "@/lib/base";

// Four doors into the menu, each a real photo with its name on it.
const tiles = [
  { ar: "ساخن", sub: "قهوة، لاتيه، سحلب", href: "/menu#hot", photo: "/photos/french-vanilla.jpg", alt: "فرنش ڤانيلا ساخن" },
  { ar: "قهوة مثلجة", sub: "ايس لاتيه، موكا، سبانش", href: "/menu#cold", photo: "/photos/clean-iced-lineup.jpg", alt: "كاسات ايس كوفي", plain: true },
  { ar: "ميلك شيك", sub: "لوتس، اوريو، نوتيلا", href: "/menu#cold", photo: "/photos/lotus-milkshake.jpg", alt: "ميلك شيك لوتس" },
  { ar: "موهيتو وسموذي", sub: "طبيعي ومنعش", href: "/menu#cold", photo: "/photos/lemon-mint-mojito.jpg", alt: "موهيتو ليمون ونعنع" },
];

export default function Categories() {
  return (
    <section className="band-sand pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2 className="display mb-12 md:mb-16">شو جاي ع بالك؟</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {tiles.map((t) => (
            <a key={t.ar} href={withBase(t.href)} className="zoom group relative block aspect-[3/4] overflow-hidden bg-[var(--teal-deep)]">
              <Image
                src={t.photo}
                alt={t.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className={`object-cover ${t.plain ? "" : "post-crop"}`}
              />
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(transparent,rgba(0,40,42,0.9))]" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[var(--cream)] md:p-6">
                <h3 className="text-[19px] font-bold leading-tight sm:text-[24px] md:text-[30px]">{t.ar}</h3>
                <p className="mt-1 text-[13px] leading-5 text-[var(--on-teal-dim)] md:text-[16px]">{t.sub}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
