# CLAUDE.md — itsshops-core-back

Entry point for any Claude session in this repo. Read this fully first, then load the `.claude/`
file that matches the task. `.claude/` is loaded on demand; this file is the always-loaded router.

| Working on… | Read next |
|---|---|
| Plugin wiring, workspaces, config mapping (`ItsshopsConfig`/`mapConfig`), feature registry | `.claude/architecture/plugin-and-config.md` |
| Schemas (documents, objects, modules) overview | `.claude/architecture/schemas.md` |
| Authoring/extending schemas — field factory `f`, builders, feature-aware refs, i18n validation | `.claude/architecture/schema-authoring.md` |
| Translation — field label auto-translation, i18n fields + AI translate (button rule, styleguide), i18n rule hints in field descriptions, UI languages, overrides | `.claude/architecture/localization.md` |
| Studio desk structure + how consumers reorder/rename/hide/extend it | `.claude/architecture/studio-structure.md` |
| Custom studio components, `useITSContext`, tools, document actions, Product Manager, variant reference picker | `.claude/architecture/studio-components.md` |
| Importing/exporting datasets, schema extract & typegen | `.claude/workflows/datasets.md` |
| Why a non-obvious choice was made (e.g. Sanity 6 platform) | `.claude/decisions/` |

Keep these docs current: update them in the same change that moves a path, adds a schema/feature
or establishes a rule. **This repo is public (MIT):** no customer names, customer data or business
internals in its docs, code comments or `CHANGELOG.md` — write "a shop", "a live site".

The **frontend** counterpart is `@itsapps/itsshops-core-front`
(`~/Documents/programming/jamstack/itsshops-core-front/CLAUDE.md`) — read its
`consuming-core-and-deploy.md` for how customers consume both. Feature flags here are a **superset** of the frontend's.

---

## What this is

`@itsapps/itsshops-core-back` (version: `package.json` / git tags) — a **Sanity Studio plugin** distributed as an npm
package. Built on **Sanity 6 / `@sanity/ui` v4 / React 19**. Customer backends call
`createItsshopsWorkspaces(config)` and spread the result into their `sanity.config.ts`.

```ts
import { createItsshopsWorkspaces } from '@itsapps/itsshops-core-back'
export default createItsshopsWorkspaces(config)   // config: ItsshopsConfig → WorkspaceOptions[]
```

One workspace is generated **per UI locale** (basePath `/<locale>`), each running `itsshopsPlugin`.

## Commands

```bash
npm run build       # plugin-kit verify-package + pkg-utils build (strict)
npm run watch       # pkg-utils watch (consumers npm link this)
npm run link-watch  # plugin-kit link-watch
npm run start       # sanity dev (host 0.0.0.0, port 3331) — core's own studio
npm run test        # vitest (watch mode; `npx vitest run` once) — tests/vinofact.test.ts hits the
                    #   live Vinofact API (dated) with SANITY_STUDIO_VINOFACT_PROFILE_SLUG +
                    #   VINOFACT_API_TOKEN (no prefix → not bundled) from `.env`, optional
                    #   SANITY_STUDIO_VINOFACT_API_URL (origin override); skipped when missing
npm run extract     # sanity schema extract --workspace de  → schema.json (input to typegen)
npm run typegen     # sanity typegen generate                → src/types/sanity.types.ts (used; see datasets.md)
npm run lint / format   # eslint: keep it at 0 errors (warnings, mostly `any`, remain); 2026-11-29: 6
                    #   errors (no-nested-ternary in orderStatusHistory.ts, prettier in tests/menuLevels.test.ts
                    #   + objects/orders/fulfillment.ts) — fix
```

Data ops on a dataset (count/delete documents by type, ad-hoc GROQ) use core-front's `itsshops`
CLI: `itsshops sanity [-e <envfile>] query|count|delete …` — needs `SANITY_PROJECT_ID`/
`SANITY_DATASET`/`SANITY_TOKEN` (not the backend's `SANITY_STUDIO_*` names). `delete` asks you to
type the dataset name and runs as one all-or-nothing transaction. It **bypasses studio delete guards**
(e.g. matched `orderWithdrawal`s). See core-front `.claude/architecture/cli.md`.

Develop against a customer backend via `npm link` (no yalc). **Rebuild after every core change:** the
link serves `dist/`, so a backend only sees a change once `npm run build` ran (or while
`npm run watch` is running) — then restart `sanity dev`. See
`.claude/architecture/plugin-and-config.md` for the npm-link gotcha (customer-side vite dedupe).

**Git workflow:** new features on a `feature/<slug>` branch, bug fixes on `fix/<slug>` (no other
prefixes, no bare names), merged to `main` once tested, then the branch is deleted locally and on
GitHub (owner's rule, 2026-11-05, `fix/` 2026-11-27; docs-only fixes may go to `main`), with **your
own GitHub user**. Core is a
library consumed as a git dependency and is never deployed to Netlify, so no customer-identity / PAT
applies here (that's only for customer repos). Consumption/release: core-front's
`.claude/workflows/consuming-core-and-deploy.md` (production pins a core **tag**;
cut versions with `npm version <patch|minor|major>`, tags without `v` prefix).

## Features that span backend and frontend

A new or changed schema field usually also needs the **frontend** side: projecting it in core-front's
data layer (or the customer frontend's `src/_config/extensions.mts`) and rendering it in templates.
Before touching the frontend side, read core-front's `CLAUDE.md` and the customer frontend's
`CLAUDE.md` (next to the backend,
under `web/<customer>/`) — they aren't loaded in a backend session. Same
reuse order: core first, customer extension only for customer-specific data — and nothing goes into
core that only one shop uses (rule: core-front `CLAUDE.md` → "What goes into core"). After a core-front
change, run its `npm run build` (or `npm run dev`) and restart the customer's Eleventy dev server.

## Entry point (`src/index.ts`)

- `itsshopsPlugin = definePlugin<ITSContext>(...)` — assembles the Sanity plugin: internationalized
  array, structure tool, vision (dev only), media, presentation, translation bundles, `@sanity/assist`
  (field translation for enabled doc types), schema (`buildSchemas` + `templateResolver`), tools,
  studio layout (`ITSStudioWrapper`) + custom toolbar, document actions (`actionResolver`). Comments are disabled
  here; tasks, releases and scheduledDrafts on each workspace (Sanity ignores those in a plugin;
  comments and tasks would create a `<dataset>-comments` add-on dataset).
- `createItsshopsWorkspaces(config)` — `mapConfig(config)` → `CoreBackConfig`, builds a translator,
  a **feature registry**, and i18n field types, then maps over `localization.uiLanguages` to produce
  one `WorkspaceOptions` per locale, each with its own translators, localizer, format helpers,
  country/volume option constants, and an `ITSContext`.

## Source layout

```
src/
├── index.ts         # plugin definition + createItsshopsWorkspaces
├── config/          # mapper, features (registry), fieldTypes, structure, templates, actions, tools, theme, localization, constants/
├── schemas/         # documents/ · objects/ · modules/ (+ index buildSchemas)
├── components/      # studio React components (CustomToolbar, actions/, products/)
├── context/         # ITSStudioWrapper and studio context
├── presentation/    # presentation-tool (visual editing) config
├── localization/    # translator, i18n helpers, format helpers, sanityTranslation bundles, resources/
├── structure/       # desk structure building blocks
├── lib/             # shop/ (productVariant tx) + hooks/ (price input, product transaction)
├── external/        # externally re-exported surface
└── types/           # ItsshopsConfig, context, registry, schema, secrets, blocks, fields, mail, vinofact (hand-written) + sanity.types.ts (typegen-generated, used via the barrel — see datasets.md)
```

## Config: `ItsshopsConfig`

Customer backends extend core via `ItsshopsConfig`: `documents[]`, `objects[]`, `schemaExtensions`,
`structure[]`, `templates[]` (extra initial-value templates), `i18n`, plus `features` and
`schemaSettings` (e.g. `productKinds`). `mapConfig` turns
it into the internal `CoreBackConfig`. Field list lives in `src/types/` (`config`, `registry`,
`schema`).

**Rule: never put a credential in `SANITY_STUDIO_*` env or in Studio config.** The Studio is a
public SPA: Vite compiles those values into JS that anyone can download from the Studio URL without
logging in (the Sanity login protects data, not code). **Every** `SANITY_STUDIO_*` variable is
compiled in, also one no code reads any more — and `sanity build` reads `.env.production` as well
as `.env` (seen 2026-11-15: removed credentials still in a customer's bundle via `.env.production`).
So a leftover in either file or in the Studio's Netlify env is public. Only public values belong there (project id,
dataset, endpoint URLs, site id). Variables **without** the prefix are not bundled and may hold
credentials the CLI or build needs (e.g. `SANITY_AUTH_TOKEN`, a test token) — unless a custom
`vite` config `define`s them into the bundle, or the `.env*` file is committed (keep `.env*` in
`.gitignore`). Credentials the Studio must send live in the dataset document
`secrets.itsshops` (`@sanity/studio-secrets`, keys in `src/types/secrets.ts`), entered by an
administrator in the toolbar's Integrations dialog; a Netlify PAT is not used at all (Deploy = build
hook). Why: `decisions/studio-secrets-in-dataset.md`.

## Feature flags (superset of frontend)

Resolved by `createFeatureRegistry` (`src/config/features.ts`) into a `featureMap`; schemas carry an
optional `.feature` tag and are filtered out when their feature is disabled.

```
shop, shop.checkout, shop.manufacturer, shop.stock, shop.category, shop.category.subcategories,
shop.vinofact, shop.vouchers, shop.coupons, shop.automaticDiscounts, shop.discounts, shop.invoices,
shop.productKind.{wine,physical,digital,bundle}, shop.productKind.options  (physical|digital),
blog, users, newsletter, analytics
```

`analytics` (default off; same flag in core-front) shows the settings group "Statistiken" (GTM
fields); without it the group isn't in the schema.
`shop.productKind.*` is driven by `schemaSettings.productKinds`; `options` is on when physical or
digital is enabled. `shop.checkout` defaults to **on** (`features.shop.checkout: false` to turn off, as in
the frontend); off hides the checkout-only `shopSettings` groups (billing, orders, shipping,
returns, tax) and pages (terms, withdrawal policy, shipping info), and the `orderWithdraw` system link.
`shop.invoices` defaults to **on**; `features.shop.invoices: false` (invoices issued by another
system, e.g. wineNET) removes the invoice mail and PDF attachment from the "Send mail" action.
`shop.coupons` (discount codes) and `shop.automaticDiscounts` (default off) need checkout — both
are off with `checkout: false`. `shop.discounts` is **derived** (coupons || automatic discounts, not a
config field) and gates the `discount` document and its objects. `features.shop.productFreeShipping`
is gone since 7.0.0 (product free shipping = an automatic shipping discount).
