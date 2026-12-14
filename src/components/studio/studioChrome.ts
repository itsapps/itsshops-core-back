/** Pure helpers of the Studio chrome (environment banner, update notice) — tested without a DOM. */
import type { StudioEnvironment } from '../../types'

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]'])

/** The configured environment; unset on a local host counts as `development` (`sanity dev`). */
export function resolveEnvironment(
  configured: StudioEnvironment | undefined,
  hostname: string,
): StudioEnvironment | undefined {
  if (configured) return configured
  return LOCAL_HOSTS.has(hostname) ? 'development' : undefined
}

const ENTRY_SCRIPT = /\/static\/sanity-[\w-]+\.js$/

/**
 * The Studio's entry bundle among script URLs — `sanity build` names it by content hash
 * (`/static/sanity-<hash>.js`), so a deploy with changed code has a new name. `null` when there is
 * none (e.g. `sanity dev`).
 */
export function entryScript(srcs: string[]): string | null {
  return srcs.find((src) => ENTRY_SCRIPT.test(src)) ?? null
}

/** `src` of every `<script>` in an HTML document. */
export function scriptSources(html: string): string[] {
  return Array.from(html.matchAll(/<script\b[^>]*\ssrc=["']([^"']+)["']/gi), (m) => m[1])
}
