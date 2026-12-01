import { describe, expect, it } from 'vitest'

import { appendHint, describeI18nRules, languageName } from '../src/utils/validationHints'

// Echoes key + params so the tests see which key was picked.
const t = (key: string, _fallback?: string, params?: Record<string, unknown>) =>
  params ? `${key}${JSON.stringify(params)}` : key
const deps = { t, localeName: 'Deutsch' }

describe('describeI18nRules', () => {
  it('names each shortcut', () => {
    expect(describeI18nRules(['requiredDefault'], deps)).toBe(
      'validation.hints.requiredDefault{"locale":"Deutsch"}',
    )
    expect(describeI18nRules(['requiredDefaultWarning'], deps)).toBe(
      'validation.hints.recommendedDefault{"locale":"Deutsch"}',
    )
    expect(describeI18nRules(['requiredAll'], deps)).toBe('validation.hints.requiredAll')
    expect(describeI18nRules(['atLeastOne'], deps)).toBe('validation.hints.atLeastOne')
    expect(describeI18nRules(['atLeastOneWarning'], deps)).toBe(
      'validation.hints.recommendedAtLeastOne',
    )
  })

  it('limits: max, min, range, warning', () => {
    expect(describeI18nRules([{ max: 60 }], deps)).toBe('validation.hints.max{"max":60}')
    expect(describeI18nRules([{ max: 60, warning: true }], deps)).toBe(
      'validation.hints.recommendedMax{"max":60}',
    )
    expect(describeI18nRules([{ min: 3 }], deps)).toBe('validation.hints.min{"min":3}')
    expect(describeI18nRules([{ min: 3, warning: true }], deps)).toBe(
      'validation.hints.recommendedMin{"min":3}',
    )
    expect(describeI18nRules([{ min: 3, max: 9 }], deps)).toBe(
      'validation.hints.range{"min":3,"max":9}',
    )
    expect(describeI18nRules([{ min: 3, max: 9, warning: true }], deps)).toBe(
      'validation.hints.recommendedRange{"min":3,"max":9}',
    )
  })

  it('joins combinations with a space', () => {
    expect(describeI18nRules(['atLeastOne', { max: 60 }], deps)).toBe(
      'validation.hints.atLeastOne validation.hints.max{"max":60}',
    )
  })

  it('skips unknown items and empty limits; undefined when nothing applies', () => {
    expect(describeI18nRules([], deps)).toBeUndefined()
    expect(describeI18nRules([{}], deps)).toBeUndefined()
    expect(describeI18nRules(['nope' as never, { warning: true }], deps)).toBeUndefined()
  })
})

describe('appendHint', () => {
  it('no hint → base unchanged', () => {
    expect(appendHint('Titel', undefined)).toBe('Titel')
    expect(appendHint(undefined, undefined)).toBeUndefined()
  })
  it('no base → hint alone', () => {
    expect(appendHint(undefined, 'Max. 60 Zeichen.')).toBe('Max. 60 Zeichen.')
    expect(appendHint('  ', 'Max. 60 Zeichen.')).toBe('Max. 60 Zeichen.')
  })
  it('adds a full stop unless the base ends in punctuation', () => {
    expect(appendHint('Titel für Suchmaschinen', 'Max. 60 Zeichen.')).toBe(
      'Titel für Suchmaschinen. Max. 60 Zeichen.',
    )
    expect(appendHint('Titel. ', 'Max. 60 Zeichen.')).toBe('Titel. Max. 60 Zeichen.')
    expect(appendHint('Wirklich?', 'X.')).toBe('Wirklich? X.')
    expect(appendHint('Hinweis:', 'X.')).toBe('Hinweis: X.')
  })
})

describe('languageName', () => {
  it('names the language in the UI language, falls back to the code', () => {
    expect(languageName('de', 'de')).toBe('Deutsch')
    expect(languageName('en', 'de')).toBe('German')
    expect(languageName('de', '!!')).toBe('!!')
  })
})
