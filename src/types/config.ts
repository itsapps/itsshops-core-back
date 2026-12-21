import type { DocumentActionComponent, DocumentActionsContext, Template } from 'sanity'
import { ComponentType } from 'react'

import { Country } from './constants'
import { Language } from './localization'
import {
  ITSDocumentDefinition,
  ITSSchemaDefinition,
  ITSStructureItem,
  SchemaExtension,
} from './schema'
import { RecursivePartial } from './utils'

export type AllowedDocumentReferenceType =
  'productVariant' | 'page' | 'post' | 'category' | 'blog' | string
export type AllowedDocumentReferenceTypes = AllowedDocumentReferenceType[]

export type ProductKind = 'wine' | 'physical' | 'digital' | 'bundle'
export type ProductKinds = ProductKind[]

export interface ITSCoreSchemaSettings {
  links: {
    allowedReferences: AllowedDocumentReferenceTypes
  }
  menus: {
    allowedReferences: AllowedDocumentReferenceTypes
    /** Menu levels, top level included: 1 = flat (default), 2 = top-level links + submenus of links. */
    maxDepth: number
  }
  productKinds: ProductKinds
}
export type CoreSchemaSettings = ITSCoreSchemaSettings
export type SchemaSettingsInput = RecursivePartial<CoreSchemaSettings>

export interface VinofactConfig {
  enabled: boolean
  /**
   * The Product Manager's "copy bottle images from VinoFact" checkbox starts checked (default
   * false). The checkbox stays a per-run override. Public config, not a secret.
   */
  importBottleImages?: boolean
}
export type ResolvedVinofactConfig = Required<VinofactConfig>

/**
 * Public values only, from env (`SANITY_STUDIO_VINOFACT_API_URL` / `_PROFILE_SLUG`) — the API token
 * lives in the secrets document (`integrations.vinofactToken`). `endpoint` `''` = VinoFact's
 * default origin (`vinofactEndpoint`).
 */
export interface VinofactIntegrationConfig {
  endpoint: string
  profileSlug: string
}

export interface FeatureConfig {
  shop?: Partial<{
    enabled: boolean
    /** Online checkout (default true). Off hides the checkout-only shop settings. */
    checkout?: boolean
    manufacturer?: boolean
    stock?: boolean
    category?: boolean | { subcategories?: boolean }
    vinofact?: VinofactConfig
    vouchers?: boolean
    /** Discount codes (`discount` with `trigger: code`). Needs checkout. Default false. */
    coupons?: boolean
    /** Automatic discounts (`discount` with `trigger: automatic`). Needs checkout. Default false. */
    automaticDiscounts?: boolean
    /**
     * Core issues invoices (default true). `false` when another system issues them (e.g.
     * wineNET): the "Send mail" action offers no invoice mail and no PDF attachment. Pair with
     * core-front's notify wrapper option `invoices: false`.
     */
    invoices?: boolean
  }>
  blog?: boolean
  users?: boolean
  newsletter?: boolean
  /** Consent banner + GTM after consent (core-front `features.analytics`): shows the settings
   *  group "Statistiken" (`gtmId`, `gtmMarketing`, GTM environment). Set it in both stacks. */
  analytics?: boolean
}

export interface ITSFeatureConfig {
  shop: {
    enabled: boolean
    checkout: boolean
    manufacturer: boolean
    stock: boolean
    category: boolean | { subcategories?: boolean }
    vinofact: ResolvedVinofactConfig
    vouchers: boolean
    coupons: boolean
    automaticDiscounts: boolean
    invoices: boolean
  }
  blog: boolean
  users: boolean
  newsletter: boolean
  analytics?: boolean
}

export interface I18nConfig {
  ui?: string[]
  fields?: string[]
  defaultLocale?: string
  fieldTranslationOverrides?: Record<string, any>
  structureTranslationOverrides?: Record<string, any>
  translationOverrides?: Record<string, any>
  localizedFieldTypes?: string[]
  /**
   * Extra rules for AI Assist's field translation (terms, names, tone), appended to core's rules.
   * Core + this together may not exceed 2000 characters (Assist's limit).
   */
  assistStyleguide?: string
}

export interface ITSi18nConfig {
  uiLanguages: Language[]
  fieldLanguages: Language[]
  uiLocales: string[]
  fieldLocales: string[]
  defaultLocale: string
  localizedFieldTypes: string[]
  /** Core translation rules + `i18n.assistStyleguide`, passed to `assist()`. */
  assistStyleguide: string
  overrides: {
    fields: Record<string, any>
    structure: Record<string, any>
    components: Record<string, any>
  }
  countries: Country[]
}

/**
 * Public values only. Everything in `SANITY_STUDIO_*` and `sanity.config.ts` is compiled into the
 * Studio bundle, which anyone can download — credentials go into the secrets document
 * (`@sanity/studio-secrets`, namespace `itsshops`, Integrations dialog).
 */
export interface NetlifyConfig {
  /** The core-front frontend's Netlify site id (deploy-status badge). */
  siteId: string
  /** Netlify project name ("Open in Netlify" link). */
  projectName: string
  /** Public URL of the deployed core-front (server functions). */
  endpoint: string
}

export interface IntegrationsConfig {
  // The customer's deployed core-front. `endpoint` is the public URL; Studio document actions
  // (refund, notify) call /api/* paths under it with the `functionsSecret` from the secrets
  // document, which must match SERVER_FUNCTIONS_SECRET in the core-front Netlify env.
  netlify: NetlifyConfig
  vinofact?: VinofactIntegrationConfig
}

export interface ItsConfigSettings {
  isDev: boolean
  ignoreExtensions: boolean
}
export type ConfigSettings = Partial<ItsConfigSettings>

/**
 * Where a Studio runs. Not `production` → a banner names the environment and the dataset, so
 * editors don't mistake a test Studio for the live one. From `SANITY_STUDIO_ENV`; unset = no banner
 * (on `localhost` it counts as `development`).
 */
export type StudioEnvironment = 'production' | 'staging' | 'development'

export interface ItsshopsConfig {
  projectId?: string
  dataset?: string
  workspaceName?: string
  /** Overrides `SANITY_STUDIO_ENV`. */
  environment?: StudioEnvironment
  workspaceIcon?: ComponentType
  settings: ConfigSettings
  i18n?: I18nConfig
  features?: FeatureConfig
  schemaSettings?: SchemaSettingsInput
  schemaExtensions?: Record<string, SchemaExtension>
  documents?: ITSDocumentDefinition[]
  objects?: ITSSchemaDefinition[]
  structure?: ITSStructureItem[]
  /** Customer hook to add/wrap document actions (e.g. withGeneratedZips). Runs after core's own resolver. */
  documentActions?: DocumentActionResolver
  /**
   * Extra initial-value templates, appended to core's (e.g. a page with a preset field for a
   * filtered desk list: `S.initialValueTemplateItem(id)`). The title comes from the `schema`
   * translations, key `templates.<id>` (falls back to the schema type's title).
   */
  templates?: ITSTemplate[]
}

/** A customer initial-value template; `title` is translated, see `ItsshopsConfig.templates`. */
export type ITSTemplate = Omit<Template, 'title'>

/** Transforms the resolved document actions for a document. */
export type DocumentActionResolver = (
  actions: DocumentActionComponent[],
  context: DocumentActionsContext,
) => DocumentActionComponent[]

/** Internal version of the config used by the engine **/
export interface CoreBackConfig {
  projectId: string
  dataset: string
  workspaceName: string
  workspaceIcon?: ComponentType
  /** `undefined` = not set (no banner, unless on localhost — decided at runtime). */
  environment?: StudioEnvironment
  apiVersion: string
  isDev: boolean
  settings: ItsConfigSettings
  integrations: IntegrationsConfig
  localization: ITSi18nConfig
  features: ITSFeatureConfig
  schemaSettings: CoreSchemaSettings
  schemaExtensions: Record<string, SchemaExtension>
  documents: ITSDocumentDefinition[]
  objects: ITSSchemaDefinition[]
  structure: ITSStructureItem[]
  documentActions?: DocumentActionResolver
  templates: ITSTemplate[]
}
