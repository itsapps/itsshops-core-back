import { VINTAGE_ORDER } from './variantOrder'

/**
 * Search for the plugin-level variant reference picker (`components/references/`): Sanity's own
 * reference search only matches the target's own fields, so a variant without an own title
 * (title inherited from the product) can't be found by its product's name. This builds a GROQ
 * query that also follows `product->`.
 */

type SchemaTypeLike = {
  name?: string
  type?: SchemaTypeLike
  to?: { name?: string }[]
}

/** Max. number of search terms; more are ignored. */
export const MAX_TERMS = 6
/** Max. number of hits returned for a search. */
export const MAX_HITS = 30
/** Max. number of variants listed by the open button (empty search). */
export const MAX_BROWSE_HITS = 100

/**
 * A reference type (directly or via an alias like a `variantLink` array member).
 * Cross-dataset / global document references don't end in `reference`, so they don't match.
 */
export function isReferenceType(schemaType: SchemaTypeLike | undefined): boolean {
  for (let t = schemaType; t; t = t.type) {
    if (t.name === 'reference') return true
  }
  return false
}

/**
 * A reference whose `to` is exactly `productVariant`. Multi-`to` references (internal links:
 * variant + page/post/…) keep Sanity's default input.
 */
export function isVariantReferenceType(schemaType: SchemaTypeLike | undefined): boolean {
  if (!schemaType || !isReferenceType(schemaType)) return false
  const to = schemaType.to
  return Array.isArray(to) && to.length > 0 && to.every((t) => t?.name === 'productVariant')
}

/** Splits the input into search terms (whitespace, max. `MAX_TERMS`). */
export function searchTerms(input: string): string[] {
  return input.trim().split(/\s+/).filter(Boolean).slice(0, MAX_TERMS)
}

export type VariantSearchInput = {
  input: string
  /** The reference field's `options.filter` (string or the resolved function result). */
  filter?: string
  filterParams?: Record<string, unknown>
  /** Default field locale, for sorting by the product's title. */
  lang: string
}

/**
 * GROQ query + params for the variant picker. Every term must match (AND) one of: variant title,
 * product title, product internal name, vintage, SKU, option titles. Published variants only.
 * Without terms it lists every variant the filter allows (the open button), up to
 * `MAX_BROWSE_HITS`.
 */
export function buildVariantSearch({ input, filter, filterParams, lang }: VariantSearchInput): {
  query: string
  params: Record<string, unknown>
} {
  const terms = searchTerms(input)
  const limit = terms.length > 0 ? MAX_HITS : MAX_BROWSE_HITS

  const userParams = filterParams ?? {}
  const own = ['lang', ...terms.map((_, i) => `t${i}`)]
  const prefix = own.some((name) => name in userParams) ? '__vrs_' : ''
  const p = (name: string) => `${prefix}${name}`

  const params: Record<string, unknown> = { ...userParams, [p('lang')]: lang }
  const termFilters = terms.map((term, i) => {
    const name = p(`t${i}`)
    // GROQ `match` is token-prefix based: "ries" finds "Riesling"
    params[name] = `${term}*`
    return `(${[
      'title[].value',
      'product->title[].value',
      'product->cmsTitle',
      'wine.vintage',
      'sku',
      'options[]->title[].value',
    ]
      .map((field) => `${field} match $${name}`)
      .join(' || ')})`
  })

  const conditions = [
    '_type == "productVariant"',
    '!(_id in path("drafts.**"))',
    '!(_id in path("versions.**"))',
    ...(filter?.trim() ? [`(${filter})`] : []),
    ...termFilters,
  ]

  const query =
    `*[${conditions.join(' && ')}]` +
    ` | order(coalesce(product->cmsTitle, product->title[language == $${p('lang')}][0].value) asc, ${VINTAGE_ORDER})` +
    ` [0...${limit}] { _id, _type }`

  return { query, params }
}

/** Value at a Sanity form path (string, index and `{ _key }` segments). */
export function getAtPath(value: unknown, path: readonly unknown[]): unknown {
  let current: unknown = value
  for (const segment of path) {
    if (current === null || current === undefined) return undefined
    if (segment && typeof segment === 'object' && !Array.isArray(segment) && '_key' in segment) {
      const key = (segment as { _key: unknown })._key
      current = Array.isArray(current) ? current.find((item) => item?._key === key) : undefined
    } else if (typeof segment === 'string' || typeof segment === 'number') {
      current = (current as Record<string | number, unknown>)[segment]
    } else {
      return undefined
    }
  }
  return current
}
