import Image from "@/components/Img";
import { drinks } from "@/data/drinks";
import { menuItemCount } from "@/data/menu";
import { withBase } from "@/lib/base";

// Best sellers, shot the same way: each real cup alone on one calm studio
// backdrop, name and price underneath — like a coffee roaster's shop shelf.
const picks = ["french-vanilla", "iced-coffee-vanilla", "lotus-milkshake", "oreo-milkshake"];
const items = picks.map((n) => ({
  src: `/studio/${n}.jpg`,
  drink: drinks.find((d) => d.photo.endsWith(`/${n}.jpg`))!,
}));

export default function SignatureDrinks() {
  return (
    <section id="drinks" className="band-cream py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="display">الأكثر طلباً</h2>
          <a href={withBase("/menu")} className="link text-[18px] font-semibold">المنيو كامل، {menuItemCount} صنف</a>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-16 md:grid-cols-4 md:gap-x-4">
          {items.map(({ drink: d, src }) => (
            <li key={src}>
              <a href={withBase("/menu")} className="group block">
                <div className="zoom relative aspect-square overflow-hidden bg-[#c2b8a9]">
                  <Image
                    src={src}
                    alt={d.ar}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {/* stacked on a phone, side by side once the tile is wide enough */}
                <div className="mt-3 flex flex-col gap-1 sm:mt-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                  <h3 className="text-[17px] font-semibold leading-snug sm:text-[18px]">{d.ar}</h3>
                  {d.from !== undefined && (
                    <p className="shrink-0 text-[15px] sm:text-[16px]">من <bdi dir="ltr" className="font-semibold">₪{d.from}</bdi></p>
                  )}
                </div>
                <p dir="ltr" className="fun mt-1 text-right text-[16px] leading-tight text-[var(--teal)] sm:text-[20px]">{d.enSub ? `${d.enSub} ${d.en}` : d.en}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
