/**
 * Wine-name helpers for the Product Manager. VinoFact has no link between the vintages of a
 * wine (every vintage is its own wine with a free-text name + year), so the tool groups them by
 * a normalized name. Pure functions, shared by the wine grid and the duplicate check.
 */

/** "Ried Steinberg 2023" → "Ried Steinberg" (a trailing 4-digit year). */
export function stripYear(title: string): string {
  return title.replace(/\s*\d{4}\s*$/, '').trim()
}

/** Lower-case, accents folded ("Grüner" → "gruner"), whitespace collapsed. */
export function normalizeTitle(title: string): string {
  return title.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim()
}

/** `normalizeTitle(stripYear(title))` — the key the grid groups the vintages of a wine by. */
export function normalizeWineName(title: string): string {
  return normalizeTitle(stripYear(title))
}

type WineLike = { id: string; title: string; year: string | null; nonVintage?: boolean }

/** Sort rank: a year (by itself), then N.V., then no year. An N.V. wine's leftover year is ignored. */
function vintageRank(w: WineLike): number {
  if (w.nonVintage) return -1
  return Number(w.year) || -2
}

/** Newest vintage first, then non-vintage (N.V.) wines, then wines without a year; then by title. */
export function compareVintageDesc(a: WineLike, b: WineLike): number {
  const ra = vintageRank(a)
  const rb = vintageRank(b)
  if (ra !== rb) return rb - ra
  return a.title.localeCompare(b.title)
}

/** By title, then newest vintage first (N.V. after the years) — the wine pickers' list order. */
export function compareWineTitleVintage(a: WineLike, b: WineLike): number {
  return a.title.localeCompare(b.title) || compareVintageDesc(a, b)
}

/** "Brut Rosé NV" / "… N.V." — a VinoFact name that already says it is non-vintage. */
export function endsWithNonVintage(title: string): boolean {
  return /\bN\.?V\.?$/i.test(title.trim())
}

export type NonVintageConflict = {
  /** The ticked cell's wine. */
  wineId: string
  /** The other N.V. wine with the same volume — an existing variant's or another ticked cell's. */
  otherWineId: string
  volume: number
}

/**
 * Pairs of non-vintage wines that would end up with the same volume on one product: in the shop
 * both are "N.V." (or no vintage) + that volume, so neither the variant picker nor an order can
 * tell them apart. `ticked` / `existingKeys` are `wineId:volume` keys; wines missing from
 * `winesById` don't count. Each pair once.
 */
export function nonVintageConflicts(
  ticked: Iterable<string>,
  existingKeys: Iterable<string>,
  winesById: Map<string, Pick<WineLike, 'nonVintage'>>,
): NonVintageConflict[] {
  const parse = (key: string) => {
    const at = key.lastIndexOf(':')
    return { wineId: key.slice(0, at), volume: Number(key.slice(at + 1)) }
  }
  const isNv = (id: string) => !!winesById.get(id)?.nonVintage
  const existing = [...existingKeys].map(parse).filter((c) => isNv(c.wineId))
  const tickedNv = [...ticked].map(parse).filter((c) => isNv(c.wineId))
  const conflicts: NonVintageConflict[] = []
  const seen = new Set<string>()
  const add = (wineId: string, otherWineId: string, volume: number) => {
    const pair = `${[wineId, otherWineId].sort().join('|')}:${volume}`
    if (seen.has(pair)) return
    seen.add(pair)
    conflicts.push({ wineId, otherWineId, volume })
  }
  tickedNv.forEach((cell, i) => {
    for (const e of existing) {
      if (e.volume === cell.volume && e.wineId !== cell.wineId)
        add(cell.wineId, e.wineId, cell.volume)
    }
    for (const other of tickedNv.slice(i + 1)) {
      if (other.volume === cell.volume && other.wineId !== cell.wineId) {
        add(cell.wineId, other.wineId, cell.volume)
      }
    }
  })
  return conflicts
}

/** Every wine whose normalized name matches one of the seeds' (the seeds included). */
export function matchingWines<W extends WineLike>(wines: W[], seedIds: string[]): W[] {
  const seeds = wines.filter((w) => seedIds.includes(w.id))
  const names = new Set(seeds.map((w) => normalizeWineName(w.title)))
  return wines.filter((w) => seedIds.includes(w.id) || names.has(normalizeWineName(w.title)))
}

/**
 * The grid's rows: the seeds' matches plus the wines the editor added, minus the ones they
 * removed, newest vintage first.
 */
export function gridWines<W extends WineLike>(
  wines: W[],
  seedIds: string[],
  addedIds: string[],
  removedIds: string[],
): W[] {
  const matched = matchingWines(wines, seedIds)
  const ids = new Set(matched.map((w) => w.id))
  const added = wines.filter((w) => addedIds.includes(w.id) && !ids.has(w.id))
  return [...matched, ...added].filter((w) => !removedIds.includes(w.id)).sort(compareVintageDesc)
}

/**
 * Which grid rows are shown while "show older" is collapsed: the newest `limit` rows plus every
 * row in `keep` (rows with existing or ticked cells, rows the editor added). Keeps the order.
 */
export function visibleGridWines<W extends WineLike>(
  rows: W[],
  keep: Set<string>,
  limit: number,
): W[] {
  return rows.filter((w, i) => i < limit || keep.has(w.id))
}

/**
 * The grid's columns (ml): the volumes in use, 750 and the ones the editor added, unique and
 * ascending.
 */
export function gridVolumes(used: number[], added: number[]): number[] {
  return [...new Set([...used, 750, ...added])]
    .filter((v) => Number.isFinite(v) && v > 0)
    .sort((a, b) => a - b)
}
