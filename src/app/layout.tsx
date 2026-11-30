import type { Metadata } from "next";
import { Alexandria, Archivo, Fraunces, Montserrat } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTop from "@/components/ScrollToTop";
import Loader from "@/components/Loader";
import { brand, branches } from "@/data/brand";
import { withBase } from "@/lib/base";

// Alexandria for Arabic and the main UI; Archivo (with its width axis) for
// English, prices and big display type; Fraunces italic for the quiet English
// second voice; Montserrat only for the small credit line in the footer.
const alexandria = Alexandria({ subsets: ["arabic", "latin"], variable: "--font-ar", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-montserrat", display: "swap" });

const siteDescription =
  "ع الطريق Coffee House — معك بكل طريق. قهوة، اسبرسو، ميلك شيك، موهيتو وسموذي بفروعنا في نابلس وبيرزيت وجنين. 3a Taree2 Coffee House — coffee, milkshakes, mojitos and smoothies on the go, with branches in Nablus, Birzeit and Jenin.";

export const metadata: Metadata = {
  title: "ع الطريق Coffee House — معك بكل طريق",
  description: siteDescription,
  keywords: [
    "ع الطريق",
    "عالطريق",
    "ع الطريق كوفي هاوس",
    "قهوة نابلس",
    "كوفي نابلس",
    "3a Taree2",
    "3a Taree2 Coffee House",
    "coffee Nablus",
    "قهوة بيرزيت",
    "قهوة جنين",
    "coffee Birzeit",
    "coffee Jenin",
  ],
  openGraph: {
    type: "website",
    siteName: "ع الطريق Coffee House",
    title: "ع الطريق Coffee House — معك بكل طريق",
    description: siteDescription,
    locale: "ar_PS",
    images: [withBase("/photos/coffee-day.jpg")],
  },
};

const cafeJsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "ع الطريق Coffee House",
  alternateName: ["3a Taree2 Coffee House", "عالطريق"],
  slogan: brand.slogan,
  telephone: "1700777000",
  servesCuisine: ["Coffee", "Milkshakes", "Mojito", "Smoothies"],
  priceRange: "₪",
  address: { "@type": "PostalAddress", addressLocality: "Nablus", addressCountry: "PS" },
  areaServed: ["Nablus", "Birzeit", "Jenin"],
  // every branch, so search engines know there's more than one
  department: branches.flatMap((g) =>
    g.places.map((p) => ({
      "@type": "CafeOrCoffeeShop",
      name: `ع الطريق Coffee House — ${p.ar}`,
      address: { "@type": "PostalAddress", addressLocality: g.cityEn, addressCountry: "PS" },
      hasMap: p.maps,
    })),
  ),
  sameAs: [brand.instagram, brand.facebook, brand.tiktok, brand.threads],
  potentialAction: { "@type": "OrderAction", target: brand.order },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${alexandria.variable} ${archivo.variable} ${fraunces.variable} ${montserrat.variable}`}
    >
      <head>
        <meta name="theme-color" content="#f4eee2" />
        {/* the lit and unlit sign, needed first thing by the loading screen */}
        <link rel="preload" href={withBase("/brand/sign-dim.png")} as="image" />
        <link rel="preload" href={withBase("/brand/sign-lit.png")} as="image" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeJsonLd) }}
        />
      </head>
      <body>
        {/* "ink": knocks a fine scatter of specks out of large type so it reads as printed */}
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <filter id="ink" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="7" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.25" result="specks" />
            <feComposite in="SourceGraphic" in2="specks" operator="in" />
          </filter>
        </svg>
        <Loader />
        <ScrollToTop />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
