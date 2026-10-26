// Copies the brand photos from the source folder into /public with readable
// names, resized for the web, and keys the teal background out of the logo
// so it can be "lit" in gold / white / teal from CSS (mask-image).
//
//   node scripts/prepare-images.js [sourceDir]

const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const SRC = process.argv[2] || "C:\\Users\\Saad\\Downloads\\3ataree2";
const OUT = path.join(__dirname, "..", "public");

const photos = {
  "3a_taree2_1642350680_2752559469834592061_5910753916.jpg": "cookies",
  "3a_taree2_1645023612_2774981648761655373_5910753916.jpg": "takeaway-bag",
  "3a_taree2_1645468810_2778716240685713453_5910753916.jpg": "french-vanilla",
  "3a_taree2_1647075607_2792195031381952625_5910753916.jpg": "espresso-machine",
  "3a_taree2_1652957659_2841537261221282533_5910753916.jpg": "carrier-tray",
  "3a_taree2_1653901210_2849452334640105307_5910753916.jpg": "espresso-pour",
  "3a_taree2_1654254468_2852415680719009682_5910753916.jpg": "iced-coffee-vanilla",
  "3a_taree2_1662040836_2917732473309197576_5910753916.jpg": "iced-vanilla-latte",
  "3a_taree2_1662308196_2919975247742610379_5910753916.jpg": "strawberry-smoothie",
  "3a_taree2_1663077815_2926431283106275227_5910753916.jpg": "iced-duo",
  "3a_taree2_1663430652_2929391091938961779_5910753916.jpg": "lemon-mint-mojito",
  "3a_taree2_1664114413_2935126896123432176_5910753916.jpg": "pineapple-smoothie",
  "3a_taree2_1664794812_2940834498488684651_5910753916.jpg": "lotus-milkshake",
  "3a_taree2_1664989723_2942469523399312842_5910753916.jpg": "oreo-milkshake",
  "3a_taree2_1665417024_2946053988188968748_5910753916.jpg": "purple-mojito",
  "3a_taree2_1665594214_2947540360875957689_5910753916.jpg": "iced-lineup",
  "3a_taree2_1666173605_2952400650551327049_5910753916.jpg": "miss-cherry",
  "3a_taree2_1666429718_2954549070357819338_5910753916.jpg": "passion-fruit",
  "3a_taree2_1667037173_2959644776391118676_5910753916.jpg": "nutella-milkshake",
  "3a_taree2_1667235608_2961309366665414666_5910753916.png": "hot-lotus",
  "3a_taree2_1674406806_3021465743245125778_5910753916.jpg": "hot-lotus-2",
  "3a_taree2_1675526407_3030857627361053549_5910753916.png": "sahlab-pistachio",
  "3a_taree2_1677517206_3047557665374207601_5910753916.png": "coffee-splash",
  "3a_taree2_1679382007_3063200751875353501_5910753916.png": "mothers-day",
  "3a_taree2_1680696005_3074223367880406932_5910753916.png": "caramel-duo",
  "3a_taree2_1681409507_3080208657505799588_5910753916.png": "eid-cups",
  "3a_taree2_1682417260_3088662300336558935_5910753916.jpg": "eid-tray",
  "3a_taree2_1682616613_3090334590938920519_5910753916.jpg": "iced-vanilla-blue",
  "3a_taree2_1682753410_3091482125686799200_5910753916.jpg": "morning-pour",
  "3a_taree2_1683447154_3097301678962256327_5910753916.jpg": "passberry",
  "3a_taree2_1683530368_3097999728563395411_5910753916.jpg": "campus-shake",
  "3a_taree2_1683822610_3100451226394292195_5910753916.jpg": "lotus-shake-blue",
  "3a_taree2_1686636009_3124051733513567013_5910753916.jpg": "morning-reward",
  "3a_taree2_1687714209_3133096322995356914_5910753916.jpg": "oreo-blue",
  "3a_taree2_1785237958_3951184539789410950_5910753916.jpg": "emergency",
  "3a_taree2_1790798541_3997830206993223388_5910753916.jpg": "coffee-day",
  "772964706_18442293367193917_4098790611398536557_n.jpg": "menu-hot",
  "778082350_18442293529193917_263942557387113097_n.jpg": "menu-cold",
};

// Teal → transparent. Alpha is the pixel's distance from the teal background,
// normalised against the distance from teal to white, so the white wordmark
// and the gold "COFFEE HOUSE" both come out solid with soft anti-aliased edges.
async function keyLogo(input, output, { crop, bg } = {}) {
  let img = sharp(input);
  if (crop) img = img.extract(crop);
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const [tr, tg, tb] = bg;
  const full = Math.hypot(255 - tr, 255 - tg, 255 - tb) * 0.55;
  for (let i = 0; i < data.length; i += 4) {
    const d = Math.hypot(data[i] - tr, data[i + 1] - tg, data[i + 2] - tb);
    const a = Math.max(0, Math.min(1, (d - 18) / full));
    data[i + 3] = Math.round(a * 255);
    if (a > 0) {
      // un-mix the teal so edges don't carry a green fringe
      data[i] = Math.max(0, Math.min(255, Math.round((data[i] - tr * (1 - a)) / a)));
      data[i + 1] = Math.max(0, Math.min(255, Math.round((data[i + 1] - tg * (1 - a)) / a)));
      data[i + 2] = Math.max(0, Math.min(255, Math.round((data[i + 2] - tb * (1 - a)) / a)));
    }
  }
  await sharp(data, { raw: info }).png().trim({ threshold: 1 }).toFile(output);
  const m = await sharp(output).metadata();
  console.log(`✓ ${path.basename(output)} ${m.width}x${m.height}`);
}

(async () => {
  fs.mkdirSync(path.join(OUT, "photos"), { recursive: true });
  fs.mkdirSync(path.join(OUT, "brand"), { recursive: true });

  for (const [file, name] of Object.entries(photos)) {
    const input = path.join(SRC, file);
    if (!fs.existsSync(input)) { console.warn(`! missing ${file}`); continue; }
    const isMenu = name.startsWith("menu-");
    await sharp(input)
      .resize({ width: isMenu ? 1280 : 1400, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(OUT, "photos", `${name}.jpg`));
    console.log(`✓ photos/${name}.jpg`);
  }

  const logo = path.join(SRC, "518334274_1157698066390751_1460747108073733751_n.jpg");
  const { data } = await sharp(logo).extract({ left: 20, top: 20, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  const teal = [data[0], data[1], data[2]];
  console.log("teal bg:", teal);

  // full lockup (wordmark + COFFEE HOUSE)
  await keyLogo(logo, path.join(OUT, "brand", "logo.png"), { bg: teal });
  // wordmark only — everything above the "COFFEE HOUSE" line
  await keyLogo(logo, path.join(OUT, "brand", "wordmark.png"), {
    bg: teal,
    crop: { left: 0, top: 0, width: 2048, height: 1330 },
  });

  const slogan = path.join(SRC, "Screenshot 2026-10-20 194057.png");
  const sm = await sharp(slogan).metadata();
  const { data: sd } = await sharp(slogan).extract({ left: 8, top: 8, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  await keyLogo(slogan, path.join(OUT, "brand", "slogan.png"), {
    bg: [sd[0], sd[1], sd[2]],
    crop: { left: 0, top: Math.round(sm.height * 0.7), width: sm.width, height: Math.round(sm.height * 0.3) },
  });

  // favicon / app icon: white wordmark on the teal circle, like the cup stickers
  const mark = await sharp(path.join(OUT, "brand", "wordmark.png")).resize({ width: 380 }).toBuffer();
  const circle = Buffer.from(
    `<svg width="512" height="512"><circle cx="256" cy="256" r="256" fill="rgb(${teal.join(",")})"/></svg>`
  );
  await sharp(circle).composite([{ input: mark, gravity: "center" }]).png().toFile(path.join(__dirname, "..", "src", "app", "icon.png"));
  console.log("✓ src/app/icon.png");
})();
