import { Button, Stack, Text } from '@sanity/ui'
import { useToast } from '@sanity/ui/toast'
import { useEffect, useRef } from 'react'

import { useITSContext } from '../../context/ITSCoreProvider'
import { entryScript, scriptSources } from './studioChrome'

const CHECK_INTERVAL_MS = 5 * 60 * 1000
const TOAST_ID = 'its-studio-update'

const reloadStudio = () => window.location.reload()

async function fetchLiveEntryScript(): Promise<string | null> {
  // Any Studio path serves index.html (SPA fallback); no-store skips the HTTP cache.
  const res = await fetch(window.location.pathname, { cache: 'no-store' })
  if (!res.ok) return null
  return entryScript(scriptSources(await res.text()))
}

/**
 * An open Studio tab keeps the code it loaded with; after a deploy it only gets the new one on a
 * reload. This compares the tab's entry bundle with the live index.html (when the tab becomes
 * visible or focused again, and every few minutes) and on a difference shows a lasting toast with a reload
 * button. No automatic reload: an editor may be in the middle of a dialog.
 */
export function useStudioUpdateNotice(): void {
  const { componentT } = useITSContext()
  const t = componentT.default
  const toast = useToast()
  const shown = useRef(false)

  useEffect(() => {
    const current = entryScript(
      Array.from(document.scripts, (script) => script.getAttribute('src') ?? ''),
    )
    if (!current) return undefined

    let checking = false
    const check = async () => {
      if (shown.current || checking || document.visibilityState !== 'visible') return
      checking = true
      try {
        const live = await fetchLiveEntryScript()
        if (live && live !== current) {
          shown.current = true
          toast.push({
            id: TOAST_ID,
            status: 'info',
            closable: true,
            duration: Infinity,
            title: t('studioUpdate.title'),
            description: (
              <Stack gap={3}>
                <Text size={1}>{t('studioUpdate.description')}</Text>
                <Button
                  mode="ghost"
                  tone="primary"
                  text={t('studioUpdate.reload')}
                  onClick={reloadStudio}
                />
              </Stack>
            ),
          })
        }
      } catch {
        // offline or a deploy in progress — try again later
      } finally {
        checking = false
      }
    }

    // check() catches its own errors
    const run = () => {
      check()
    }
    // visibilitychange = back from another tab; focus = back from another app window
    document.addEventListener('visibilitychange', run)
    window.addEventListener('focus', run)
    const interval = setInterval(run, CHECK_INTERVAL_MS)
    return () => {
      document.removeEventListener('visibilitychange', run)
      window.removeEventListener('focus', run)
      clearInterval(interval)
    }
  }, [t, toast])
}
