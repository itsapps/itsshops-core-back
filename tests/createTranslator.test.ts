import { describe, expect, it } from 'vitest'

import { createTranslator } from '../src/localization/createTranslator'

describe('createTranslator overrides', () => {
  const translator = createTranslator({
    isDev: false,
    fallbackLng: 'de',
    supportedLngs: ['de', 'en'],
    overrides: {
      components: { de: { testOnly: { components: 'aus components' } } },
      structure: { de: { testOnly: { structure: 'aus structure' } } },
    },
  })

  it('applies overrides.components to the components namespace', () => {
    expect(translator('components', 'de').strict('testOnly.components')).toBe('aus components')
  })
  it('does not leak overrides.structure into components', () => {
    expect(translator('components', 'de').strict('testOnly.structure')).toBeFalsy()
    expect(translator('structure', 'de').strict('testOnly.structure')).toBe('aus structure')
  })
})
