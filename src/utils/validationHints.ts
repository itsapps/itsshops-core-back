// Pure helpers (no `sanity` import) so vitest can run them without a Studio.
// Sanity's AI tools read the schema manifest, which drops `custom()` validation functions — the
// i18n rules are all `custom()`, so the field builder appends a generated sentence per rule to the
// field description. That way the description always matches the rule.
import type { I18nRuleShortcut, TranslatorFunction } from '../types'

interface HintDeps {
  t: TranslatorFunction
  /** Language name of the default locale in the Studio's UI language (e.g. "Deutsch"). */
  localeName: string
}

const describeLimits = (
  { min, max, warning }: { min?: number; max?: number; warning?: boolean },
  t: TranslatorFunction,
): string | undefined => {
  // Same truthiness as `i18nValidators.contentLimits`.
  const key = (name: string, recommended: string) =>
    `validation.hints.${warning ? recommended : name}`
  if (min && max) return t(key('range', 'recommendedRange'), undefined, { min, max })
  if (min) return t(key('min', 'recommendedMin'), undefined, { min })
  if (max) return t(key('max', 'recommendedMax'), undefined, { max })
  return undefined
}

const describeRule = (item: I18nRuleShortcut, { t, localeName }: HintDeps): string | undefined => {
  switch (item) {
    case 'requiredDefault':
      return t('validation.hints.requiredDefault', undefined, { locale: localeName })
    case 'requiredDefaultWarning':
      return t('validation.hints.recommendedDefault', undefined, { locale: localeName })
    case 'requiredAll':
      return t('validation.hints.requiredAll')
    case 'atLeastOne':
      return t('validation.hints.atLeastOne')
    case 'atLeastOneWarning':
      return t('validation.hints.recommendedAtLeastOne')
    default:
      if (typeof item === 'object' && item !== null) return describeLimits(item, t)
      return undefined
  }
}

/** One sentence per rule, joined with a space; `undefined` when no rule produces a hint. */
export const describeI18nRules = (
  items: I18nRuleShortcut[],
  deps: HintDeps,
): string | undefined => {
  const hints = items.map((item) => describeRule(item, deps)).filter(Boolean)
  return hints.length ? hints.join(' ') : undefined
}

/** Appends `hint` to `base` as a new sentence. */
export const appendHint = (
  base: string | undefined,
  hint: string | undefined,
): string | undefined => {
  if (!hint) return base
  const trimmed = base?.trim()
  if (!trimmed) return hint
  const sentence = /[.!?:]$/.test(trimmed) ? trimmed : `${trimmed}.`
  return `${sentence} ${hint}`
}

/** Language name of `code` in `uiLocale` ("de" in "de" → "Deutsch"); the code itself on error. */
export const languageName = (uiLocale: string, code: string): string => {
  try {
    return new Intl.DisplayNames([uiLocale], { type: 'language' }).of(code) || code
  } catch {
    return code
  }
}
