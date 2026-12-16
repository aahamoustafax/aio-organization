# 0015. Favicon and search logo from the December logo

- **Status:** accepted
- **Date:** 2026-12-16
- **Partly replaces:** ADR 0012 (the `icon.svg` and `favicon.ico` entries)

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
- Keep these file names, so Google's copy of the icon address stays stable.

## Consequences

- Google picks up a new icon when it next crawls the home page, which can take days to weeks.
  Asking for indexing of the home page in Search Console's URL Inspection speeds it up.
- The header, footer and share image still use the ADR 0012 SVG drawings until they are redrawn
  from the December logo.
