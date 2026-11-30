import { describe, expect, it } from 'vitest'

import {
  buildVariantSearch,
  getAtPath,
  isVariantReferenceType,
  MAX_BROWSE_HITS,
  MAX_HITS,
  MAX_TERMS,
  searchTerms,
} from '../src/utils/variantSearch'

const reference = { name: 'reference' }
const ref = (to: string[], name = 'reference') => ({
  name,
  type: name === 'reference' ? undefined : reference,
  to: to.map((t) => ({ name: t })),
})

describe('isVariantReferenceType', () => {
  it('direct reference / array member to productVariant only', () => {
    expect(isVariantReferenceType({ ...ref(['productVariant']), type: reference })).toBe(true)
    expect(isVariantReferenceType(ref(['productVariant']))).toBe(true)
  })
  it('alias (e.g. a `variantLink` array member)', () => {
    expect(isVariantReferenceType(ref(['productVariant'], 'variantLink'))).toBe(true)
    // alias of an alias
    expect(
      isVariantReferenceType({
        name: 'productVariant',
        type: { name: 'variantLink', type: reference },
        to: [{ name: 'productVariant' }],
      }),
    ).toBe(true)
  })
  it('multi-`to` (internal links) → default input', () => {
    expect(isVariantReferenceType(ref(['productVariant', 'page', 'post']))).toBe(false)
  })
  it('other targets, empty `to`, non-references', () => {
    expect(isVariantReferenceType(ref(['product']))).toBe(false)
    expect(isVariantReferenceType(ref([]))).toBe(false)
    expect(isVariantReferenceType({ name: 'string', type: { name: 'string' } })).toBe(false)
    expect(
      isVariantReferenceType({
        name: 'crossDatasetReference',
        to: [{ name: 'productVariant' }],
      }),
    ).toBe(false)
    expect(isVariantReferenceType(undefined)).toBe(false)
  })
})

describe('searchTerms', () => {
  it('splits on whitespace and caps the count', () => {
    expect(searchTerms('  riesling   2023 ')).toEqual(['riesling', '2023'])
    expect(searchTerms('a b c d e f g h')).toHaveLength(MAX_TERMS)
    expect(searchTerms('   ')).toEqual([])
  })
})

describe('buildVariantSearch', () => {
  it('no terms → lists everything the filter allows, with the larger limit', () => {
    const r = buildVariantSearch({ input: ' ', filter: 'status != "archived"', lang: 'de' })
    expect(r.params).toEqual({ lang: 'de' })
    expect(r.query).not.toContain('match')
    expect(r.query).toContain('&& (status != "archived")]')
    expect(r.query).toContain(`[0...${MAX_BROWSE_HITS}]`)
  })
  it('a search uses the smaller limit', () => {
    expect(buildVariantSearch({ input: 'x', lang: 'de' }).query).toContain(`[0...${MAX_HITS}]`)
  })
  it('one param per term with a trailing *, all terms ANDed', () => {
    const r = buildVariantSearch({ input: 'loiserberg 2023', lang: 'de' })
    expect(r.params).toEqual({ lang: 'de', t0: 'loiserberg*', t1: '2023*' })
    expect(r.query).toContain('product->title[].value match $t0')
    expect(r.query).toContain('product->cmsTitle match $t1')
    expect(r.query).toContain('sku match $t0')
    expect(r.query).toContain(') && (')
    expect(r.query).toContain('!(_id in path("drafts.**"))')
    expect(r.query).toContain('product->title[language == $lang][0].value')
    // the input itself never ends up in the query
    expect(r.query).not.toContain('loiserberg')
  })
  it('string filter is ANDed, its params merged', () => {
    const r = buildVariantSearch({
      input: 'x',
      filter: 'status != "archived" && product._ref != $p',
      filterParams: { p: 'abc' },
      lang: 'de',
    })
    expect(r.query).toContain('&& (status != "archived" && product._ref != $p) &&')
    expect(r.params).toEqual({ p: 'abc', lang: 'de', t0: 'x*' })
  })
  it('prefixes own params when a filter param collides', () => {
    const r = buildVariantSearch({
      input: 'x y',
      filter: 'kind == $t0',
      filterParams: { t0: 'wine' },
      lang: 'de',
    })
    // eslint-disable-next-line camelcase
    expect(r.params).toEqual({ t0: 'wine', __vrs_lang: 'de', __vrs_t0: 'x*', __vrs_t1: 'y*' })
    expect(r.query).toContain('match $__vrs_t0')
    expect(r.query).toContain('[language == $__vrs_lang]')
  })
})

describe('getAtPath', () => {
  it('follows string, index and _key segments', () => {
    const doc = {
      items: [
        { _key: 'a', v: 1 },
        { _key: 'b', v: 2 },
      ],
      list: [10, 20],
    }
    expect(getAtPath(doc, ['items', { _key: 'b' }])).toEqual({ _key: 'b', v: 2 })
    expect(getAtPath(doc, ['list', 1])).toBe(20)
    expect(getAtPath(doc, [])).toBe(doc)
    expect(getAtPath(doc, ['missing', 'deeper'])).toBeUndefined()
  })
})
