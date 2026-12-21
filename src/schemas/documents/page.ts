import { Slug } from 'sanity'

import { PageIcon } from '../../assets/icons'
import { ITSDocumentDefinition } from '../../types'
import { slugFormatWarning } from '../../utils/validation'

export const page: ITSDocumentDefinition = {
  name: 'page',
  type: 'document',
  icon: PageIcon,
  build: (ctx) => {
    const { f } = ctx
    return {
      groups: [{ name: 'page', default: true }, { name: 'seo' }, { name: 'content' }],
      fields: [
        f('title', 'i18nString', { i18n: 'atLeastOne', group: 'page' }),
        f('slug', 'i18nSlug', { group: 'page', validation: slugFormatWarning(ctx.t.default) }),
        f('seo', 'seo', { group: 'seo' }),
        // Editor-set noindex: robots noindex, left out of the sitemap and llms.txt (core-front).
        f('noindex', 'boolean', { group: 'seo', initialValue: false }),
      ],
      preview: {
        select: {
          title: 'title',
          slug: 'slug',
          noindex: 'noindex',
        },
        prepare({ title, slug, noindex }) {
          const s = ctx.localizer.value<Slug>(slug)?.current
          const hidden = noindex ? ctx.t.default('page.preview.hidden') : undefined
          return {
            title: ctx.localizer.value(title),
            subtitle: [s, hidden].filter(Boolean).join(' · ') || undefined,
          }
        },
      },
    }
  },
}
