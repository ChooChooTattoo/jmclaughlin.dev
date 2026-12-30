#!/usr/bin/env node

/**
 * Generates the resized hero images served from public/ out of the
 * full-size original in images/, which is never served or changed, then
 * deletes the files of widths no longer listed in images/hero.json.
 *
 * Usage: npm run optimize:images
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const { baseName, widths } = require('../images/hero.json');

const ORIGINAL = path.join(__dirname, `../images/${baseName}.jpg`);
const PUBLIC_DIR = path.join(__dirname, '../public');
const MAX_BYTES = 400_000;

/**
 * Encoding quality for each width listed in images/hero.json.
 * 1320 is what sizes="100vw" selects on the widest portrait phones (440 CSS
 * px at 3x), and stays within 150 KB. The hero crops to the screen's height,
 * so phones still upscale it: a sharper file would break that limit. Quality
 * drops as width grows: extra pixels hide compression, and size stays in budget.
 */
const QUALITIES = {
  640: { webp: 70, jpeg: 70 },
  1320: { webp: 50, jpeg: 55 },
  1920: { webp: 50, jpeg: 55 },
  2560: { webp: 35, jpeg: 45 },
};

function assertEveryWidthHasQuality() {
  const missing = widths.filter((width) => !QUALITIES[width]);
  if (missing.length > 0) {
    throw new Error(
      `No quality setting for width ${missing.join(', ')}, listed in images/hero.json. Add it to QUALITIES in scripts/optimize-images.js.`,
    );
  }
}

async function writeVariant(width, extension, encode) {
  const name = `${baseName}-${width}.${extension}`;
  const data = await encode(sharp(ORIGINAL).resize({ width })).toBuffer();

  if (data.length > MAX_BYTES) {
    throw new Error(`${name} is ${data.length} bytes, over the ${MAX_BYTES} limit. Lower its quality.`);
  }
  fs.writeFileSync(path.join(PUBLIC_DIR, name), data);
  console.log(`${name}: ${(data.length / 1000).toFixed(0)} KB`);
}

/** Deletes the hero files in public/ whose width is no longer listed. */
function deleteOutdatedFiles() {
  const heroFile = new RegExp(`^${RegExp.escape(baseName)}-(\\d+)\\.(webp|jpg)$`);

  for (const name of fs.readdirSync(PUBLIC_DIR)) {
    const width = heroFile.exec(name)?.[1];
    if (width && !widths.includes(Number(width))) {
      fs.unlinkSync(path.join(PUBLIC_DIR, name));
      console.log(`${name}: deleted, width no longer listed`);
    }
  }
}

async function main() {
  assertEveryWidthHasQuality();
  for (const width of widths) {
    const { webp, jpeg } = QUALITIES[width];
    await writeVariant(width, 'webp', (image) => image.webp({ quality: webp, effort: 6 }));
    await writeVariant(width, 'jpg', (image) => image.jpeg({ quality: jpeg, mozjpeg: true }));
  }
  deleteOutdatedFiles();
  console.log('Done. Commit the changes in public/.');
}

main().catch((error) => {
  console.error('Image optimization failed:', error.message);
  process.exitCode = 1;
});
