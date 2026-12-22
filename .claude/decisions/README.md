# Decisions (ADRs)

One file per non-obvious decision, named `<slug>.md`. Format: `# <title>`, then `Status` / `Date`,
then `Context` / `Decision` / `Consequences`. Only record a decision that's actually evidenced and
that future-you would otherwise re-litigate.

- [sanity-6-platform.md](sanity-6-platform.md) — on Sanity 6 / @sanity/ui v4 / React 19
- [menu-levels-as-types.md](menu-levels-as-types.md) — one menu item type per level (`menuItem`,
  `menuItem1`, …); `maxDepth` counts levels incl. the top level, in both cores.
- [feature-tagged-schemas.md](feature-tagged-schemas.md) — gate schemas/structure/actions with a
  `.feature` tag + the registry, not branches.
- [typegen-coexists-with-handwritten-types.md](typegen-coexists-with-handwritten-types.md) — the
  generated `sanity.types.ts` is load-bearing alongside the hand-written types; resync with
  `npm run types`.
- [named-file-types.md](named-file-types.md) — upload-restricted (localized) files are named
  `type: 'file'` definitions (`ITSFileDefinition`), not a customer-side plugin.
- [country-lists-shop-vs-all.md](country-lists-shop-vs-all.md) — every country where a person
  lives (customer address), the shop's list where it sells/delivers (tax, shipping, orders).
- [orders-live-edit.md](orders-live-edit.md) — orders and withdrawals save without drafts, so a
  publish can't revert what functions/actions wrote; withdrawals are assigned by an action (with
  undo) instead of an editable field; discard old drafts on upgrade.
- [live-edit-preview-fields-written-by-client.md](live-edit-preview-fields-written-by-client.md) —
  on a `liveEdit` document, a custom input that changes a list-preview field writes with a sync
  client commit, not the form (async form commits leave the desk preview stale).
- [studio-secrets-in-dataset.md](studio-secrets-in-dataset.md) — Studio credentials in the dataset
  (`@sanity/studio-secrets`, admin-only Integrations dialog); no Netlify PAT, Deploy via build hook.
- [vinofact-bottle-images-copied-into-sanity.md](vinofact-bottle-images-copied-into-sanity.md) —
  bottle shots copied once into the variant's image (plain CORS fetch), existing alts kept.
- [studio-child-lists-and-list-preview.md](studio-child-lists-and-list-preview.md) — product and
  option group open one live list (document + children + "New …"); new documents get their id via
  `replaceCurrent`; the product row's variant summary lives in the preview `media`.
- [variant-reference-picker.md](variant-reference-picker.md) — references to `productVariant` only
  use core's picker (plugin-level input, follows `product->` in the query); no denormalised search
  field, internal links keep Sanity's input, Sanity's own select patch.
- [vinofact-non-vintage.md](vinofact-non-vintage.md) — VinoFact `nonVintage` → literal `"N.V."` in
  `wine.vintage` behind a per-shop switch (default off); vintage read-only for VinoFact wines,
  `hide_vintage` ignored, new N.V. bottlings are switched not added, no redirects.
- [studio-update-notice-by-bundle-hash.md](studio-update-notice-by-bundle-hash.md) — the update
  toast compares the content-hashed entry bundle with the live `index.html` (no build id /
  `version.json`); the environment banner comes from `SANITY_STUDIO_ENV`, not the dataset.
- [one-workspace-per-ui-language.md](one-workspace-per-ui-language.md) — one workspace (and schema copy)
  per UI language stays; MCP/CLI calls name the workspace; when to revisit (Sanity: one schema per dataset).
