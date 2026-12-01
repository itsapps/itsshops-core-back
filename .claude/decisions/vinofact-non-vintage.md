# Non-vintage wines: literal "N.V." from VinoFact, per-shop switch, read-only vintage

**Status:** Active
**Date:** 2026-11-30

## Context

VinoFact marks a wine as non-vintage (`nonVintage`, a cuvée across years) and separately as
`hide_vintage` (the vintage exists but VinoFact's own output hides it). Its `year` defaults to
2022, so an N.V. wine arrives with a leftover year. `wine.vintage` in Sanity was a free string,
written from `year` and editable by hand, so N.V. wines showed "2022" or hand spellings ("NV").
Not every winery wants "N.V." shown, and the vintage is part of the variant slug.

## Decision

- **"N.V." is stored as the literal text `"N.V."` in `wine.vintage`.** It reads the same in every
  locale (no translation), and every display path picks it up like a year. N.V. is a wine
  category, not a missing vintage.
- **`nonVintage` beats `year`**, whatever the switch says (because of the 2022 default).
- **`hide_vintage` is ignored**, as VinoFact's own shop connectors do: it controls VinoFact's titles
  and fact sheets. A shop needs the vintage to tell variants apart, for the ERP mapping and on the
  invoice.
- **Per-shop switch `shopSettings.showNonVintage`, default off** (group `vinofact`, only with
  `shop.vinofact`). Off: an N.V. wine gets no vintage. Default off so existing shops don't change
  slugs until the winery opts in. The group holds later VinoFact options.
- **One rule, one helper** (`utils/vintage.ts` `vintageFromVinofact`, switch as a parameter), used
  by every writer; core-front keeps a copy (`src/shared/vintage.ts`).
- **`wine.vintage` is read-only for VinoFact wines** (object has a `vinofactWineId`); shops without
  VinoFact keep typing it. Corrections happen in VinoFact, then the wine is re-picked (or the
  roll-out CLI `itsshops sanity vinofact-vintages` refreshes all). No per-wine override (accepted).
- **A new N.V. bottling is switched, not added:** the existing variant is pointed at the new
  VinoFact wine (`WineSelector`), keeping URL, price and ERP mapping. Bottlings that must differ in
  orders get different SKUs. Two N.V. variants of one product with the same volume can't be told
  apart (vintage × volume picker), so the Studio warns — with the switch off as well.
- **"N.V." sorts after the years**, then no vintage (`VINTAGE_ORDER`, `compareVintage`), so the
  representative variant stays the newest vintage. Slugs carry it (`…-750ml-n-v`).
- **Changed vintage slugs get no redirects** when a live shop turns the switch on or refreshes
  vintages (owner, 2026-11-30).

## Consequences

- Turning the switch on (or running the refresh) on a live shop changes URLs of affected variants
  without redirects.
- Editors can't fix a wrong vintage in the Studio; the fix goes through VinoFact.
- How it works in detail: `architecture/schemas.md` → "Wine vintage"; core-front
  `data-layer.md` (vintage order) and `cli.md` (`vinofact-vintages`).
