// Shelf versions of the cut-outs: drop thin pour-streams / straws-only rows
// above the cup so every drink lines up at the same scale.  node scripts/shelf-cutouts.js
const sharp = require("sharp");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "cutouts");
const names = [
  "french-vanilla", "hot-lotus", "sahlab-pistachio", "iced-coffee-vanilla",
  "lotus-milkshake", "nutella-milkshake", "oreo-milkshake",
];
// the Sahlab shot has a "New" sign above the cup: cut until the row is cup-wide
const minWidth = { "sahlab-pistachio": 0.8 };

(async () => {
  for (const n of names) {
    const file = path.join(dir, `${n}.webp`);
    const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const rows = [];
    for (let y = 0; y < info.height; y++) {
      let c = 0;
      for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * 4 + 3] > 128) c++;
      rows.push(c);
    }
    const widest = Math.max(...rows);
    // first row that is at least 35% as wide as the cup's widest row
    const top = Math.max(0, rows.findIndex((c) => c > widest * (minWidth[n] ?? 0.35)) - Math.round(info.height * (minWidth[n] ? -0.025 : 0.015)));
    await sharp(file)
      .extract({ left: 0, top, width: info.width, height: info.height - top })
      .trim({ threshold: 1 })
      .webp({ quality: 88, alphaQuality: 92 })
      .toFile(path.join(dir, `shelf-${n}.webp`));
    console.log(`✓ shelf-${n}.webp (cut ${top}px)`);
  }
})();
