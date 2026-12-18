# 0016. Online giving in a popup, through Zeffy, before CRA registration

- **Status:** accepted
- **Date:** 2026-12-18

## Context

AIO has opened its bank account and wants to take donations online now, without sending donors to
another site. It is still not a CRA-registered charity, so it cannot issue tax receipts, and
CanadaHelps only accepts registered charities. ADR 0004 had deferred online giving until
registration.

Zeffy accepts Canadian non-profits that are not yet registered charities, as long as they have a
bank account in their own name. It charges the organization no fees (donors are asked for an
optional tip), takes cards, Apple Pay and Google Pay, supports monthly giving, and issues CRA
receipts once the organization is registered. Donors outside Canada can give by card or wallet;
gifts are charged in CAD and their bank converts. Stripe directly would give full control of the
look but costs 2.9% + 30¢ per gift, which the owner rejected ("we need every dollar"). Fundraise Up, whose popup checkout was the model the
owner liked, takes a share of every gift.

## Decision

Every Donate button (header, mobile menu, Donate page) is one `DonateButton` Client Component. When
`site.donationForm` holds Zeffy's embed URL, the button opens that form in a native `<dialog>` over
the current page, inside an iframe with `allow="payment"` so wallets work. The form loads on first
open only. A navy heading band in the site's own type sits above the form, so only the form itself
is Zeffy's (set its logo and colour to AIO's in Zeffy). Without a form, or without JavaScript, the
button is a plain link to `/donate`.

- No payment code and no third-party script on our side: the form, card fields and wallets are
  Zeffy's, inside their iframe.
- `donationFormUrl` (`src/lib/donations.ts`) only accepts https URLs on zeffy.com, so a typo cannot
  frame another site.
- Switching provider later means changing the allowed hosts and the URL.

This supersedes ADR 0004's "after CRA registration" timing. Its other choices stand.

## Consequences

- Going live is a one-line content change once the Zeffy account is verified.
- The Donate page switches to its online copy (`pages.donate.online`) by itself.
- Apple Pay inside a cross-origin iframe needs Safari's support for the Payment Request API there;
  check it on a real iPhone before launch. If wallets don't appear, link to Zeffy's page instead.
- When live: update the Privacy page to say Zeffy processes donations, and switch on tax receipts
  in Zeffy once AIO is registered.
