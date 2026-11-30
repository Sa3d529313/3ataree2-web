export const brand = {
  nameAr: "ع الطريق",
  nameEn: "3a Taree2 Coffee House",
  slogan: "معك بكل طريق",
  city: "نابلس · بيرزيت · جنين",
  cityEn: "Nablus · Birzeit · Jenin, Palestine",
  phone: "1700 777 000",
  phoneHref: "tel:1700777000",
  order: "https://yummy.ps/3a-taree2/",
  instagram: "https://www.instagram.com/3a_taree2/",
  instagramHandle: "@3a_taree2",
  facebook: "https://www.facebook.com/3atareq",
  tiktok: "https://www.tiktok.com/@3a_taree2",
  threads: "https://www.threads.com/@3a_taree2",
};

// Their branches, as the shop lists them, grouped by city. Each opens a map
// search for that branch.
type Branch = { ar: string; en: string };
const where = (b: Branch, cityEn: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`ع الطريق Coffee House ${b.en} ${cityEn}`);

const groups: { city: string; cityEn: string; places: Branch[] }[] = [
  {
    city: "نابلس",
    cityEn: "Nablus",
    places: [
      { ar: "رفيديا", en: "Rafedia" },
      { ar: "حوّارة", en: "Huwwara" },
      { ar: "الأكاديمية", en: "Academia" },
      { ar: "سيتي سنتر", en: "City Center" },
      { ar: "جامعة النجاح، القديم والجديد", en: "An-Najah National University" },
      { ar: "نابلس مول", en: "Nablus Mall" },
      { ar: "مستشفى النجاح", en: "An-Najah National University Hospital" },
    ],
  },
  { city: "بيرزيت", cityEn: "Birzeit", places: [{ ar: "جامعة بيرزيت", en: "Birzeit University" }] },
  { city: "جنين", cityEn: "Jenin", places: [{ ar: "جنين", en: "Jenin" }] },
];

export const branches = groups.map((g) => ({
  ...g,
  places: g.places.map((p) => ({ ...p, maps: where(p, g.cityEn) })),
}));
export const branchCount = groups.reduce((n, g) => n + g.places.length, 0);

export const navLinks = [
  { href: "/", ar: "الرئيسية", en: "Home" },
  { href: "/menu", ar: "المنيو", en: "Menu" },
  { href: "/gallery", ar: "المعرض", en: "Gallery" },
  { href: "/about", ar: "قصتنا", en: "About" },
  { href: "/#visit", ar: "فروعنا", en: "Branches" },
];

// Their own post captions — the voice of the brand.
export const captions = [
  "السعادة بسيطة.. كوب قهوة ورفقة حلوة!",
  "قعدة الرواق بدها هيك رفيق",
  "مكافأة كل صباح!",
  "يا بتاع النعنع يا منعنع",
  "الأناناس ضروري مع هالشمسات",
  "شيرينج از كيرينج يا جماعة.. جيب الك وللشلة",
  "بردت؟ اعطيها هوت لوتس و روق",
  "السعادة في كوب!",
  "انتعاش لا يُضاهى",
];
