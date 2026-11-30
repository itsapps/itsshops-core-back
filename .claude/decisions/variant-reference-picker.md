# Variant references use core's own picker (plugin-level input, `to: [productVariant]` only)

**Status:** Active
**Date:** 2026-11-30

## Context

Sanity's reference search matches only fields on the target document and doesn't follow
references. A `productVariant` without an own title (the title comes from its product — the normal
case for wines) has no text the search can hit, so editors couldn't find it by its product's name
in any variant reference (discount selectors, bundle items, variant lists, customer modules). A
denormalised search field on the variant (kept in sync on every product publish) had been left
out on 2026-11-12 — it needs a writer for every product rename.

## Decision

- An own reference input (`components/references/VariantReferenceInput.tsx`) whose GROQ query
  follows `product->` (title, internal name) plus vintage, SKU and option titles
  (`utils/variantSearch.ts`). No stored extra data.
- Registered as the plugin-level `form.components.input` (`VariantReferenceInputSwitch`), not per
  field: customer schemas get it without wiring, and a field-level `components` would replace the
  type's components (see `InheritanceField`).
- Only references whose `to` is **exactly** `[productVariant]` (owner, 2026-11-30). A data check of
  the shop datasets found one internal link to a variant in total; every other variant reference
  sits in a variant-only field. Multi-`to` references (internal links) keep Sanity's input.
- Published variants only (no `_strengthenOnPublish` draft refs), like the Product Manager and the
  `bundleItem` filter. The field's `options.filter` (string or function) is applied as written.
- Writes Sanity's own select patch (`set(schemaType.name, ['_type'])`, `_weak` by
  `schemaType.weak`), never `set({ _type: 'reference', … })`: aliased members (`variantLink`)
  would get the wrong `_type` and weak discount refs would lose `_weak`.

## Consequences

- Sanity's global search (top bar) still can't find untitled variants by product name — that would
  still need the denormalised field.
- The picker mirrors Sanity's behaviour by hand (edit state via `focusPath[0] === '_ref'`, open
  button listing all allowed variants, change indicator); a Sanity upgrade that changes the
  reference input's contract can need a follow-up here.
- Extending to internal links later is additive: detect when every other `to` type has a `title`,
  search those on `title[].value`, pass all `to` types.
