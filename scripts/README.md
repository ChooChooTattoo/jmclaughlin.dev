# Scripts

## optimize-images.js

Generates the hero images the profile site serves.

```bash
npm run optimize:images
```

- Reads the full-size original, `images/pictured-rocks.jpg`, which is not served.
- Writes resized WebP and JPEG variants to `public/`, overwriting files of the same width. Delete the files of a width you remove.
- Fails if a variant is over 400 KB.

Run it after replacing the original, or after changing the widths or qualities in the script. Widths must match the ones in `components/Hero.tsx`. Commit the generated files.

It needs `sharp`, a dev dependency that `npm ci` installs.
