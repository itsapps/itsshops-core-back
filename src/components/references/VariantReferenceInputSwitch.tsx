import { type ReactElement } from 'react'
import { type InputProps, type ReferenceInputProps } from 'sanity'

import { isVariantReferenceType } from '../../utils/variantSearch'
import { VariantReferenceInput } from './VariantReferenceInput'

/**
 * Plugin-level `form.components.input` (src/index.ts): references whose `to` is exactly
 * `productVariant` (fields, array members, aliases like `variantLink` — also in customer schemas)
 * get `VariantReferenceInput`, which finds variants by their product's title. Everything else
 * renders as before.
 */
export function VariantReferenceInputSwitch(props: InputProps): ReactElement {
  if (isVariantReferenceType(props.schemaType as never)) {
    return <VariantReferenceInput {...(props as ReferenceInputProps)} />
  }
  return props.renderDefault(props)
}
