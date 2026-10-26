import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import { InstagramIcon } from "@/components/Footer";
import { brand } from "@/data/brand";

export const dynamic = "force-static";

export const metadata = {
  title: "المعرض — ع الطريق Coffee House",
};

export default function GalleryPage() {
  return (
    <>
      <Nav />
      <main className="band-cream">
        <PageHeader title="السعادة في كوب!" sub="كاساتنا، مواسمنا، وقعداتنا، من صفحتنا على انستغرام." />
        <section className="mx-auto max-w-[1240px] px-6 pb-32 pt-20 md:px-12 md:pb-44">
          <GalleryGrid />
          <div className="mt-20">
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-teal gap-3">
              <InstagramIcon className="h-5 w-5" />
              <span>تابعنا ع انستغرام</span>
              <span dir="ltr">{brand.instagramHandle}</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
