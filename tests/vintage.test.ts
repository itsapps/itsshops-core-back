import { describe, expect, it } from 'vitest'

import { vinofactVintageLabel, vintageFromVinofact } from '../src/utils/vintage'

const on = { showNonVintage: true }
const off = { showNonVintage: false }

describe('vintageFromVinofact', () => {
  it('non-vintage: "N.V." with the switch on, unset with it off (leftover year ignored)', () => {
    expect(vintageFromVinofact({ year: '2022', nonVintage: true }, on)).toBe('N.V.')
    expect(vintageFromVinofact({ year: null, nonVintage: true }, on)).toBe('N.V.')
    expect(vintageFromVinofact({ year: '2022', nonVintage: true }, off)).toBeUndefined()
  })
  it('a year stays the year, whatever the switch', () => {
    expect(vintageFromVinofact({ year: '2023', nonVintage: false }, on)).toBe('2023')
    expect(vintageFromVinofact({ year: '2023', nonVintage: false }, off)).toBe('2023')
  })
  it('no year: unset, whatever the switch', () => {
    expect(vintageFromVinofact({ year: null, nonVintage: false }, on)).toBeUndefined()
    expect(vintageFromVinofact({ year: '', nonVintage: false }, off)).toBeUndefined()
  })
})

describe('vinofactVintageLabel', () => {
  it('N.V. beats the year; else the year; else undefined', () => {
    expect(vinofactVintageLabel({ year: '2022', nonVintage: true })).toBe('N.V.')
    expect(vinofactVintageLabel({ year: '2023', nonVintage: false })).toBe('2023')
    expect(vinofactVintageLabel({ year: null })).toBeUndefined()
  })
})
