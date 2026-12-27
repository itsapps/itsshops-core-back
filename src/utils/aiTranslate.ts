// Pure helpers (no `sanity` import) so vitest can run them without a Studio.
// Every `i18n<Type>` field gets Assist's translate button unless its inner type isn't text.

/** Inner types of i18n fields that hold no translatable text. */
export const NON_TRANSLATABLE_I18N = ['slug', 'url', 'cropImage', 'baseImage']

const NON_TEXT_SCHEMA_TYPES = ['file', 'image']

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

interface TranslatableDeps {
  /** `ctx.config.localization.localizedFieldTypes` */
  localizedFieldTypes: string[]
  /** `ctx.featureRegistry.getSchema` */
  getSchema: (name: string) => { type?: string } | undefined
}

/** True for an i18n field type (`i18nString`, `i18nStandardContent`, …) whose inner type is text. */
export const isAiTranslatable = (
  type: string,
  { localizedFieldTypes, getSchema }: TranslatableDeps,
): boolean => {
  // Exact reverse of `createi18nFieldTypes`.
  const inner = localizedFieldTypes.find((t) => `i18n${capitalize(t)}` === type)
  if (!inner) return false
  if (NON_TRANSLATABLE_I18N.includes(inner)) return false
  const schemaType = getSchema(inner)?.type
  if (schemaType && NON_TEXT_SCHEMA_TYPES.includes(schemaType)) return false
  return true
}

/**
 * Merges `aiAssist.translateAction: true` into `options` for translatable fields. An explicit
 * `aiAssist.translateAction` on the field wins; other options and `aiAssist` keys are kept.
 */
export const withTranslateAction = <T extends Record<string, any> | undefined>(
  options: T,
  translatable: boolean,
): T | Record<string, any> => {
  if (!translatable) return options
  return {
    ...options,
    aiAssist: { translateAction: true, ...options?.aiAssist },
  }
}

/** Document `options` that switch AI Assist off for the type (`aiAssist: false`). */
export const withoutAssist = (options?: Record<string, any>): Record<string, any> => ({
  ...options,
  aiAssist: { exclude: true },
})
