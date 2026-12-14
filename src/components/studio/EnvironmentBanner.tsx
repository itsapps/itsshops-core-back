import { Card, Text } from '@sanity/ui'
import { ReactElement } from 'react'

import { useITSContext } from '../../context/ITSCoreProvider'
import { resolveEnvironment } from './studioChrome'

/**
 * A strip above the Studio outside production: names the environment and the dataset, so editors
 * don't mistake a test Studio for the live one. The text carries the meaning; the tone (caution =
 * staging, suggest = development) is only a second cue.
 */
export function EnvironmentBanner(): ReactElement | null {
  const { componentT, config } = useITSContext()
  const t = componentT.default
  const environment = resolveEnvironment(config.environment, window.location.hostname)
  if (!environment || environment === 'production') return null

  return (
    <Card
      data-testid="its-environment-banner"
      tone={environment === 'staging' ? 'caution' : 'suggest'}
      paddingX={3}
      paddingY={2}
      borderBottom
    >
      <Text size={1} weight="medium" align="center">
        {t('studioEnvironment.banner', undefined, {
          environment: t(`studioEnvironment.${environment}`),
          dataset: config.dataset,
        })}
      </Text>
    </Card>
  )
}
