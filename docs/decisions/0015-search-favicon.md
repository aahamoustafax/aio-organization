# 0015. December logo on the site, favicon and search

- **Status:** accepted
- **Date:** 2026-12-16
- **Replaces:** ADR 0012 (round emblem with three figures)

## Context

Google Search still showed a black cross as the site's icon, left over from the old WordPress
site. Google Search does not use SVG favicons, and our `favicon.ico` held only 16 and 32 px
images, below the 48 px Google recommends, so Google had no icon it liked better than the old one.
The owner also sent a newer final logo (`docs/brand/azan-logo-final-2026-12.jpg`): a blue and an
orange figure held by two hands, "AIO", two stars and the curved name.

## Decision

- **Icons are raster images made from the December logo**, the whole round logo on white:
  - `src/app/icon.png` (512 px): the icon Google Search and browsers use.
  - `src/app/apple-icon.png` (180 px): home-screen icon on phones.
  - `src/app/favicon.ico` (16, 32 and 48 px): for tools that only ask for `/favicon.ico`.
  - `public/images/logo-search.png` (512 px): the `logo` in the NGO structured data.
- `src/app/icon.svg` is removed: it was the older emblem, and browsers prefer an SVG icon when
  there is one.
- **The site uses the December logo too** (owner, 2026-12-16): `public/images/logo-final.png`
  (640 px), the whole logo on a white disc with a see-through outside, so the one file works on
  white and on navy. It is used in the header and menu (small, name beside it), the navy footer
  (160 px, where the curved name can be read) and the share image. The four ADR 0012 SVG
  drawings are removed. It is a raster image because the owner sent no vector file.
- Keep these file names, so Google's copy of the icon address stays stable.

## Consequences

- Google picks up a new icon when it next crawls the home page, which can take days to weeks.
  Asking for indexing of the home page in Search Console's URL Inspection speeds it up.
- If the owner later sends a vector file, replace `logo-final.png` and the icons from it.
