import { describe, expect, it } from 'vitest'

import {
  compareLabels,
  matchesAllTerms,
  variantDetails,
  variantLabel,
} from '../src/utils/variantLabel'

const deps = {
  localizer: { value: (v: unknown) => (typeof v === 'string' ? v : undefined) } as never,
  format: {
    number: (n: number, o?: Intl.NumberFormatOptions) =>
      new Intl.NumberFormat('de-AT', o).format(n),
  },
}

describe('variantDetails', () => {
  it('wine: volume in litres + vintage', () => {
    expect(variantDetails(deps, { kind: 'wine', wineVolume: 750, wineVintage: '2023' })).toBe(
      '0,75 l • 2023',
    )
    expect(variantDetails(deps, { kind: 'wine', wineVintage: '2023' })).toBe('2023')
  })
  it('physical/digital: option titles', () => {
    expect(variantDetails(deps, { kind: 'physical', optionTitles: ['Rot', null, 'XL'] })).toBe(
      'Rot • XL',
    )
    expect(variantDetails(deps, { kind: 'digital', optionTitles: null })).toBe('')
  })
  it('other kinds: nothing', () => {
    expect(variantDetails(deps, { kind: 'bundle' })).toBe('')
  })
})

describe('variantLabel', () => {
  it('keeps vintage/volume when the variant has its own title', () => {
    expect(
      variantLabel(deps, {
        productTitle: 'Grüner Veltliner',
        title: 'Reserve',
        kind: 'wine',
        wineVolume: 750,
        wineVintage: '2023',
      }),
    ).toBe('Grüner Veltliner — Reserve — 0,75 l • 2023')
  })
  it('without a variant title: product + details', () => {
    expect(
      variantLabel(deps, { productTitle: 'Shirt', kind: 'physical', optionTitles: ['Rot', 'XL'] }),
    ).toBe('Shirt — Rot • XL')
  })
  it('internal product name wins over the title', () => {
    expect(
      variantLabel(deps, {
        productTitle: 'Riesling',
        productCmsTitle: 'Ried Loiserberg (Riesling)',
        kind: 'wine',
        wineVintage: '2023',
      }),
    ).toBe('Ried Loiserberg (Riesling) — 2023')
    expect(variantLabel(deps, { productTitle: 'Riesling', productCmsTitle: null })).toBe('Riesling')
  })
  it('leaves out empty parts', () => {
    expect(variantLabel(deps, { productTitle: 'Gutschein', kind: 'digital' })).toBe('Gutschein')
  })
})

describe('compareLabels', () => {
  it('sorts alphabetically, case-insensitive, numbers by value', () => {
    expect(['b', 'A', 'a 10', 'a 2'].sort(compareLabels)).toEqual(['A', 'a 2', 'a 10', 'b'])
  })
})

describe('matchesAllTerms', () => {
  const label = 'Ried Loiserberg (Riesling) — 0,75 l • 2023'
  it('every term, any order, case-insensitive', () => {
    expect(matchesAllTerms(label, 'riesling loiserberg')).toBe(true)
    expect(matchesAllTerms(label, '  LOISER   2023 ')).toBe(true)
    expect(matchesAllTerms(label, 'riesling 2022')).toBe(false)
  })
  it('empty input matches all', () => {
    expect(matchesAllTerms(label, '')).toBe(true)
    expect(matchesAllTerms(label, '   ')).toBe(true)
  })
})
