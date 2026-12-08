# Gentle Family Dentistry website

Static redesign of gentlefamilydentistryaz.com. Open `index.html` in a browser.

- 230 pages, same URLs as the live site (for example `dental-services/dental-implants/`)
- `assets/site.css`: colors, fonts and layout. Colors are at the top under `:root`.
- `assets/site.js`: menus, video player, gallery, opening hours, blog search
- `assets/media/`: optimized images. `assets/uploads/`: original images, videos and PDFs.
- `_build/`: `content.json` (text) and `build.mjs` (templates). After editing, run `node _build/build.mjs`.
- `_old-version/`: the previous 7-page version. Do not upload `_build` or `_old-version`.
