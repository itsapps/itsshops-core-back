import { describe, expect, it } from 'vitest'

import { customer } from '../src/schemas/documents/customer'
import { newsletterSubscriber } from '../src/schemas/documents/newsletterSubscriber'
import { isAiTranslatable, withoutAssist, withTranslateAction } from '../src/utils/aiTranslate'

const schemas: Record<string, { type: string }> = {
  standardContent: { type: 'object' },
  pdfFile: { type: 'file' },
  photo: { type: 'image' },
}
const deps = {
  localizedFieldTypes: [
    'string',
    'url',
    'text',
    'slug',
    'cropImage',
    'baseImage',
    'standardContent',
    'pdfFile',
    'photo',
  ],
  getSchema: (name: string) => schemas[name],
}

describe('isAiTranslatable', () => {
  it('true for text-like i18n types', () => {
    expect(isAiTranslatable('i18nString', deps)).toBe(true)
    expect(isAiTranslatable('i18nText', deps)).toBe(true)
    expect(isAiTranslatable('i18nStandardContent', deps)).toBe(true)
  })
  it('false for non-text inner types', () => {
    expect(isAiTranslatable('i18nSlug', deps)).toBe(false)
    expect(isAiTranslatable('i18nUrl', deps)).toBe(false)
    expect(isAiTranslatable('i18nCropImage', deps)).toBe(false)
    expect(isAiTranslatable('i18nBaseImage', deps)).toBe(false)
    expect(isAiTranslatable('i18nPdfFile', deps)).toBe(false)
    expect(isAiTranslatable('i18nPhoto', deps)).toBe(false)
  })
  it('false for non-i18n and unknown types', () => {
    expect(isAiTranslatable('string', deps)).toBe(false)
    expect(isAiTranslatable('i18nUnknown', deps)).toBe(false)
  })
})

describe('withTranslateAction', () => {
  it('adds the button', () => {
    expect(withTranslateAction(undefined, true)).toEqual({ aiAssist: { translateAction: true } })
  })
  it('explicit translateAction: false wins', () => {
    expect(withTranslateAction({ aiAssist: { translateAction: false } }, true)).toEqual({
      aiAssist: { translateAction: false },
    })
  })
  it('keeps custom options and other aiAssist keys', () => {
    const list = [{ value: 'a' }]
    expect(withTranslateAction({ list, aiAssist: { exclude: true } }, true)).toEqual({
      list,
      aiAssist: { translateAction: true, exclude: true },
    })
  })
  it('not translatable → options unchanged', () => {
    const options = { list: [] }
    expect(withTranslateAction(options, false)).toBe(options)
    expect(withTranslateAction(undefined, false)).toBeUndefined()
  })
})

describe('withoutAssist', () => {
  it('excludes a document without options', () => {
    expect(withoutAssist(undefined)).toEqual({ aiAssist: { exclude: true } })
  })
  it('keeps other options', () => {
    expect(withoutAssist({ canvasApp: { exclude: true } })).toEqual({
      canvasApp: { exclude: true },
      aiAssist: { exclude: true },
    })
  })
})

// The order documents import `.tsx` files, which vitest can't load here.
describe('documents with personal data', () => {
  it.each([customer, newsletterSubscriber])('$name has AI Assist off', (definition) => {
    expect(definition.aiAssist).toBe(false)
  })
})
