import { describe, expect, it } from 'vitest'

import {
  entryScript,
  resolveEnvironment,
  scriptSources,
} from '../src/components/studio/studioChrome'
import { mapConfig } from '../src/config/mapper'

const base = { settings: {} } as Parameters<typeof mapConfig>[0]

describe('studio environment', () => {
  it('reads SANITY_STUDIO_ENV, case-insensitive; unknown or unset → undefined', () => {
    const prev = process.env.SANITY_STUDIO_ENV
    try {
      process.env.SANITY_STUDIO_ENV = ' Staging '
      expect(mapConfig(base).environment).toBe('staging')
      process.env.SANITY_STUDIO_ENV = 'prod'
      expect(mapConfig(base).environment).toBeUndefined()
      delete process.env.SANITY_STUDIO_ENV
      expect(mapConfig(base).environment).toBeUndefined()
      expect(mapConfig({ ...base, environment: 'production' }).environment).toBe('production')
    } finally {
      if (prev === undefined) delete process.env.SANITY_STUDIO_ENV
      else process.env.SANITY_STUDIO_ENV = prev
    }
  })

  it('unset counts as development only on a local host', () => {
    expect(resolveEnvironment(undefined, 'localhost')).toBe('development')
    expect(resolveEnvironment(undefined, '127.0.0.1')).toBe('development')
    expect(resolveEnvironment(undefined, 'studio.example.com')).toBeUndefined()
    expect(resolveEnvironment('production', 'localhost')).toBe('production')
    expect(resolveEnvironment('staging', 'studio.example.com')).toBe('staging')
  })
})

describe('studio update notice', () => {
  const html = `<!DOCTYPE html><html><head>
    <script>window.x = 1</script>
    <script src="https://core.sanity-cdn.com/bridge.js" async type="module" data-sanity-core></script>
    <script src="/static/sanity-BGdEfrbW.js" type="module"></script>
  </head><body></body></html>`

  it('finds the hashed entry bundle of a built Studio', () => {
    expect(entryScript(scriptSources(html))).toBe('/static/sanity-BGdEfrbW.js')
  })

  it('none in a dev Studio', () => {
    const dev = '<script type="module" src="/.sanity/runtime/app.js"></script>'
    expect(entryScript(scriptSources(dev))).toBeNull()
  })
})
