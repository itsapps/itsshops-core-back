import { WineIcon } from '../../assets/icons'
import { ITSSchemaDefinition } from '../../types'
// import { WineIdInput } from '../../components/products/WineIdInput'

export const wine: ITSSchemaDefinition = {
  name: 'wine',
  type: 'object',
  feature: 'shop.productKind.wine',
  icon: WineIcon,
  build: (ctx) => {
    const { f } = ctx
    const vinofactEnabled = ctx.featureRegistry.isFeatureEnabled('shop.vinofact')
    return {
      fields: [
        ...(vinofactEnabled
          ? [
              f('vinofactWineId', 'string', {
                validation: (Rule) => Rule.required(),
                // components: { input: WineIdInput },
              }),
            ]
          : []),
        f('volume', 'number', {
          validation: (Rule) => Rule.required(),
          options: {
            list: ctx.constants.volumeOptions,
          },
        }),
        // With VinoFact the vintage comes from the picked wine (`utils/vintage.ts`): read-only
        // there, so the Studio always shows VinoFact + the shop's N.V. switch.
        vinofactEnabled
          ? f('vintage', 'string', {
              // Field paste resolves readOnly with `parent: null`, so also read the variant's
              // `wine` from the document (the only place this object is used).
              readOnly: ({ parent, document }) =>
                !!((parent ?? document?.wine) as { vinofactWineId?: string } | undefined)
                  ?.vinofactWineId,
              description: ctx.t.default('wine.fields.vintage.vinofactDescription'),
            })
          : f('vintage', 'string'),
      ],
      // preview: {
      //   select: {
      //     title: 'url',
      //     subtitle: 'start',
      //   },
      // },
    }
  },
}
