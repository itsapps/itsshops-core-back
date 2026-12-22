import { describe, expect, it, vi } from 'vitest'

import de from '../src/localization/resources/fields_de'
import en from '../src/localization/resources/fields_en'
import { createBuilders } from '../src/schemas/builders'

// Vitest can't parse the Studio component here; the builder only passes it on.
vi.mock('../src/components/PriceInput', () => ({ PriceInput: () => null }))

const HINT = 'validation.hints.priceCents'

/** `description` plays the text the field factory finds in the resource files. */
const build = (description?: string) => {
  const factory = {
    fields: (name: string, type: string, overrides: object) => ({
      name,
      type,
      ...(description && { description }),
      ...overrides,
    }),
  }
  const ctx = { config: {}, t: { default: (key: string) => key } }
  return createBuilders(factory as never, ctx as never)
}

/** Records the chained rule calls. */
const fakeRule = (calls: string[] = []): any =>
  new Proxy(
    { calls },
    {
      get: (target, prop: string) =>
        prop === 'calls' ? target.calls : () => fakeRule([...calls, prop]),
    },
  )
const ruleCalls = (field: any) => field.validation(fakeRule()).map((rule: any) => rule.calls)

describe('priceField', () => {
  it('appends the cents hint to the description', () => {
    expect(build('Leer = vom Produkt').priceField({}).description).toBe(
      `Leer = vom Produkt. ${HINT}`,
    )
  })

  it('uses the hint alone without a description', () => {
    expect(build().priceField({}).description).toBe(HINT)
  })

  it('takes whole cents only and keeps the custom rules separate', () => {
    expect(ruleCalls(build().priceField({}))).toEqual([['positive', 'integer']])
    expect(ruleCalls(build().priceField({ validation: (rule) => rule.required() }))).toEqual([
      ['positive', 'integer'],
      ['required'],
    ])
  })

  it('has the hint in both Studio languages', () => {
    expect(de.validation.hints.priceCents).toContain('Cent')
    expect(en.validation.hints.priceCents).toContain('cents')
  })
})
