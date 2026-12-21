import { Slug } from 'sanity'

import { NoteIcon } from '../../assets/icons'
import { ITSDocumentDefinition } from '../../types'
import { slugFormatWarning } from '../../utils/validation'

export const post: ITSDocumentDefinition = {
  name: 'post',
  type: 'document',
  icon: NoteIcon,
  feature: 'blog',
  build: (ctx) => {
    const { f } = ctx
    return {
      groups: [{ name: 'post', default: true }, { name: 'seo' }, { name: 'content' }],
      fields: [
        f('title', 'i18nString', { i18n: 'atLeastOne', group: 'post' }),
        f('slug', 'i18nSlug', { group: 'post', validation: slugFormatWarning(ctx.t.default) }),
        f('publishedAt', 'datetime', {
          options: ctx.format.dateFormat('datetime'),
          group: 'post',
        }),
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
          const hidden = noindex ? ctx.t.default('post.preview.hidden') : undefined
          return {
            title: ctx.localizer.value(title),
            subtitle: [s, hidden].filter(Boolean).join(' · ') || undefined,
          }
        },
      },
    }
  },
}
