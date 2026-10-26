import Image from "@/components/Img";
import BranchList from "@/components/BranchList";
import { brand, branchCount } from "@/data/brand";

// Where to find them: the branches by city (tap to open), then the ways to
// reach them without coming by.
const count = ["", "فرع", "فرعين", "3 فروع", "4 فروع", "5 فروع", "6 فروع", "7 فروع", "8 فروع", "9 فروع"];

export default function Visit() {
  return (
    <section id="visit" className="band-sand scroll-mt-20 py-24 md:py-40">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-6 md:grid-cols-[1.25fr_1fr] md:gap-20 md:px-12">
        <div>
          <h2 className="display">وين ما كنت، في فرع ع طريقك.</h2>
          <p className="statement mt-6 max-w-[30rem]">
            {count[branchCount] ?? `${branchCount} فروع`} بين نابلس وبيرزيت وجنين. اطلب ع السريع وكمّل طريقك، أو اقعد وروق.
          </p>

          {/* the branches: tap a city to see them */}
          <BranchList />

          {/* or reach them from anywhere */}
          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4">
            <a href={brand.order} target="_blank" rel="noopener noreferrer" className="btn btn-teal gap-1.5">اطلب أونلاين من <span dir="ltr">Yummy</span></a>
            <a href={brand.phoneHref} dir="ltr" className="link text-[18px] font-semibold">{brand.phone}</a>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" dir="ltr" className="link text-[18px] font-semibold">{brand.instagramHandle}</a>
          </div>
        </div>

        {/* the photo stays in its place in the layout (no following you down) */}
        <div className="relative aspect-[4/5] overflow-hidden md:self-start">
          <Image
            src="/photos/clean-espresso-machine.jpg"
            alt="باريستا ع الطريق ع ماكينة الإسبريسو"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-[55%_50%]"
          />
        </div>
      </div>
    </section>
  );
}
