/**
 * What a VinoFact wine's vintage becomes in the Studio and in `wine.vintage`. VinoFact's `year`
 * defaults to 2022 even for non-vintage wines, so `nonVintage` always wins over `year`.
 */

/** The literal vintage text of a non-vintage wine; reads the same in every locale. */
export const NON_VINTAGE = 'N.V.'

type VinofactVintageLike = { year: string | null; nonVintage?: boolean }

/**
 * The value written into `wine.vintage` (`undefined` = leave it unset). `showNonVintage` is the
 * shop's switch (`shopSettings.showNonVintage`): off, a non-vintage wine has no vintage.
 */
export function vintageFromVinofact(
  wine: VinofactVintageLike,
  { showNonVintage }: { showNonVintage: boolean },
): string | undefined {
  if (wine.nonVintage) return showNonVintage ? NON_VINTAGE : undefined
  return wine.year || undefined
}

/**
 * What VinoFact says, for display in the Studio (independent of the shop's switch): "N.V.", the
 * year, or `undefined` (callers add their own fallback, e.g. `—`).
 */
export function vinofactVintageLabel(wine: VinofactVintageLike): string | undefined {
  if (wine.nonVintage) return NON_VINTAGE
  return wine.year || undefined
}
