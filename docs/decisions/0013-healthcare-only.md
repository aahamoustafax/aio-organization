# 0013. Healthcare only

- **Status:** accepted
- **Date:** 2026-12-05
- **Partly replaces:** ADR 0011 (four areas of work)

## Context

The owner wants the site to show only healthcare, matching the three purposes in the draft
Memorandum: medical supplies for facilities in Afghanistan; prevention, diagnosis and treatment
(thalassemia, mothers and children, emergencies); and medical education for health workers.
The other programs should not appear at all, not even as "Coming soon".

## Decision

- **Only healthcare is shown, as three programs** in the owner's own words (sent 2026-12-05):
  Healthcare Support & Medical Equipment, Life-Saving Healthcare & Humanitarian Assistance, and
  Medical Education & Professional Development. Three panels on `/our-work`, three cards on home.
- The first keeps the `healthcare` slug, the steps and the supply list, so old links still work.
- **Each program can take an image** (`image` in `work.ts`). The owner sent AI-generated images
  (2026-12-05). The home page shows the programs as wide rows, image and text switching sides
  (`ProgramRows`); on `/our-work` the closed panel keeps its line drawing (a photo is unreadable that
  small) and the image sits beside the description when open. A program without an image shows its line drawing instead.
- AI images say so in their alt text. The owner chose (2026-12-06) not to show a visible
  "AI-generated" label on them. The owner chose to keep the training image
  unedited, garbled poster lettering included. An image that implies a partner is edited first: the Ministry of Public Health sign on the
  equipment image is blurred.
- Education, Newcomer families and the Kids Essentials Bank stay in `src/content/work.ts` inside a
  code comment, so their text is kept for later. The "Coming soon" code is removed.
- Hero, mission, About, FAQ and page leads now speak of healthcare in Afghanistan only. The vision
  stays word for word from the Profile. Hamilton remains the head office.

## Consequences

- To bring a program back, move it out of the comment in `work.ts` and rewrite the texts above.
- The mission is no longer the owner-agreed four-area version; confirm the new wording with them.
