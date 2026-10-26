import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Image from "@/components/Img";
import RoadStrip from "@/components/RoadStrip";
import { CupBadge, QuoteMark, Wordmark } from "@/components/Brand";

export const dynamic = "force-static";

export const metadata = {
  title: "قصتنا — ع الطريق Coffee House",
};

const identity = [
  {
    title: "الخط",
    body: "«ع الطريق» مكتوبة بخط عربي حر وناعم، ونفس الاسم مضوي بالذهبي فوق البار بكل فرع.",
    art: <Wordmark paint="teal" className="w-[170px]" />,
  },
  {
    title: "الدايرة الخضرا",
    body: "ع كل كاسة، اللوجو قاعد ع دايرة خضرا: ع الكاسات الورق، ع الستيكر، وع الحزام حول الكاسات الباردة.",
    art: <CupBadge className="w-[104px] text-[9px]" />,
  },
  {
    title: "الرموز",
    body: "كاسة، فلتر، حبة بن، وموج. وبالمواسم بتصير قلب أو دبوس أو ابتسامة. بتلاقيها ع كل بوست إلنا.",
    art: <RoadStrip className="w-[200px] text-[var(--teal)]" />,
  },
];

const seasons = [
  { name: "العيد", line: "بلفّتكم للعيد ميلوا على ع الطريق. ومشروبك الأول بعد العيد مع مين؟!" },
  { name: "يوم الأم", line: "دافئة ككوبٍ من الحُبّ يا أمّي." },
  { name: "اليوم العالمي للقهوة", line: "اشتري مشروبك المفضل واحصل على Cookies بنص السعر." },
  { name: "اليوم العالمي للكراميل", line: "هوت كراميل ولا كراميل مكياتو؟ مشروب الكراميل المفضّل؟!" },
  { name: "التوقيت الصيفي", line: "صباح الجرعات الإضافيّة من الكافيين!" },
  { name: "في حالات الطوارئ", line: "اكسر الزجاج." },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="معك بكل طريق." sub="كوفي هاوس بفروع بنابلس وبيرزيت وجنين، للي دايماً ع الطريق." />

        {/* The name */}
        <section className="band-cream py-32 md:py-44">
          <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-6 md:grid-cols-[1.1fr_1fr] md:gap-24 md:px-12">
            <div>
              <h2 className="display">اسمنا هو فكرتنا.</h2>
              <QuoteMark className="mt-10 h-9 w-10 text-[var(--teal)]" />
              <p className="statement mt-6 max-w-[30rem]">
                «ع الطريق» يعني إنك ما بتوقف يومك عشان قهوتك. بتمرق، بتاخد كاستك، وبتكمّل. وإذا بدك تقعد، الرواق إلك.
              </p>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/photos/clean-cookies.jpg" alt="كوكيز شوكولاتة ع طاولة خشب في ع الطريق" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* Identity */}
        <section className="band-sand py-32 md:py-44">
          <div className="mx-auto max-w-[1240px] px-6 md:px-12">
            <h2 className="display">بتعرفنا من أول نظرة.</h2>
            <div className="mt-20 grid gap-16 md:grid-cols-3 md:gap-12">
              {identity.map((it) => (
                <article key={it.title}>
                  <div className="flex h-28 items-center">{it.art}</div>
                  <h3 className="mt-8 text-[24px] font-bold">{it.title}</h3>
                  <p className="mt-3 max-w-xs text-[18px] leading-8">{it.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Seasons */}
        <section className="band-deep py-32 md:py-44">
          <div className="mx-auto max-w-[1240px] px-6 md:px-12">
            <h2 className="display">بكل مناسبة، إلنا كاسة.</h2>
            <div className="mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {seasons.map((s) => (
                <div key={s.name} className="max-w-[30rem]">
                  <h3 className="text-[20px] font-bold text-[var(--gold)]">{s.name}</h3>
                  <p className="mt-2 text-[18px] leading-8 text-[var(--on-teal)]">{s.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
