/**
 * GROQ `order()` arguments for wine vintages: years newest first, then "N.V." (as a string it
 * would sort before the years, "N" > "2"). Non-wine variants compare `false`, unchanged. The
 * parentheses are needed — GROQ won't parse `a == b asc`.
 */
export const VINTAGE_ORDER = '(wine.vintage == "N.V.") asc, wine.vintage desc'

/**
 * GROQ `order()` arguments for a product's variants in the Studio (product child list, product
 * preview image): wine by vintage (`VINTAGE_ORDER`) + volume, physical/digital by their options'
 * `sortOrder` (as the variant axes on the site), `_createdAt` keeps everything else (bundles) stable.
 */
export const VARIANT_ORDER = `${VINTAGE_ORDER}, wine.volume desc, options[0]->sortOrder asc, options[1]->sortOrder asc, options[2]->sortOrder asc, _createdAt asc`
