import { describe, expect, it } from 'vitest'

import { mapConfig } from '../src/config/mapper'
import { templateResolver } from '../src/config/templates'

const fakeCtx = (templates: any[], docs: any[] = [{ name: 'page' }]) =>
  ({
    config: { isDev: false, templates },
    featureRegistry: { isFeatureEnabled: () => false, getEnabledDocs: () => docs },
    t: {
      strict: (key: string) => ({ 'templates.page-event': 'Veranstaltung' })[key] ?? '',
      default: (key: string, fallback?: string) => ({ 'page.title': 'Seite' })[key] ?? fallback ?? key,
    },
  }) as any

const pageTemplate = { id: 'page', title: 'Page', schemaType: 'page', value: {} } as any

describe('customer templates (ItsshopsConfig.templates)', () => {
  it('mapConfig: defaults to none, dropped with ignoreExtensions', () => {
    const template = { id: 'x', schemaType: 'page', value: {} }
    expect(mapConfig({ settings: {} } as any).templates).toEqual([])
    expect(mapConfig({ settings: {}, templates: [template] } as any).templates).toEqual([template])
    expect(mapConfig({ settings: { ignoreExtensions: true }, templates: [template] } as any).templates).toEqual([])
  })

  it('without customer templates the result is unchanged', () => {
    expect(templateResolver([pageTemplate], fakeCtx([]))).toEqual([pageTemplate])
  })

  it('appends them with a translated title, falling back to the type title', () => {
    const result = templateResolver(
      [pageTemplate],
      fakeCtx([
        { id: 'page-event', schemaType: 'page', value: { pageKind: 'event' } },
        { id: 'page-other', schemaType: 'page', value: {} },
      ]),
    )
    expect(result.map((t) => [t.id, t.title])).toEqual([
      ['page', 'Page'],
      ['page-event', 'Veranstaltung'],
      ['page-other', 'Seite'],
    ])
    expect(result[1].value).toEqual({ pageKind: 'event' })
  })

  it('skips templates for types that cannot be created', () => {
    const result = templateResolver([], fakeCtx([{ id: 'x', schemaType: 'fact', value: {} }]))
    expect(result).toEqual([])
  })
})
