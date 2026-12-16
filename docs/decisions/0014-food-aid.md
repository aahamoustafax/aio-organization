# 0014. Food aid, and "services" instead of "programs"

- **Status:** accepted
- **Date:** 2026-12-06
- **Partly replaces:** ADR 0013 (healthcare only)

## Context

The owner asked (2026-12-06) to add a fourth area of work, food aid, with their own title,
description and an AI-generated image, and to call the work "services" rather than "programs".

## Decision

- **Food Aid and Hunger Relief** is added as the fourth service (`food-aid` in `work.ts`), in the
  owner's words, for Afghanistan, with the "essentials" line drawing. Its image is AI-generated
  and its alt text says so, like the other three (no visible label, ADR 0013).
- Visible labels say **"Our services"** instead of "Programs" (menu, footer, home, `/our-work`), and
  the page leads list the four services. The address `/our-work` and the code names (`programs`,
  `ProgramRows`) stay, so links and code do not change.
- The hero, mission, About page and the `/our-work` title still speak of healthcare only. Food aid
  is not in the draft Memorandum's three purposes; rewording those needs the owner's OK.

## Consequences

- The image shows a child's face. It is AI-generated, so no real child is shown, but it must not be
  swapped for a real photo of a child without recorded consent.
- **Update 2026-12-11:** the mission (home and About) now uses the owner's new, shorter wording, which
  includes food aid. The hero, About intro and `/our-work` title still speak of healthcare only.
