import { describe, expect, it } from 'vitest'

import { page } from '../src/schemas/documents/page'
import { post } from '../src/schemas/documents/post'
import { seo } from '../src/schemas/objects/seo'

// Minimal build context: the field factory returns plain field objects, translations return the key.
const fakeCtx = {
  f: (name: string, type: string, options: Record<string, unknown> = {}) => ({ name, type, ...options }),
  t: { default: (key: string) => key },
  localizer: { value: (v: unknown) => v },
  format: { dateFormat: () => ({}) },
} as any

describe('hidden pages (editor-set noindex)', () => {
  for (const def of [page, post]) {
    describe(def.name, () => {
      const built = (def.build as any)(fakeCtx)

      it('has a noindex boolean in group seo, off by default, right after seo', () => {
        const names = built.fields.map((f: any) => f.name)
        expect(names.indexOf('noindex')).toBe(names.indexOf('seo') + 1)
        expect(built.fields.find((f: any) => f.name === 'noindex')).toMatchObject({
          type: 'boolean',
          group: 'seo',
          initialValue: false,
        })
      })

      it('preview marks a hidden document', () => {
        const slug = { current: 'gaestemappe' }
        expect(built.preview.prepare({ title: 'T', slug, noindex: true }).subtitle).toBe(
          `gaestemappe · ${def.name}.preview.hidden`,
        )
        expect(built.preview.prepare({ title: 'T', slug }).subtitle).toBe('gaestemappe')
      })
    })
  }

  it('the shared seo object has no noindex', () => {
    const built = (seo.build as any)(fakeCtx)
    expect(built.fields.map((f: any) => f.name)).not.toContain('noindex')
  })
})
