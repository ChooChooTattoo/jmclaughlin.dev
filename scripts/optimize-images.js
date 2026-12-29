#!/usr/bin/env node

/**
 * Generates the resized hero images served from public/ out of the
 * full-size original in images/, which is never served or changed.
 *
 * Usage: npm run optimize:images
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ORIGINAL = path.join(__dirname, '../images/pictured-rocks.jpg');
const PUBLIC_DIR = path.join(__dirname, '../public');
const MAX_BYTES = 400_000;

/**
 * Keep the widths in step with the srcset in components/Hero.tsx.
 * 1320 is what sizes="100vw" selects on the widest portrait phones (440 CSS
 * px at 3x), and stays within 150 KB. The hero crops to the screen's height,
 * so phones still upscale it: a sharper file would break that limit. Quality
 * drops as width grows: extra pixels hide compression, and size stays in budget.
 */
const VARIANTS = [
  { width: 640, webp: 70, jpeg: 70 },
  { width: 1320, webp: 50, jpeg: 55 },
  { width: 1920, webp: 50, jpeg: 55 },
  { width: 2560, webp: 35, jpeg: 45 },
];

async function writeVariant(width, extension, encode) {
  const name = `${path.parse(ORIGINAL).name}-${width}.${extension}`;
  const data = await encode(sharp(ORIGINAL).resize({ width })).toBuffer();

  if (data.length > MAX_BYTES) {
    throw new Error(`${name} is ${data.length} bytes, over the ${MAX_BYTES} limit. Lower its quality.`);
  }
  fs.writeFileSync(path.join(PUBLIC_DIR, name), data);
  console.log(`${name}: ${(data.length / 1000).toFixed(0)} KB`);
}

async function main() {
  for (const { width, webp, jpeg } of VARIANTS) {
    await writeVariant(width, 'webp', (image) => image.webp({ quality: webp, effort: 6 }));
    await writeVariant(width, 'jpg', (image) => image.jpeg({ quality: jpeg, mozjpeg: true }));
  }
  console.log('Done. Commit the generated files in public/.');
}

main().catch((error) => {
  console.error('Image optimization failed:', error.message);
  process.exitCode = 1;
});
