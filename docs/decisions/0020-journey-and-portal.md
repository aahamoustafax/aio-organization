# 0020. Program map, giving journey and volunteer portal

The map shows the Hamilton office and a country-level planning marker in Afghanistan. Its arc illustrates a connection, with no shipment data, person locations or analytics. A local SVG uses Natural Earth 1:110m land from world-atlas 2.0.2, clipped north of Antarctica in an equirectangular projection. The conversion is offline, with no new runtime package. The labels stay readable in RTL layouts while coordinates stay fixed.

The giving journey describes a proposed medical supply project. It is independent of payment status, uses native disclosures and links back to the existing gift form, preserving the visitor's choice. Localized additions are in src/i18n/journey.json.

While intake is closed, the account page offers an in-memory hours preview with no login, record submission or certificate issuance. When configured, only approved minutes drive private recognition. Filters apply after server-side access checks, with no search terms in URLs or analytics. Provisioning and private activation remain separate as documented in ADR 0019.

## Map data distribution license

Copyright 2013-2019 Michael Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
