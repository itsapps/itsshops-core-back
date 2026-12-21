import {
  AllowedDocumentReferenceTypes,
  CoreBackConfig,
  FeatureConfig,
  ITSCoreSchemaSettings,
  ITSFeatureConfig,
  ItsshopsConfig,
  ProductKinds,
  StudioEnvironment,
} from '../types'
import { deepMerge } from '../utils'
import { buildAssistStyleguide } from './assist'
import { createCountries } from './constants/countries'
import { i18nFieldTypes } from './fieldTypes'
import { getLanguages } from './localization'

const sanityApiVersion = 'v2025-05-25'
const allowedDocumentReferenceTypes: AllowedDocumentReferenceTypes = [
  'productVariant',
  'page',
  'post',
  'category',
  'blog',
]
const allowedProductKinds: ProductKinds = ['wine', 'physical', 'digital', 'bundle']

const studioEnvironments: StudioEnvironment[] = ['production', 'staging', 'development']
const parseEnvironment = (value: string | undefined): StudioEnvironment | undefined => {
  const v = value?.trim().toLowerCase()
  if (!v) return undefined
  if (studioEnvironments.includes(v as StudioEnvironment)) return v as StudioEnvironment
  // eslint-disable-next-line no-console
  console.warn(
    `[itsshops] SANITY_STUDIO_ENV "${value}" unknown — use ${studioEnvironments.join(', ')}`,
  )
  return undefined
}

// eslint-disable-next-line complexity
export const mapConfig = (config: ItsshopsConfig): CoreBackConfig => {
  const isDev = config.settings.isDev || false
  const ignoreExtensions = config.settings.ignoreExtensions || false

  const projectId = config.projectId ?? process.env.SANITY_STUDIO_PROJECT ?? ''
  const dataset = config.dataset ?? process.env.SANITY_STUDIO_DATASET ?? ''
  const workspaceName = config.workspaceName ?? process.env.SANITY_STUDIO_WORKSPACE_NAME ?? ''
  const environment = config.environment ?? parseEnvironment(process.env.SANITY_STUDIO_ENV)

  const { uiLanguages, fieldLanguages, uiLocales, fieldLocales } = getLanguages(config.i18n)
  const defaultLocale = config.i18n?.defaultLocale || uiLocales?.[0] || 'en'
  const localizedFieldTypes = ignoreExtensions
    ? i18nFieldTypes
    : [...i18nFieldTypes, ...(config.i18n?.localizedFieldTypes || [])]

  const features = ignoreExtensions ? allFeatures() : normalizeFeatures(config.features)

  const coreSchemaSettings: ITSCoreSchemaSettings = {
    links: { allowedReferences: allowedDocumentReferenceTypes },
    menus: {
      maxDepth: 1,
      allowedReferences: allowedDocumentReferenceTypes,
    },
    productKinds: allowedProductKinds,
  }
  const schemaSettings = ignoreExtensions
    ? coreSchemaSettings
    : deepMerge(coreSchemaSettings, config.schemaSettings || {})

  if (features?.shop?.enabled && schemaSettings.productKinds.length === 0) {
    throw new Error('At least one productKind is required in schemaSettings')
  }

  const overrides = ignoreExtensions
    ? {
        fields: {},
        structure: {},
        components: {},
      }
    : {
        fields: config.i18n?.fieldTranslationOverrides || {},
        structure: config.i18n?.structureTranslationOverrides || {},
        components: config.i18n?.translationOverrides || {},
      }

  const schemaExtensions = ignoreExtensions ? {} : config.schemaExtensions || {}

  const assistStyleguide = buildAssistStyleguide(
    ignoreExtensions ? undefined : config.i18n?.assistStyleguide,
  )

  const countries = createCountries(uiLocales)

  const netlify = {
    siteId: process.env.SANITY_STUDIO_NETLIFY_SITE_ID ?? '',
    projectName: process.env.SANITY_STUDIO_NETLIFY_PROJECT_NAME ?? '',
    endpoint: process.env.SANITY_STUDIO_NETLIFY_FUNCTIONS_ENDPOINT ?? '',
  }

  // Env only; an empty endpoint means VinoFact's default origin (`vinofactEndpoint`).
  const vinofact = features.shop.vinofact.enabled
    ? {
        endpoint: process.env.SANITY_STUDIO_VINOFACT_API_URL ?? '',
        profileSlug: process.env.SANITY_STUDIO_VINOFACT_PROFILE_SLUG ?? '',
      }
    : undefined

  return {
    // ...config,
    projectId,
    dataset,
    workspaceName,
    environment,
    workspaceIcon: config.workspaceIcon,
    isDev,
    settings: {
      isDev,
      ignoreExtensions,
    },
    localization: {
      uiLanguages,
      fieldLanguages,
      uiLocales,
      fieldLocales,
      defaultLocale,
      localizedFieldTypes,
      assistStyleguide,
      overrides,
      countries,
    },
    features,
    integrations: { netlify, vinofact },
    schemaSettings,
    schemaExtensions,
    apiVersion: sanityApiVersion,
    documents: ignoreExtensions ? [] : config.documents || [],
    objects: ignoreExtensions ? [] : config.objects || [],
    structure: ignoreExtensions ? [] : config.structure || [],
    documentActions: ignoreExtensions ? undefined : config.documentActions,
    templates: ignoreExtensions ? [] : config.templates || [],
  }
}

function allFeatures(): ITSFeatureConfig {
  return {
    shop: {
      enabled: true,
      checkout: true,
      manufacturer: true,
      stock: true,
      category: { subcategories: true },
      vinofact: {
        enabled: true,
        importBottleImages: false,
      },
      vouchers: true,
      coupons: true,
      automaticDiscounts: true,
      invoices: true,
    },
    blog: true,
    users: true,
    newsletter: true,
    analytics: true,
  } as ITSFeatureConfig
}

function normalizeFeatures(input?: FeatureConfig): ITSFeatureConfig {
  return {
    shop: {
      enabled: input?.shop?.enabled ?? false,
      checkout: input?.shop?.checkout ?? true,
      manufacturer: input?.shop?.manufacturer ?? false,
      stock: input?.shop?.stock ?? false,
      category: input?.shop?.category ?? false,
      vinofact: {
        enabled: input?.shop?.vinofact?.enabled ?? false,
        importBottleImages: input?.shop?.vinofact?.importBottleImages ?? false,
      },
      vouchers: input?.shop?.vouchers ?? false,
      coupons: input?.shop?.coupons ?? false,
      automaticDiscounts: input?.shop?.automaticDiscounts ?? false,
      invoices: input?.shop?.invoices ?? true,
    },
    blog: input?.blog ?? false,
    users: input?.users ?? false,
    newsletter: input?.newsletter ?? false,
    analytics: input?.analytics ?? false,
  } as ITSFeatureConfig
}
