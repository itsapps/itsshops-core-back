// Translation styleguide for `@sanity/assist`. Assist rejects a styleguide longer than
// `ASSIST_STYLEGUIDE_MAX` characters by throwing on Studio startup, so `mapConfig` checks the
// combined length (core rules + `i18n.assistStyleguide`) itself and throws a clearer error.

export const ASSIST_STYLEGUIDE_MAX = 2000

export const CORE_ASSIST_STYLEGUIDE = [
  'Translation rules:',
  '- Keep URLs, e-mail addresses, phone numbers and proper names (people, places, brands, products) unchanged.',
  '- If the source text is already in the target language, return it unchanged.',
  '- Keep formatting, links and line breaks.',
].join('\n')

/** Core rules + the customer's addition; throws when Assist would reject the result. */
export const buildAssistStyleguide = (customerStyleguide?: string): string => {
  const styleguide = [CORE_ASSIST_STYLEGUIDE, customerStyleguide?.trim()].filter(Boolean).join('\n')
  if (styleguide.length > ASSIST_STYLEGUIDE_MAX) {
    const allowed = ASSIST_STYLEGUIDE_MAX - CORE_ASSIST_STYLEGUIDE.length - 1
    throw new Error(
      `i18n.assistStyleguide is too long: ${customerStyleguide?.trim().length} characters, max ${allowed}`,
    )
  }
  return styleguide
}
