# Schema authoring: field factory & builders

How core schemas are written, and how to add/extend them. The payoff is that fields are
feature-aware, auto-translated, and validated with one-word shortcuts — you rarely hand-write a raw
Sanity field definition.

## A schema definition

Each schema in `src/schemas/{documents,objects,modules}/*.ts` is an `ITSDocumentDefinition` (or
object/array/image/file) — metadata plus a `build(ctx)`. `image`/`file` are named asset types
(e.g. `cropImage`, a customer `pdfFile` with `options.accept`); they share one builder branch:

```ts
export const category: ITSDocumentDefinition = {
  name: 'category',
  type: 'document',
  icon: CategoryIcon,
  feature: 'shop.category',           // feature-registry gate (omit = always on)
  // baseName: 'menuItem',            // types generated from one definition share its labels,
                                      // schemaExtensions key and groups (menu item levels)
  disallowedActions: ['delete'],      // also: allowCreate, isSingleton, hideInStructure
  // aiAssist: false,                 // no AI Assist: required on documents with personal data
                                      // (localization.md → "AI translate")
  build: (ctx) => {                   // ctx: FieldContext = ITSContext + { f, factory, builders }
    const { f, builders } = ctx
    return ctx.builders.buildGroupedSchema([
      { name: 'infos', fields: [
        f('title', 'i18nString', { i18n: 'atLeastOne' }),
        f('description', 'i18nText'),
        f('sortOrder', 'number', { validation: (r) => r.positive() }),
      ]},
    ])
  },
}
```

## Build pipeline (`src/schemas/index.ts`)

`buildSchemas(ctx)` takes the feature-enabled objects+docs from the registry and runs
`createDefinition` on each:
1. `factory = createFactory(name, ctx)` and `builders = createBuilders(factory, ctx)`
2. `fieldCtx = { ...ctx, f: factory.fields, factory, builders }`
3. `definition.build(fieldCtx)` → core fields/groups/fieldsets
4. `shapeSchema(...)` merges the consumer's `config.schemaExtensions[name]` (extra fields, groups,
   fieldsets, `preview`, `icon`) into the core shape
5. `defineType(...)` emits the final Sanity type

Schema/document title & description also auto-resolve from the `schema` namespace
(`<name>.title` / `<name>.description`) when not given.

## The field factory `f` (`src/utils/fields.ts`)

`f(name, type = 'string', overrides)` — `createFieldFactory`. What it does beyond `defineField`:

- **Auto title/description** from the field translators (`fields.<name>.title` /
  `.description`) unless `title`/`description` is passed — see [localization.md](localization.md).
  The namespace is the **top-level schema type**: fields of an inline object (e.g. an array member
  `{ type: 'object', name: 'column', fields: [f(…)] }`) resolve under `<parentType>.fields.<name>`,
  never `column.fields.<name>`. Give a member with its own labels its own `ITSSchemaDefinition`
  and reference it (`of: [{ type: 'column' }]`); the stored `_type` stays the same.
  Fields that core builders add to many types (`disabled`, `theme`, link fields) carry global labels.
- **i18n type mapping** — `type: 'i18nString'` → `internationalizedArrayString` via
  `ctx.i18nFieldTypes`; every text-like i18n type (not slug/url/image/file) also gets the AI
  translate action — opt out with `options: { aiAssist: { translateAction: false } }`
  ([localization.md](localization.md) → "AI translate").
- **Feature-aware references** — for `reference` and `array`-of-reference, `to` targets are filtered
  to feature-enabled schema types (disabled types are dropped; if the only target is disabled the
  field/array item is removed), and `disableNew` is set when a target doc has `allowCreate === false`.
- **Reference array members need a `title`** (`title: ctx.t.default('<type>.title')`): without one
  the Studio labels the member — in the add menu and the item list — with its own untranslated
  "Reference to <type>". Not filled in automatically; every core array of references sets it
  (core-back 7.0.0), and `builders.variantReference()` / `variantReferences()` carry it.
  A reference to `productVariant` is labelled as a variant ("Product variant" /
  "Produktvariante", `productVariant.title`), never "Product": a variant can be a wine vintage, a
  bundle or a physical product option, and editors pick a specific one.
- **Option auto-translation** — a `string` field **or an array of strings** (checkbox list) with an
  `options.list` gets each option's missing `title` filled from `fields.<name>.options.<value>`
  (resolved under the document's namespace first). Without titles Sanity treats `{ value }` entries
  as invalid object items. Long option labels: keep the default list layout, not `layout: 'grid'`.
- **Counting array items in a preview:** `.length` in `prepare` is `undefined` as soon as `select` also
  has a path inside the same array (`images: 'images', image: 'images.0'`): Sanity then passes a plain
  object with the indexes as keys (`observePaths` spreads the value, seen in Sanity 6). Count with
  `Object.keys(images ?? {}).length`.
- **Portable-text** — `block` members in an array get styles/decorators/annotations auto-titled.
- **i18n validation shortcuts** via `overrides.i18n` (one or an array), backed by
  `src/utils/validation.ts` (`i18nValidators`):
  `'requiredDefault'` (require default locale), `'requiredDefaultWarning'`, `'requiredAll'`,
  `'atLeastOne'`, `'atLeastOneWarning'`, or an object → content-length limits. A plain
  `validation: (Rule) => …` still works and is combined. Each shortcut also **adds a hint to the
  description** ("Empfohlen: max. 45 Zeichen.") — the AI tools only see that, not the `custom()`
  rule. A hand-written `custom()` rule on any field gets no hint: describe it in the description
  if an editor or agent would trip over it.
- **Required subfields of an object field** —
  `requiredSubfields(fields, ctx.t.default, { warning?, message? })` (`src/utils/validation.ts`)
  marks each missing subfield on its own input; nested subfields via dot paths (`'address.zip'`);
  i18n subfields count as filled when any locale has a value. `warning: true` → non-blocking
  (generic "Empfohlen"); `message` passes a caller-specific translation key when the reason matters
  (e.g. `validation.companyDetailsRecommended`).
- **Feature-conditional rules** — pick the rule at build time, e.g.
  `validation: (rule) => (ctx.featureRegistry.isFeatureEnabled('shop') ? rule.required() : rule)`.
- **Conditional `readOnly` must not rely on `parent` alone.** Sanity's field "Paste" resolves a
  callback with `parent: null` (`document` is set), so `({ parent }) => !!parent?.x` lets a paste
  through. Read the value via `document` as a fallback (e.g. `wine.vintage`:
  `parent ?? document?.wine`). A constant `readOnly: true` / `!ctx.config.isDev` is safe.

`createFactory` also returns `factory.reference(name, options)` (feature-filtered reference with
auto label) and `factory.fieldTranslators`.

## Reusable builders (`src/schemas/builders.ts`)

`createBuilders(factory, ctx)` → `ITSBuilders`, higher-level field groups composed on `f`. Use these
instead of re-deriving the same field clusters:

| Builder | Produces |
|---|---|
| `buildGroupedSchema(groups[])` | `{ groups, fields }` with each field assigned to its group (first group default) |
| `module({ fields, groups?, allowAnchor?, allowTheme? })` | wraps content fields and appends a `settings` group (`disabled`, optional `anchorId`, `theme`) — the standard page-module shape |
| `internalLinkFields` / `externalLinkFields` | reference/url link field clusters; internal is feature-aware with conditional-required validation, optional `displayType`, and opt-in `includeSystemPages` (fixed routes like the withdrawal form, as an alternative to the reference) |
| `actionGroup({ max?, … })` | an array of internal-link "actions" with a localized preview |
| `variantReferences` / `variantReference` | references to `productVariant` (filtered to non-archived, `disableNew`, member title `productVariant.title`) |
| `priceField` | a `number` field in **whole cents** (`positive().integer()`, 0 allowed) rendered with `PriceInput` (editors type euros). Appends "In Cent gespeichert, …" (`validation.hints.priceCents`) to the description: Sanity's AI tools see only description + built-in rules, not the input, and would write `120` for €120 (the manifest leaves out `integer()` too, only `min 0` shows). A price field built without it (like `discount.value`) must say so in its own description |
| `inherited(field, spec)` / `inheritedBy(field, spec)` | mark a field that a variant inherits from its product: only adds `options.inherit` / `options.inheritedBy` (`InheritSpec`, one per field in `utils/inheritance.ts` `INHERIT_SPECS`); the plugin-level `form.components.field` `InheritanceField` renders the hint. **No field-level `components`:** Sanity replaces a type's `components` and `options` with the field's (shallow, no merge) — a field-level `components.field` dropped the i18n fields' language input. For the same reason a field of a type with own options must repeat them (`localeAltImage` → `options: { hotspot: true }`). The field **must** have a static description (`fields_*.ts`) — Sanity links `aria-describedby` to the description only then. See `studio-components.md` → "Inheritance hints" |
| `countryCodeField` / `countryCodesField` | country select(s) from `ctx.constants.countryOptions`; single variant adds an async cross-document uniqueness check |
| `filterField` | feature-aware product/wine/option filter array for the `productList` module |

## Extending from a consumer project

- **Add fields to a core schema** → `config.schemaExtensions['<docName>'] = { fields, groups?, fieldsets?, preview?, icon? }` (merged in `shapeSchema`).
  Fieldset titles come from `<docName>.fieldsets.<name>` (fieldset `description` is not
  translated). **Gotcha:** products and their variants are created by the Product Manager
  (`product` has `allowCreate: false`; `addProductToTx` in `src/lib/shop/productVariant.tx.ts`
  writes a client transaction), which never applies schema `initialValue`s, so an extension field
  on `product`/`productVariant` starts **unset**. Prefer fields whose unset value means the
  default (e.g. name a boolean `hideX` when X shows by default) over relying on `initialValue`.
- **Add a whole new document/object** → `config.documents` / `config.objects` (each an
  `ITSDocumentDefinition`/`ITSObjectDefinition` using the same `build(ctx)` + `f`/`builders` API).
- **Initial-value templates** → `config.templates` (`ITSTemplate[]` = Sanity's `Template` without
  `title`), appended to core's in `templateResolver` (`src/config/templates.ts`). Title from the
  `schema` translations, key `templates.<id>`, else the type's `<schemaType>.title`. Only for
  creatable types (not singletons, not `allowCreate: false` outside dev). Typical use: a filtered
  desk list whose "+" presets the filter field, e.g.
  `{ id: 'page-event', schemaType: 'page', value: { pageKind: 'event' } }` +
  `.initialValueTemplates([S.initialValueTemplateItem('page-event')])`. The template also shows in
  the global "Create" menu and on the type's own list.
- Gate anything custom with a `feature` tag rather than branching, so it follows the registry.
- Allowed reference targets are capped by `schemaSettings.links.allowedReferences` /
  `menus.allowedReferences`.
