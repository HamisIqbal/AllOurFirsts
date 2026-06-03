// ============================================================================
//  OPTIMIZE IMAGES  —  run this after adding new photos to public/images
// ============================================================================
//
//  Usage:   npm run optimize-images
//
//  What it does:
//   • Resizes any oversized photo down to a sensible web size (max 1200px on
//     the longest side) WITHOUT cropping — the whole picture is kept.
//   • Re-compresses it so it loads fast.
//   • Backs up the untouched original to  _image-originals-backup/  the first
//     time a file is optimized (that folder is never deployed).
//
//  It is SAFE to run as often as you like: images that are already optimized
//  are skipped, so quality never degrades from running it again.
// ============================================================================

import sharp from "sharp";
import {
  readdirSync,
  statSync,
  mkdirSync,
  copyFileSync,
  writeFileSync,
  readFileSync,
  existsSync,
} from "fs";
import path from "path";

const DIR = "public/images";
const BACKUP = "_image-originals-backup";

// Files to leave completely alone (e.g. the hero banner has fine text that
// must stay sharp, so it should be exported at the right size by hand).
const SKIP = new Set(["hero-main.webp"]);

// Per-file overrides. Anything not listed uses DEFAULT.
const RULES = {
  // The logo only ever shows tiny (header / footer / favicon).
  "logo.webp": { max: 256, q: 86, budgetKb: 15 },
};
const DEFAULT = { max: 1200, q: 80, budgetKb: 150 };

function ruleFor(name) {
  if (SKIP.has(name)) return null;
  return RULES[name] || DEFAULT;
}

function encode(pipeline, ext, q) {
  if (ext === ".png") return pipeline.png({ compressionLevel: 9 });
  if (ext === ".jpg" || ext === ".jpeg") return pipeline.jpeg({ quality: q, mozjpeg: true });
  return pipeline.webp({ quality: q }); // .webp (recommended)
}

if (!existsSync(DIR)) {
  console.error(`Folder "${DIR}" not found — run this from the project root.`);
  process.exit(1);
}

const files = readdirSync(DIR).filter((f) => /\.(webp|jpe?g|png)$/i.test(f));
let before = 0;
let after = 0;
let changed = 0;
let skipped = 0;

for (const name of files) {
  const rule = ruleFor(name);
  const full = path.join(DIR, name);
  const sizeKb = Math.round(statSync(full).size / 1024);

  if (!rule) {
    skipped++;
    continue;
  }

  const input = readFileSync(full);
  const meta = await sharp(input).metadata();
  const longest = Math.max(meta.width, meta.height);

  // Already small enough? Skip — this is what makes re-runs harmless.
  if (longest <= rule.max && sizeKb <= rule.budgetKb) {
    skipped++;
    continue;
  }

  // Back up the true original once (never overwrite an existing backup).
  const backupPath = path.join(BACKUP, DIR, name);
  if (!existsSync(backupPath)) {
    mkdirSync(path.dirname(backupPath), { recursive: true });
    copyFileSync(full, backupPath);
  }

  const ext = path.extname(name).toLowerCase();
  const buf = await encode(
    sharp(input).resize({ width: rule.max, height: rule.max, fit: "inside", withoutEnlargement: true }),
    ext,
    rule.q
  ).toBuffer();
  const nm = await sharp(buf).metadata();
  writeFileSync(full, buf);

  const newKb = Math.round(buf.length / 1024);
  before += sizeKb;
  after += newKb;
  changed++;
  console.log(`  ${name}: ${meta.width}x${meta.height} ${sizeKb}KB  ->  ${nm.width}x${nm.height} ${newKb}KB`);
}

console.log(`\nOptimized ${changed} image(s); skipped ${skipped} already-optimized.`);
if (changed) {
  console.log(`Saved ${before - after}KB (${Math.round((1 - after / before) * 100)}% on the changed files).`);
  console.log(`Originals backed up under ${BACKUP}/`);
}
