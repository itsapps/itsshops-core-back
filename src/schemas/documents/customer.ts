import { FieldDefinition } from 'sanity'

import { CustomerIcon } from '../../assets/icons'
import { ITSDocumentDefinition } from '../../types'

export const customer: ITSDocumentDefinition = {
  name: 'customer',
  type: 'document',
  icon: CustomerIcon,
  feature: 'users',
  allowCreate: false,
  aiAssist: false,
  disallowedActions: ['duplicate'],
  build: (ctx) => {
    const { f } = ctx
    const groups = ['general', 'address'].map((name, index) => ({
      name,
      ...(index === 0 && { default: true }),
    }))

    const fieldsMap: Record<string, FieldDefinition[]> = {
      general: [
        f('email', 'string', { readOnly: true }),
        f('locale', 'string', {
          options: {
            list: ctx.config.localization.uiLanguages.map((language) => ({
              title: language.title,
              value: language.id,
            })),
          },
        }),

        f('customerNumber', 'string', { readOnly: true }),
        f('customerGroups', 'array', {
          of: [
            {
              type: 'reference',
              title: ctx.t.default('customerGroup.title'),
              to: [{ type: 'customerGroup' }],
            },
          ],
        }),

        f('supabaseId', 'string', {
          readOnly: true,
        }),

        f('status', 'string', {
          readOnly: true,
          options: {
            list: [{ value: 'registered' }, { value: 'invited' }, { value: 'active' }],
            layout: 'dropdown',
          },
          validation: (rule) => rule.required(),
        }),
      ],
      address: [f('address', 'address', {})],
    }

    const fields = groups
      .map(({ name }) => [...fieldsMap[name].map((field) => ({ ...field, group: name }))])
      .flat()

    return {
      groups,
      fields,
      preview: {
        select: {
          address: 'address',
          status: 'status',
        },
        prepare: ({ address, status }) => {
          const title = [address?.prename, address?.lastname].filter(Boolean).join(' ') || 'No Name'
          const statusString = `${ctx.schemaT.default('customer.fields.status.options.active')}: ${status === 'active' ? '✅' : '❌'}`
          return {
            title,
            subtitle: statusString,
            media: CustomerIcon,
          }
        },
      },
    }
  },
}
