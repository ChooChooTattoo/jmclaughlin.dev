# Scripts

## optimize-images.js

Generates the hero images the profile site serves.

```bash
npm run optimize:images
```

- Reads `images/hero.json`, which holds the hero image's base file name, widths, fallback width (the file for browsers that ignore `srcset`) and the original's dimensions. `components/Hero.tsx` reads the same file.
- Reads the full-size original, `images/<base name>.jpg`, which is not served.
- Writes resized WebP and JPEG variants to `public/`, overwriting files of the same width.
- Once every variant is written, deletes the files in `public/` of widths no longer listed. A failed run deletes nothing.
- Fails if a listed width has no quality setting in the script, or if a variant is over 400 KB.

To change the widths, edit `images/hero.json` and run the script. A new width also needs a quality setting in the script, and the fallback width must be one of the widths. Run it too after replacing the original (update its dimensions in `images/hero.json`) or changing a quality. Commit the changes in `public/`.

It needs `sharp`, a dev dependency that `npm ci` installs.
