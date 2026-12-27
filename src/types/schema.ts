import { ComponentType, ReactNode } from 'react'
import type {
  ArrayDefinition,
  ArrayOfType,
  DocumentActionComponent,
  DocumentDefinition,
  FieldDefinition,
  FieldGroupDefinition,
  FieldsetDefinition,
  FileDefinition,
  ImageDefinition,
  ObjectDefinition,
  PreviewConfig,
  ReferenceDefinition,
  ReferenceTo,
  Rule,
  Template,
} from 'sanity'
import { ListItemBuilder, StructureBuilder, StructureResolverContext } from 'sanity/structure'

import { ITSBlockDefinition } from './blocks'
import { FieldContext, ITSContext } from './context'
import { PriceOptions } from './fields'
import { FieldTranslators, I18nValidationOptions } from './localization'
import type { InheritSpec } from '../utils/inheritance'

export type ITSSanityDefinedAction = NonNullable<DocumentActionComponent['action']>

export type ITSFeatureKey =
  | 'shop'
  | 'shop.checkout'
  | 'shop.manufacturer'
  | 'shop.stock'
  | 'shop.category'
  | 'shop.category.subcategories'
  | 'shop.vinofact'
  | 'shop.productKind.wine'
  | 'shop.productKind.physical'
  | 'shop.productKind.digital'
  | 'shop.productKind.bundle'
  | 'shop.productKind.options'
  | 'shop.vouchers'
  | 'shop.coupons'
  | 'shop.automaticDiscounts'
  /** Derived: `shop.coupons || shop.automaticDiscounts` (not a config field). */
  | 'shop.discounts'
  | 'shop.invoices'
  | 'blog'
  | 'users'
  | 'newsletter'
  | 'analytics'

interface ITSBaseDefinition {
  name: string
  /**
   * Name used for labels (`<baseName>.title`, `<baseName>.fields.*`), the schema extension
   * (`schemaExtensions[baseName]`) and groups/fieldsets — for types generated from one
   * definition (menu item levels: `menuItem`, `menuItem1`, …). Defaults to `name`.
   */
  baseName?: string
  feature?: ITSFeatureKey
  title?: string
  description?: string
  icon?: ComponentType | ReactNode
}

type DefinitionOmits = 'name' | 'type' | 'title' | 'icon'

export interface ITSDocumentDefinition extends ITSBaseDefinition {
  type: 'document'
  isSingleton?: boolean
  hideInStructure?: boolean
  allowCreate?: boolean
  /**
   * Default on. `false` removes the Studio's AI Assist (instructions and translate) from the
   * document: set it on types with personal data, Assist sends content to an external AI provider.
   */
  aiAssist?: boolean
  disallowedActions?: ITSSanityDefinedAction[]
  getInitialValue?: (ctx: ITSContext) => Template
  build: (ctx: FieldContext) => Omit<DocumentDefinition, DefinitionOmits>
}
export interface ITSObjectDefinition extends ITSBaseDefinition {
  type: 'object'
  build: (ctx: FieldContext) => Omit<ObjectDefinition, DefinitionOmits>
}
export interface ITSArrayDefinition extends ITSBaseDefinition {
  type: 'array'
  build: (ctx: FieldContext) => Omit<ArrayDefinition, DefinitionOmits>
}
export interface ITSImageDefinition extends ITSBaseDefinition {
  type: 'image'
  build: (ctx: FieldContext) => Omit<ImageDefinition, DefinitionOmits>
}
/** Named file type, e.g. `pdfFile` with `options.accept`. Localizable via `i18n.localizedFieldTypes`. */
export interface ITSFileDefinition extends ITSBaseDefinition {
  type: 'file'
  build: (ctx: FieldContext) => Omit<FileDefinition, DefinitionOmits>
}
export type ITSSchemaDefinition =
  | ITSDocumentDefinition
  | ITSObjectDefinition
  | ITSArrayDefinition
  | ITSImageDefinition
  | ITSFileDefinition

export interface SchemaExtension {
  icon?: ComponentType
  groups?: FieldGroupDefinition[] | ((ctx: ITSContext) => FieldGroupDefinition[])
  removeGroups?: string[]
  fieldsets?: FieldsetDefinition[] | ((ctx: ITSContext) => FieldsetDefinition[])
  fields?: (ctx: FieldContext) => FieldDefinition[]
  // fieldOverrides?: Record<string, CoreFieldOptions> | ((ctx: FieldContext) => Record<string, CoreFieldOptions>);
  fieldOverrides?:
    | Record<string, Partial<FieldDefinition>>
    | ((ctx: FieldContext) => Record<string, Partial<FieldDefinition>>)
  preview?: (ctx: ITSContext) => PreviewConfig
  order?: string[]
}

export type ITSStructureComponent = (
  S: StructureBuilder,
  context: StructureResolverContext,
  ctx: ITSContext,
) => ListItemBuilder

export type ITSStructureItemType = 'document' | 'singleton' | 'group' | 'divider' | 'custom'
export interface ITSStructureItem {
  type: ITSStructureItemType
  id: string
  title?: string
  icon?: ComponentType | ReactNode
  hidden?: boolean
  feature?: ITSFeatureKey
  children?: ITSStructureItem[]
  component?: ITSStructureComponent
  /**
   * `document` items only: extra GROQ condition for the list (ANDed with the type), e.g.
   * `'pageKind != "event"'` when some documents of the type get a list of their own.
   */
  filter?: string
  /**
   * `document` items only: ids of the templates the list offers ("+") and creates with. Sanity
   * opens a new document in the first list that takes its template, so a list that leaves some
   * documents out (`filter`) should not take the templates of the list that shows them.
   */
  templates?: string[]
  // Positioning logic:
  position?: {
    anchor?: 'top' | 'bottom' | string
    placement?: 'before' | 'after'
  }
}

export type CoreFieldOptions = Omit<Partial<FieldDefinition>, 'validation' | 'to' | 'of'> & {
  i18n?: I18nValidationOptions
  validation?: (rule: Rule) => any
  to?: ReferenceTo[]
  of?: (ArrayOfType | ITSBlockDefinition)[]
  [key: string]: any
}

export type ReferenceFieldBuilder = (
  name: string,
  options: Omit<ReferenceDefinition, 'name' | 'type'>,
) => FieldDefinition<'reference'>

export type FieldFactory = (
  fieldName: string,
  type?: string,
  overrides?: CoreFieldOptions,
) => FieldDefinition

export type CoreFactory = {
  fields: FieldFactory
  fieldTranslators: FieldTranslators
  reference: (
    name: string,
    options: Omit<ReferenceDefinition, 'name' | 'type'>,
  ) => FieldDefinition<'reference'>
}

export interface ITSInternalLinkOptions {
  name?: string
  to?: string[]
  includeTitle?: boolean
  includeDisplayType?: boolean
  displayTypes?: string[]
  required?: boolean
  /** Also offer fixed frontend routes (e.g. the withdrawal form) as `<name>SystemPage`, as an
   *  alternative to the reference. */
  includeSystemPages?: boolean
}

export interface ITSExternalLinkOptions {
  name?: string
  // to?: string[]
  includeTitle?: boolean
  // includeDisplayType?: boolean
  // displayTypes?: string[]
  required?: boolean
}

export interface ITSModuleOptions {
  fields: any[]
  groups?: FieldGroupDefinition[]
  allowAnchor?: boolean
  allowTheme?: boolean
}

export interface ITSActionGroupOptions {
  name?: string
  max?: number
  includeTitle?: boolean
  includeDisplayType?: boolean
}

export interface ITSCountryCodeOptions {
  name?: string
  documentType: string
}
export interface ITSCountryCodesOptions {
  name?: string
  documentType: string
}

export type GroupFieldsInput = FieldGroupDefinition & {
  fields: FieldDefinition[]
}
export type GroupFieldsOutput = {
  groups: FieldGroupDefinition[]
  fields: FieldDefinition[]
}

export interface ITSBuilders {
  externalLinkFields: (options?: ITSExternalLinkOptions) => FieldDefinition[]
  internalLinkFields: (options?: ITSInternalLinkOptions) => FieldDefinition[]
  module: (options: ITSModuleOptions) => any
  /**
   * Standalone reference field (or array field) pointing to productVariant.
   * Automatically applies `disableNew` and filters out archived variants.
   */
  variantReferences: () => FieldDefinition
  /**
   * ProductVariant reference definition for use as a member inside a mixed `of` array.
   * Use when productVariant is one of several types in an array (e.g. alongside external links).
   */
  variantReference: () => ArrayOfType<'reference'>
  actionGroup: (options: ITSActionGroupOptions) => any
  countryCodeField: (options: ITSCountryCodeOptions) => FieldDefinition
  countryCodesField: (options: ITSCountryCodesOptions) => FieldDefinition
  priceField: (options: PriceOptions) => FieldDefinition<'number'>
  /**
   * Variant field that falls back to the product's value when empty: adds a live hint to its
   * description ("Vom Produkt: 14,90 €" / "Eigener Wert — Produkt: …"). The field needs a static
   * description (`fields_*.ts`), else the hint isn't linked to the input for screen readers.
   */
  inherited: <T extends FieldDefinition>(field: T, inherit: InheritSpec) => T
  /** Product field variants inherit: adds "Eigener Wert in 2 von 5 Varianten." + links to them. */
  inheritedBy: <T extends FieldDefinition>(field: T, inherit: InheritSpec) => T
  buildGroupedSchema: (props: GroupFieldsInput[]) => GroupFieldsOutput
  filterField: () => FieldDefinition[]
}
