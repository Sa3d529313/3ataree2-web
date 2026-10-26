import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import MenuBoard from "@/components/MenuBoard";
import Image from "@/components/Img";
import { withBase } from "@/lib/base";

export const dynamic = "force-static";

export const metadata = {
  title: "المنيو — ع الطريق Coffee House",
  description: "منيو ع الطريق: مشروبات ساخنة، اسبرسو، ايس كوفي، ميلك شيك، موهيتو، سموذي، ايس تي وحلويات — مع الأسعار.",
};

export default function MenuPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          title="شو بدك تشرب اليوم؟"
          sub="المنيو كامل بأسعاره، من الإسبريسو للموهيتو. معظم المشروبات بثلاث أحجام."
        />
        <MenuBoard />

        <section className="band-sand py-32 md:py-44">
          <div className="mx-auto max-w-[1240px] px-6 md:px-12">
            <h2 className="display mb-14">المنيو المطبوع بالمحل</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                ["/photos/menu-hot.jpg", "منيو المشروبات الساخنة والحلويات"],
                ["/photos/menu-cold.jpg", "منيو المشروبات الباردة"],
              ].map(([src, alt]) => (
                <a key={src} href={withBase(src)} target="_blank" rel="noopener noreferrer" className="zoom relative block aspect-[640/1137] overflow-hidden">
                  <Image src={src} alt={alt} fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
