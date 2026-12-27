# Localization & translation

Two distinct translation layers — don't conflate them:

1. **Static label translation** — studio chrome, schema field labels, structure/menu titles, custom
   component strings. i18next + bundled resource files.
2. **Content translation** — the actual document field *values*. Stored as internationalized arrays
   and translated by editors, with an AI-assist "translate" button on i18n fields.

## Layer 1: static labels (i18next)

### Resources
`src/localization/resources/{fields,structure,components}_{de,en}.ts` — core ships **de + en only**.
Three i18next namespaces:
- `schema` ← `fields_*` — field labels/descriptions/option titles (default namespace)
- `structure` ← `structure_*` — desk/menu group titles, document-node view titles
- `components` ← `components_*` — strings for custom studio components/tools

### The translator (`src/localization/createTranslator.ts`)
`createTranslator({ isDev, fallbackLng, supportedLngs, overrides })` builds one i18next instance
(resources merged with consumer overrides via `flattenAndMerge`) and returns a factory
`(namespace, locale) => ITSTranslator`:
- `.default(key, fallback?, params?)` → translation, else `fallback`, else the `key`. **In dev, when
  a fallback is used it's suffixed with `[key]`** so missing keys are visible in the studio.
- `.strict(key, params?)` → translation or `null`/`undefined` (missing keys resolve to `null` via
  `parseMissingKeyHandler`).

Per-namespace translators are put on `ITSContext` in `createItsshopsWorkspaces` (`src/index.ts`):
`t`/`schemaT` (schema ns), `structureT` (structure ns), `componentT` (components ns). Use the one
matching what you're labeling.

### Field label auto-translation (`src/localization/fieldTranslators.ts`)
This is the "fields are kinda auto-translated" mechanism. `createFieldTranslators(namespace, t)`
resolves a label **by convention** — no explicit `title` needed on a field:
- tries the **local** keypath `${namespace}.fields.${fieldName}.title`, then the **global**
  `fields.${fieldName}.title`, then falls back to the raw `fieldName`.
- `.option({fieldName, value})` → `fields.<field>.options.<value>`
- `.block(...)` auto-titles portable-text styles / decorators / annotations.

So naming a field `price` makes the factory look up `fields.price.title` in the resource files. Add
the label once to `fields_de`/`fields_en` and every `f('price', …)` across all schemas picks it up.
(Consumed by the field factory — see [schema-authoring.md](schema-authoring.md).)

## Layer 2: content values (i18n fields + AI assist)

### i18n field types — the `i18nString` shortcuts (`src/config/fieldTypes.ts`)
`i18nString` et al. are **short aliases for the long `internationalizedArray…` type names** produced
by the `sanity-plugin-internationalized-array` plugin. You write the short name in a schema; the
field factory rewrites it to the long one.

`createi18nFieldTypes(types)` builds the alias map `i18n<Type>` → `internationalizedArray<Type>`
(capitalizing the first letter). Core ships six (`i18nFieldTypes`):

| write in schema | becomes |
|---|---|
| `i18nString` | `internationalizedArrayString` |
| `i18nText` | `internationalizedArrayText` |
| `i18nUrl` | `internationalizedArrayUrl` |
| `i18nSlug` | `internationalizedArraySlug` |
| `i18nCropImage` | `internationalizedArrayCropImage` |
| `i18nBaseImage` | `internationalizedArrayBaseImage` |

The field factory (`src/utils/fields.ts`) does the rewrite via `type: ctx.i18nFieldTypes[type] || type`,
so `f('title', 'i18nString')` emits an `internationalizedArrayString` field. Two sources feed this:
- `internationalizedArray({ fieldTypes: config.localization.localizedFieldTypes, languages: fieldLanguages })`
  in `src/index.ts` — the plugin *creates* an `internationalizedArray<Type>` type for each entry.
- `createi18nFieldTypes(localizedFieldTypes)` → `ctx.i18nFieldTypes` — the alias map, so each entry
  also gets its `i18n<Type>` shortcut.

Note `cropImage` / `baseImage` are **custom object schemas** (`src/schemas/objects/`) passed as plain
type-name strings — i.e. any registered object type can be internationalized this way, not just
primitives.

**Choosing / changing the type.** `i18nString` is a single-line input — editors can't enter line
breaks. Use `i18nText` for any description-like text (rendered with core-front's `paragraphs`
filter). Each stored item carries the type in its `_type` (`internationalizedArrayStringValue`,
`internationalizedArrayTextValue`, …), so **changing a field's i18n type is a data migration**:
until each item's `_type` is patched, the Studio shows existing values as invalid items (the
frontend keeps rendering them — it only reads `value`). Patch per dataset with a one-off script
(core-front `.claude/architecture/cli.md` → "no write/patch command"), **after** the new Studio is
deployed (the old Studio rejects the new `_type`), and treat it as a core-back major. Done for
`category.description` in 5.0.0 (only one shop had values).

### Adding your own localized type (consumer)
To make a new field type localized (so editors get one value per field language):

1. **Register the type as a schema** if it's a custom object/image/file — via `config.objects`
   (primitives like `string`/`url` need no registration). Core's `cropImage`/`baseImage` are the model.
2. **Add its type name to `config.i18n.localizedFieldTypes`** (a string array). `mapConfig` appends
   it to the base six: `localizedFieldTypes = [...i18nFieldTypes, ...config.i18n.localizedFieldTypes]`.
3. Result: the plugin generates `internationalizedArray<YourType>`, and the alias
   `i18n<YourType>` is auto-registered — so schema authors write `f('field', 'i18n<YourType>')`.

```ts
// customer ItsshopsConfig
objects: [myColorObject],                 // defines object type `color`
i18n: { localizedFieldTypes: ['color'] }, // → internationalizedArrayColor + i18nColor alias
// then in a schema build(): f('accent', 'i18nColor')
```

**Localized files with an upload restriction.** Plain `file` can be localized too (`i18nFile`), but
`accept` can't be set on the inner file that way — an `options.accept` on the field only lands on the
outer array. Register a named file type (`ITSFileDefinition`, `type: 'file'`) instead, one per
restriction:

```ts
export const pdfFile: ITSFileDefinition = {
  name: 'pdfFile',
  type: 'file',
  build: () => ({ options: { accept: 'application/pdf' } }),
}
// objects: [pdfFile], i18n: { localizedFieldTypes: ['pdfFile'] } → f('factsheet', 'i18nPdfFile')
```

Don't name one `file` (collides with Sanity's built-in). `accept` only filters the studio picker —
API uploads aren't checked. Frontend projection: `field[]{ language, "value": value.asset->url }`.

### AI translate
The field factory merges `options.aiAssist.translateAction: true` into **every `i18n<Type>` field
whose inner type is text** (`src/utils/aiTranslate.ts`: `isAiTranslatable` / `withTranslateAction`)
— `i18nString`, `i18nText` and custom localized types such as a rich-text `i18nStandardContent`.
No button for `slug`, `url`, `cropImage`, `baseImage` (`NON_TRANSLATABLE_I18N`) or a registered
`type: 'file'` / `'image'` schema (e.g. `pdfFile`). Opt out per field with
`options: { aiAssist: { translateAction: false } }` — an explicit `aiAssist.translateAction` wins,
other `options` (e.g. `list`) and `aiAssist` keys are kept. A manual `translateAction: true` is
redundant now. Checked in a Studio (2026-12-01): portable text with footnote annotations, links,
decorators and inline objects translates without losing them; the styleguide keeps URLs and
proper names. AI Assist translation needs a paid Sanity plan (Growth and up) — on the free plan
the button can't run.

It's powered by `@sanity/assist` (configured in `src/index.ts` for the enabled doc types —
customer documents included, `aiAssist: false` types have no menu — × `fieldLanguages`): it fills
the other locales of an internationalized-array field from the default-locale value.

**Depth:** "Translate fields" and the button on a single field find fields up to 10 path segments
below the document root (`ASSIST_TRANSLATE_MAX_DEPTH` in `src/config/assist.ts`; Assist's default is
6). Every field name and every list item (`[k]`) counts as one: a field in a list inside a module's
list is `modules[k].entries[k].facts[k].label[k]` = 8. Deeper fields show the button, but it finds
nothing to translate.

**Off for personal data:** `aiAssist: false` on a document definition removes the whole Assist menu
(instructions and translate) from that type — Assist sends the content to an external AI provider.
Set on `customer`, `newsletterSubscriber`, `order`, `orderMeta`, `orderWithdrawal`; a customer sets it
on its own documents with personal data. It limits the Studio's AI Assist only, not the Content
Agent, MCP or the API.

**Styleguide** (`src/config/assist.ts`): core's short rules (`CORE_ASSIST_STYLEGUIDE`: keep URLs,
e-mails, phone numbers and proper names; return text already in the target language unchanged;
keep formatting/links/line breaks) + the customer's `i18n.assistStyleguide` (terms, names; ignored
with `settings.ignoreExtensions`), joined in `mapConfig` → `localization.assistStyleguide` →
`assist({ translate: { styleguide } })`. Assist throws on Studio startup above 2000 characters, so
`buildAssistStyleguide` throws first with the characters left for `i18n.assistStyleguide`.
An editor-maintained styleguide in the dataset (Assist ≥ 4.1 takes an async function) is a possible
follow-up; the config option would stay as its default.

### Validation hints in descriptions
Sanity's AI tools (Content Agent, MCP, AI Assist) read the schema manifest, which **drops
`custom()` rules** — and every i18n rule is `custom()` (an i18n value is an array, so built-in
`max()` would count entries). So the factory appends one sentence per `overrides.i18n` rule to the
field description (`src/utils/validationHints.ts`, keys `validation.hints.*`), e.g. "Titel für
Suchmaschinen und Browser. Empfohlen: max. 45 Zeichen." `requiredDefault` names the default
locale's language in the Studio language (`Intl.DisplayNames`: "Pflicht in Deutsch" / "Required in
German") — also in its error message. No opt-out. Plain (non-i18n) fields get no hint: their
built-in rules are in the manifest (not all: `integer()` is missing, seen 2026-12-22). Exception: `builders.priceField` appends `validation.hints.priceCents`
(stored in cents). The Content Agent sees a change only after the customer's
schema is registered again (deployed Studio opened once; self-hosted `npx sanity deploy --external`).

### Reading values back (`src/localization/localizers.ts`)
`createI18nHelpers(locale, baseLocale)` → `ctx.localizer`:
- `.value(arr)` — reads an internationalized-array value with fallback: requested locale → base
  locale → first non-empty.
- `.dictValue(obj)` — same idea for a locale-keyed object.
Used in structure previews / titles to show the right-language label. (`ctx.format`, from
`src/localization/formatters.ts`, does locale-aware number/date/currency formatting.)

**Datetime fields:** `ctx.format.dateFormat('datetime')` → `DD.MM.YYYY` + `HH:mm` (de) /
`YYYY-MM-DD` + `HH:mm` (en), passed as the field's `options`. Gotcha (Sanity 6 `CommonDateTimeInput`):
typed text that doesn't match the full format (e.g. a date without time) **stays visible in the input
but is never saved** — only a red outline + an entry in the validation inspector, no message under
the field, and no draft if it was the only edit. Admins then publish the old/empty value (seen on
the discount's `validFrom`/`validTo` while they were datetimes). Picking from the calendar always
works.

**Date fields:** `ctx.format.dateFormat('date')` → `DD.MM.YYYY` (de) / `YYYY-MM-DD` (en); stored
as `YYYY-MM-DD` (e.g. `discount.validFrom` / `validTo`, so validation compares strings).
Gotchas (Sanity 6 `DateInput`, parse via `@sanity/util/legacyDateFormat`, on blur / Enter): an
incomplete date (`18.11.` — no year is assumed) shows **"Invalid date. Must be on the format
"DD.MM.YYYY""** — hardcoded English in `@sanity/util`, not an i18n key, reported through Sanity's
internal `ParseErrorsContext` (outside the validation pipeline), so no locale bundle, schema option
or field wrapper translates it; only an own input component could (rejected 2026-11-30: too much to
maintain for one message). A **two-digit year** (`30.11.26`) parses **without error as year 0026**
(stored `0026-11-30`) — a discount that then never applies.

## UI languages vs field languages (`src/config/localization.ts`)
`getLanguages({ ui, fields, defaultLocale })` resolves two **separate** sets from
`src/config/constants/languages.ts` (`studioUILanguages`, `fieldUILanguages`):
- **UI languages** → one studio **workspace per language** (`createItsshopsWorkspaces` maps over
  these), basePath `/<locale>`.
- **field languages** → the locales available on internationalized-array fields.
Both force `defaultLocale` to be present and first; a warning logs if a UI locale is missing from
field languages.

## Studio chrome locale (`src/localization/sanityTranslation.ts`)
- `getTranslationPackage(locale)` loads `@sanity/locale-de-de` for `de` (English is built-in).
- `getStructureOverrideBundles(languages)` defines `studio`-namespace overrides (e.g. German
  release-chip strings) and `structure`-namespace ones (German "Neu: {{schemaType}}" for new
  documents — Sanity's "Neues {{schemaType}}" only fits neuter types). Both wired in
  `src/index.ts` (`plugins` + `i18n.bundles`).
- English text in the German Studio chrome usually means Sanity added the string after the last
  `@sanity/locale-de-de` release (e.g. `inputs.array.action.show-all-items*`, missing in 1.1.37).
  Find the key in `node_modules/sanity/lib` and add it (all plural forms) to the German bundle here.

## Consumer overrides (`ItsshopsConfig.i18n`)
`mapConfig` passes these into `createTranslator`:
- `i18n.fieldTranslationOverrides` → `schema` ns (field labels)
- `i18n.structureTranslationOverrides` → `structure` ns
- `i18n.translationOverrides` → `components` ns
- `i18n.localizedFieldTypes` → extra i18n field types; `i18n.{ui,fields,defaultLocale}` → languages.
- `i18n.assistStyleguide` → appended to core's AI translation rules (see "AI translate").
- The description hints are ordinary `schema` keys (`validation.hints.*`) — override them via
  `fieldTranslationOverrides` like any field text.
