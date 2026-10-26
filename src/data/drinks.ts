// Signature drinks — names, photos and lines taken from the brand's own posts.
// `from` is the smallest price on the printed menu for that drink.

export type DrinkCategory = "hot" | "iced" | "shake" | "mojito" | "smoothie" | "tea";

export type Drink = {
  en: string;
  enSub?: string;
  ar: string;
  cat: DrinkCategory;
  from?: number;
  line: string;
  photo: string;
  tag?: "best" | "new";
};

export const categories: { id: DrinkCategory | "all"; ar: string }[] = [
  { id: "all", ar: "الكل" },
  { id: "hot", ar: "ساخن" },
  { id: "iced", ar: "قهوة مثلجة" },
  { id: "shake", ar: "ميلك شيك" },
  { id: "mojito", ar: "موهيتو" },
  { id: "smoothie", ar: "سموذي" },
  { id: "tea", ar: "ايس تي" },
];

export const drinks: Drink[] = [
  { en: "Vanilla", enSub: "French", ar: "فرنش ڤانيلا", cat: "hot", from: 6, line: "الأكثر طلباً على الساخن", photo: "/photos/french-vanilla.jpg", tag: "best" },
  { en: "Lotus", enSub: "Hot", ar: "هوت لوتس", cat: "hot", from: 8, line: "بردت؟ اعطيها هوت لوتس و روق", photo: "/photos/hot-lotus.jpg" },
  { en: "Caramel", enSub: "Macchiato", ar: "كراميل مكياتو", cat: "hot", from: 9, line: "مشروب الكراميل المفضّل؟!", photo: "/photos/caramel-duo.jpg" },
  { en: "Sahlab", enSub: "Pistachio", ar: "سحلب بالفستق", cat: "hot", line: "بدفّي القلب!", photo: "/photos/sahlab-pistachio.jpg", tag: "new" },
  { en: "Vanilla", enSub: "Iced · Latte", ar: "ايس ڤانيلا لاتيه", cat: "iced", from: 12, line: "انتعاش لا يُضاهى", photo: "/photos/iced-vanilla-latte.jpg", tag: "best" },
  { en: "Coffee", enSub: "Iced", ar: "ايس كوفي", cat: "iced", from: 7, line: "شيرينج از كيرينج يا جماعة.. جيب الك وللشلة", photo: "/photos/iced-lineup.jpg" },
  { en: "Vanilla", enSub: "Iced Coffee with", ar: "ايس ڤانيلا", cat: "iced", from: 7, line: "الكاسة اللي باليمين الك.. واللي بالشمال لمين؟", photo: "/photos/iced-coffee-vanilla.jpg" },
  { en: "Lotus", enSub: "Milkshake", ar: "ميلك شيك لوتس", cat: "shake", from: 12, line: "نكهة بتفوق توقعاتك!", photo: "/photos/lotus-milkshake.jpg" },
  { en: "Oreo", enSub: "Milkshake", ar: "ميلك شيك اوريو", cat: "shake", from: 11, line: "السعادة في كوب!", photo: "/photos/oreo-milkshake.jpg" },
  { en: "Nutella", enSub: "Milkshake", ar: "ميلك شيك نوتيلا", cat: "shake", from: 12, line: "ما تستنى حدا يعزمك.. اعزم حالك", photo: "/photos/nutella-milkshake.jpg" },
  { en: "Lemon Mint", enSub: "Mojito", ar: "موهيتو ليمون ونعنع", cat: "mojito", from: 12, line: "يا بتاع النعنع يا منعنع", photo: "/photos/lemon-mint-mojito.jpg" },
  { en: "Purple", enSub: "Bubble Gum Mojito", ar: "موهيتو بيربل", cat: "mojito", from: 12, line: "حرك و اشرب و تمتع بمزيج خرافي من النكهات", photo: "/photos/purple-mojito.jpg" },
  { en: "Miss Cherry", enSub: "Cherry Mojito", ar: "موهيتو كرز", cat: "mojito", from: 12, line: "بدها موهيتو بهالشوب! منشن صاحبك مدمن الموهيتو", photo: "/photos/miss-cherry.jpg" },
  { en: "Strawberry", enSub: "Smoothie", ar: "سموذي فراولة طبيعي", cat: "smoothie", from: 10, line: "قعدة الرواق بدها هيك رفيق", photo: "/photos/strawberry-smoothie.jpg" },
  { en: "Pineapple", enSub: "Smoothie", ar: "سموذي أناناس طبيعي", cat: "smoothie", from: 10, line: "الأناناس ضروري مع هالشمسات", photo: "/photos/pineapple-smoothie.jpg" },
  { en: "Passion Fruit", enSub: "Iced", ar: "مسفلورا", cat: "iced", from: 9, line: "بعد المحاضرة بستناك عند الدرجات", photo: "/photos/passion-fruit.jpg" },
  { en: "Passberry", enSub: "Iced Tea", ar: "ايس تي باس بيري", cat: "tea", from: 10, line: "استمتع بانتعاش الباشن فروت والرازبيري!", photo: "/photos/passberry.jpg" },
];

// Background-removed cups trimmed to one scale (scripts/shelf-cutouts.js) —
// only the cleanest cut-outs, no hands, so they line up on one shelf.
const shelfNames = [
  "french-vanilla", "hot-lotus", "sahlab-pistachio", "iced-coffee-vanilla",
  "lotus-milkshake", "nutella-milkshake", "oreo-milkshake",
];

export const shelf = shelfNames.map((n) => ({
  drink: drinks.find((d) => d.photo === `/photos/${n}.jpg`)!,
  src: `/cutouts/shelf-${n}.webp`,
}));

export const gallery: { src: string; alt: string; tall?: boolean }[] = [
  { src: "/photos/coffee-splash.jpg", alt: "السعادة بسيطة.. كوب قهوة ورفقة حلوة", tall: true },
  { src: "/photos/takeaway-bag.jpg", alt: "كيس وكاسة ع الطريق" },
  { src: "/photos/lotus-shake-blue.jpg", alt: "ميلك شيك لوتس", tall: true },
  { src: "/photos/espresso-machine.jpg", alt: "إسبريسو ع الطريق" },
  { src: "/photos/iced-duo.jpg", alt: "ايس كوفي و ايس ڤانيلا" },
  { src: "/photos/morning-reward.jpg", alt: "مكافأة كل صباح", tall: true },
  { src: "/photos/purple-mojito.jpg", alt: "موهيتو بيربل" },
  { src: "/photos/eid-tray.jpg", alt: "مشروبك الأول بعد العيد" },
  { src: "/photos/hot-lotus-2.jpg", alt: "كوب من المتعة", tall: true },
  { src: "/photos/carrier-tray.jpg", alt: "تطلع لفة بالسيارة؟" },
  { src: "/photos/oreo-blue.jpg", alt: "ميلك شيك اوريو", tall: true },
  { src: "/photos/lemon-mint-mojito.jpg", alt: "موهيتو ليمون ونعنع" },
  { src: "/photos/emergency.jpg", alt: "في حالات الطوارئ اكسر الزجاج", tall: true },
  { src: "/photos/strawberry-smoothie.jpg", alt: "سموذي فراولة" },
  { src: "/photos/caramel-duo.jpg", alt: "مشروب الكراميل المفضل" },
  { src: "/photos/campus-shake.jpg", alt: "الدوام بزعلك ومشروبك براضيك", tall: true },
  { src: "/photos/espresso-pour.jpg", alt: "مصدع وبدك قهوة؟" },
  { src: "/photos/sahlab-pistachio.jpg", alt: "سحلب بالفستق", tall: true },
  { src: "/photos/pineapple-smoothie.jpg", alt: "سموذي أناناس" },
  { src: "/photos/eid-cups.jpg", alt: "بلفّتكم للعيد ميلوا على ع الطريق" },
  { src: "/photos/iced-vanilla-blue.jpg", alt: "انتعاش لا يضاهى", tall: true },
  { src: "/photos/miss-cherry.jpg", alt: "ميس شيري" },
  { src: "/photos/cookies.jpg", alt: "كوكيز شوكولاتة" },
  { src: "/photos/morning-pour.jpg", alt: "صباح الجرعات الإضافية من الكافيين", tall: true },
  { src: "/photos/passberry.jpg", alt: "ايس تي باس بيري" },
  { src: "/photos/iced-lineup.jpg", alt: "شيرينج از كيرينج" },
  { src: "/photos/nutella-milkshake.jpg", alt: "ميلك شيك نوتيلا", tall: true },
  { src: "/photos/passion-fruit.jpg", alt: "ايس باشن فروت" },
  { src: "/photos/mothers-day.jpg", alt: "دافئة ككوب من الحب يا أمي", tall: true },
  { src: "/photos/coffee-day.jpg", alt: "اليوم العالمي للقهوة" },
  { src: "/photos/iced-vanilla-latte.jpg", alt: "ايس ڤانيلا لاتيه" },
  { src: "/photos/french-vanilla.jpg", alt: "فرنش ڤانيلا" },
  { src: "/photos/lotus-milkshake.jpg", alt: "ميلك شيك لوتس" },
  { src: "/photos/oreo-milkshake.jpg", alt: "ميلك شيك اوريو" },
  { src: "/photos/hot-lotus.jpg", alt: "هوت لوتس" },
  { src: "/photos/iced-coffee-vanilla.jpg", alt: "ايس كوفي مع ڤانيلا" },
];
