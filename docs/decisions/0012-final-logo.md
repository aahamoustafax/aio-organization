# 0012. Final logo: round emblem with three figures

- **Status:** accepted
- **Date:** 2026-11-30
- **Replaces:** ADR 0010 (star-and-swoosh logo)

## Context

The client sent the final logo (`docs/brand/azan-logo-final.jpg`): two navy figures and one orange
figure inside a navy crescent, a star on each side, and "AZAN INTERNATIONAL ORGANIZATION" curved
around the bottom. Like the last one, it is a raster image on a white background. It is also round,
so the curved name would be about 3 px tall in the header, and some of its letters are uneven.

## Decision

- **Redraw it as flat SVG** in two colours taken from the file: navy `#022D7B` and orange
  `#FC670B`. The shapes were traced by hand over the original. Where the orange figure crosses the
  navy one there is a see-through gap, so it works on any background. The curved name is Inter
  Medium, narrowed and turned into outlines.
- **Show the name as real text next to the emblem** in the header, mobile menu, footer and share
  image. It can be read at any size, and screen readers get it as text (the emblem is decorative).
- **Same four file names:**
  - `public/images/logo-full.svg`: the full logo with stars and the curved name, for large uses and
    search engines (structured data).
  - `public/images/logo.svg`: the emblem only (figures and crescent). Since 2026-12-06 (owner's
    call) the header and menu show `logo-full.svg` at the same small size instead, name text kept beside it.
  - `public/images/logo-white.svg`: the same, with the navy parts in white, for the share image.
  - `public/images/logo-full-white.svg`: the full logo with the navy parts in white. Since
    2026-12-06 (owner's call) the navy footer shows it 160 px tall, where the curved name can be
    read, in place of the emblem with the name beside it.
  - `src/app/icon.svg`: the browser-tab icon, the emblem on a white rounded tile so it shows on
    light and dark tab bars.
  - `src/app/favicon.ico`: the same tile at 16, 32 and 48 px, for search engines and tools that
    only look for `/favicon.ico`. Redraw it whenever `icon.svg` changes.
- Sizes: full logo 64/80 px tall in the header (phone/larger), which is 96 px tall (owner, 2026-12-06,
  so the logo shows); full logo 160 px in the footer.

## Consequences

- Sharp at any size, small files (about 1.5 KB for the emblem, 11 KB for the full logo).
- The navy and orange sit well beside the site's navy and saffron; no design tokens changed.
- If the client later sends official vector files, replace these four files and keep their names.
