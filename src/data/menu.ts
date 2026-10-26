// Transcribed from the printed menu boards (menu-hot.jpg / menu-cold.jpg).
// Prices in ₪. Size columns follow the board: small / medium / large cup.

export type Tag = "best" | "new" | "summer";

export type MenuItem = {
  ar: string;
  note?: string;
  s?: number;
  m?: number;
  l?: number;
  tag?: Tag;
};

export type MenuSection = {
  id: string;
  ar: string;
  en: string;
  kind: "cup" | "cold" | "single";
  items: MenuItem[];
};

export type MenuGroup = {
  id: "hot" | "cold" | "sweets";
  ar: string;
  en: string;
  sections: MenuSection[];
};

// i(name, large, medium, small, tag) — same column order as the printed board
const i = (ar: string, l?: number, m?: number, s?: number, tag?: Tag, note?: string): MenuItem => ({ ar, l, m, s, tag, note });
const one = (ar: string, price: number, note?: string): MenuItem => ({ ar, m: price, note });

export const menu: MenuGroup[] = [
  {
    id: "hot",
    ar: "مشروبات ساخنة",
    en: "Hot Drinks",
    sections: [
      {
        id: "hot-drinks",
        ar: "ساخن",
        en: "Hot",
        kind: "cup",
        items: [
          i("فرنش ڤانيلا", 9, 7, 6, "best"),
          i("هوت كراميل", 10, 8, 7),
          i("هوت سولتد كراميل", 10, 8, 7),
          i("هوت شوكلت", 10, 8, 7),
          i("هوت شوكلت ايطالي", 10, 8, 7),
          i("هوت لوتس", 10, 8),
          i("هوت نوتيلا", 10, 8),
          i("هوت بندق", 10, 8),
          i("هوت شوكلت داكنة", 11, 9),
          i("هوت سيريلاك", 11, 9),
          i("هوت اوريو", 11, 9),
          i("هوت كندر", 12, 10, undefined, "new"),
          i("نسكويك", 9, 7, 6),
          i("سحلب", 9, 7, 6),
          i("شاي", 5, 4, 3),
          i("شاي مع حليب", 8, 6, 5),
          i("شاي كرك", 8, 6, undefined, "new"),
        ],
      },
      {
        id: "espresso",
        ar: "اسبرسو",
        en: "Espresso Bar",
        kind: "cup",
        items: [
          i("اسبرسو", 8, 5),
          i("قهوة تركية", 7, 6),
          i("اميريكانو", 9, 6),
          i("كابتشينو", 10, 8, 6),
          i("كافيه لاتيه", 10, 8, 6),
          i("شاي لاتيه", 10, 8, 6),
          i("ڤانيلا لاتيه", 11, 9, undefined, "best"),
          i("سبانش لاتيه", 11, 9),
          i("بندق لاتيه", 11, 9),
          i("كراميل مكياتو", 11, 9),
          i("وايت موكا", 11, 9, undefined, "new"),
          i("كافيه موكا", 11, 9),
          i("بستاشيو لاتيه", 12, 10, undefined, "new"),
          i("ديرتي شاي لاتيه", 12, 10),
        ],
      },
      {
        id: "nescafe",
        ar: "نسكافيه",
        en: "Nescafé",
        kind: "cup",
        items: [
          i("نسكافيه جولد", 10, 7),
          i("نسكافيه مع حليب", 8, 6, 5),
          i("نسكافيه مع مبيض", 8, 6, 5),
          i("نسكافيه بلاك", 7, 5, 4),
          i("نسكافيه 3×1", 6, 5, 4),
        ],
      },
    ],
  },
  {
    id: "cold",
    ar: "مشروبات باردة",
    en: "Cold Drinks",
    sections: [
      {
        id: "iced-coffee",
        ar: "ايس كوفي",
        en: "Iced Coffee",
        kind: "cold",
        items: [
          i("ايس كوفي", 11, 9, 7),
          i("ايس ڤانيلا", 11, 9, 7),
          i("ايس شوكلت", 11, 9, 7),
          i("ايس امريكانو", 10, 8),
          i("ايس لاتيه", 12, 10),
          i("ايس كابتشينو", 12, 10),
          i("ايس كوفي دايت", 14, 11),
          i("ايس ڤانيلا لاتيه", 15, 12),
          i("ايس كراميل مكياتو", 15, 12),
          i("ايس موكا", 15, 12),
          i("ايس بندق لاتيه", 15, 12, undefined, "new"),
          i("ايس سبانش لاتيه", 15, 12),
          i("مسفلورا", 11, 9),
          i("برتقال طبيعي", 10, 8, undefined, "new"),
          i("براد", 10, 8, 6),
        ],
      },
      {
        id: "milkshake",
        ar: "ميلك شيك",
        en: "Milkshake",
        kind: "cold",
        items: [
          i("اوريو", 14, 11),
          i("سيريلاك", 14, 11),
          i("لوتس", 15, 12),
          i("نوتيلا", 15, 12),
          i("كندر", 15, 12),
          i("بستاشيو", 15, 12),
          i("بلوبيري", 15, 12),
          i("فراولة", 15, 12),
          i("مكس بيري", 15, 12),
          i("مانجا", 15, 12),
          i("كراميل", 15, 12),
          i("كراميل فرابتشينو", 15, 12),
          one("بروتين شيك", 12),
        ],
      },
      {
        id: "mojito",
        ar: "موهيتو",
        en: "Mojito",
        kind: "cold",
        items: [
          i("مكس بيري", 15, 12, undefined, "best"),
          i("ليتشي", 15, 12),
          i("كيوي", 15, 12),
          i("رمان", 15, 12),
          i("تفاح", 15, 12),
          i("بطيخ", 15, 12),
          i("كرز", 15, 12),
          i("ليمون ونعنع", 15, 12),
          i("بيربل", 15, 12),
          i("ريد هورس", 15, 12),
          i("بلاك", 15, 12),
          i("بلوبيري", 15, 12, undefined, "new"),
          i("فراولة", 15, 12, undefined, "new"),
          i("بلو", 15, 12),
          i("تروبيكال", 15, 12, undefined, "summer", "أناناس / مانجا / مسفلورا"),
        ],
      },
      {
        id: "smoothie",
        ar: "سموذي",
        en: "Smoothie",
        kind: "cold",
        items: [
          i("ليمون و نعنع طبيعي", 11, 9),
          i("فراولة طبيعي", 13, 10),
          i("مانجا طبيعي", 13, 10),
          i("أناناس طبيعي", 13, 10),
          i("مكس بيري طبيعي", 13, 10),
          i("مسفلورا طبيعي", 15, 12, undefined, "new"),
          i("سمر مكس", 16, 13, undefined, "summer"),
        ],
      },
      {
        id: "ice-tea",
        ar: "ايس تي",
        en: "Iced Tea",
        kind: "cold",
        items: [
          i("خوخ", 12, 10),
          i("بيتشي باشن", 12, 10),
          i("مكس ع الطريق", 12, 10),
          i("باس بيري", 12, 10),
          i("بلاك بيري", 12, 10),
        ],
      },
    ],
  },
  {
    id: "sweets",
    ar: "حلويات",
    en: "Sweets",
    sections: [
      {
        id: "donuts",
        ar: "دونتس",
        en: "Donuts",
        kind: "single",
        items: [one("قطعة واحدة", 6), one("6 قطع", 33), one("10 قطع", 50)],
      },
      {
        id: "choco-balls",
        ar: "كرات الشوكولاتة",
        en: "Chocolate Balls",
        kind: "single",
        items: [one("كرة واحدة", 2), one("6 كرات", 10)],
      },
      {
        id: "cookies",
        ar: "كوكيز",
        en: "Cookies",
        kind: "single",
        items: [
          one("كلاسيك", 6),
          one("دبل شوكليت", 6),
          one("ريد ڤيلفيت", 6),
          one("لوتس", 6),
          one("اوريو", 6),
          one("ميني كوكيز", 10),
        ],
      },
      {
        id: "rice-cake",
        ar: "رايس كيك",
        en: "Rice Cake",
        kind: "single",
        items: [one("رايس كيك", 6, "زبدة الفول السوداني / شوكولاتة داكنة / ارز مقرمش")],
      },
      {
        id: "muffin",
        ar: "مافن",
        en: "Muffin",
        kind: "single",
        items: [one("مافن", 6, "دبل شوكلت / اوريو / موز")],
      },
    ],
  },
];

export const menuItemCount = menu.reduce(
  (n, g) => n + g.sections.reduce((k, s) => k + s.items.length, 0),
  0
);

export const tagLabel: Record<Tag, string> = {
  best: "الأكثر مبيعاً",
  new: "جديد",
  summer: "صيفي",
};
