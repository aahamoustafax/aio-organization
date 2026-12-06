# Walkthrough

One line per file we created or changed a lot: what it does, in plain words, and why it exists.
Unreviewed items have an empty box.

- [ ] `public/images/logo.svg`, `logo-white.svg`, `logo-full.svg`, `src/app/icon.svg`: the final round logo (three figures in a crescent) redrawn as sharp, flat drawings: emblem for the header, white emblem for the footer, full logo with the curved name, and the browser-tab icon. The image the client sent is kept in `docs/brand/`.
- [ ] `docs/decisions/0010-new-logo.md`: why the logo was redrawn instead of used as sent, and which file goes where.
- [ ] `docs/decisions/0012-final-logo.md`: why the final logo was redrawn, why the name sits beside it as text, and which file goes where.
- [ ] `src/components/ui/Logo.tsx`: shows the emblem with the organization's name beside it as text. The text is what screen readers announce, so the picture is marked decorative.
- [ ] `src/content/work.ts`: the text for the four areas of work (Healthcare, Education, Newcomer families, Kids Essentials Bank); smaller programs such as thalassemia sit as tiles inside Healthcare. Edit this file to change what the Programs page says. Programs marked `comingSoon: true` (for now everything but Healthcare) show only their name and "Coming soon"; delete that line to show one again.
- [ ] `src/components/sections/ProgramList.tsx`: draws each program as a card that opens when clicked, showing its lists, steps, tiles and goal. Closed, it shows the line drawing; open, the program's image sits beside the description.
- [ ] `src/components/sections/OpenDetailsFromHash.tsx`: when a link points at a program (for example `/our-work#kids-essentials-bank`), opens that card and scrolls to it.
- [ ] `src/components/sections/ProgramIllustration.tsx`: the small line drawings; four new ones (blood drop, mother and child, house, tent).
- [ ] `src/app/[lang]/page.tsx`: the home page, now just headline, mission, program cards and a "Get in touch" band.
- [ ] `src/app/[lang]/contact/page.tsx`: contact details with the street address; the message form is switched off for now.
- [ ] `docs/decisions/0009-new-name-simpler-site.md`: records why we renamed, simplified the site and what we left out of the Kids Essentials Bank (budget, named partners).
- [ ] `docs/decisions/0011-four-streams.md`: why the site went from eight programs to four areas of work, with a shorter mission, after the owner's voice note.
- [ ] `src/components/sections/Hero.tsx`: the home page's opening photo and headline. On desktop the sharp photo sits on the right and melts into its own background, extended behind the text (`src/content/images/hero-kabul-girls-backdrop.jpg`: the photo's left 30%, a brick wall, mirrored, stretched and blurred), so the headline never covers a face.
- [ ] `next.config.ts` (redirects): sends two old WordPress addresses still in Google (`/services`, `/home-2`) to our Our work and home pages, so old links land somewhere useful.
- [ ] `docs/decisions/0013-healthcare-only.md`: why the site now shows only healthcare, as the owner's three programs, each with a spot for an image he will send; the other programs sit in a comment in `src/content/work.ts`, and the "Coming soon" code is gone.
- [ ] `src/components/sections/ProgramRows.tsx` and `ProgramPhoto.tsx`: the home page's programs as big image-and-text rows that swap sides, and the square program image with rounded corners (also used on the Programs page).
- [ ] `src/app/favicon.ico`: the round logo as an old-style icon file (16, 32 and 48 px), because Google and some link previews look for `/favicon.ico` first.
- [ ] `docs/decisions/0014-food-aid.md`: why food aid is now the fourth service (owner's words and AI image, `program-food-aid.jpg`), and why the site says "Our services" instead of "Programs" while the web address `/our-work` stays.
- [ ] `public/images/logo-full-white.svg` and `src/components/layout/Footer.tsx`: the full round logo (stars and the name curved underneath) in white, shown big in the navy footer so the name can be read; the header keeps the small emblem with the name beside it.
- [ ] `src/components/ui/Logo.tsx`: the header and phone menu now show the full round logo (stars and curved name) small, still with the name written beside it so it can be read.
