// Clean crops of the social posts, cutting away the caption band and the
// icon strip so the photographs can be used large.  node scripts/crop-photos.js
const sharp = require("sharp");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "photos");
// [source, output, top%, bottom%] — vertical keep-range as a share of the height
const crops = [
  ["espresso-pour", "clean-espresso-pour", 0, 0.86],
  ["takeaway-bag", "clean-takeaway-bag", 0, 0.9],
  ["carrier-tray", "clean-carrier-tray", 0, 0.88],
  ["espresso-machine", "clean-espresso-machine", 0.12, 0.82],
  ["iced-lineup", "clean-iced-lineup", 0, 0.87],
  ["cookies", "clean-cookies", 0, 0.8],
];

(async () => {
  for (const [src, out, t, b] of crops) {
    const file = path.join(dir, `${src}.jpg`);
    const { width, height } = await sharp(file).metadata();
    const top = Math.round(height * t);
    await sharp(file)
      .extract({ left: 0, top, width, height: Math.round(height * b) - top })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(path.join(dir, `${out}.jpg`));
    console.log(`✓ ${out}.jpg`);
  }
})();
