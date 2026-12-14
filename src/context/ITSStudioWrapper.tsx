import { Flex, studioTheme, ThemeProvider } from '@sanity/ui'
import { LayoutProps } from 'sanity'

import { EnvironmentBanner } from '../components/studio/EnvironmentBanner'
import { useStudioUpdateNotice } from '../components/studio/useStudioUpdateNotice'
import { ITSCoreProvider } from '../context/ITSCoreProvider'
import { ITSContext } from '../types'

/** Studio chrome around the default layout: environment banner + update notice. */
function StudioChrome({ layout }: { layout: LayoutProps }) {
  useStudioUpdateNotice()
  return (
    <Flex direction="column" height="fill">
      <EnvironmentBanner />
      <Flex direction="column" flex={1} style={{ minHeight: 0 }}>
        {layout.renderDefault(layout)}
      </Flex>
    </Flex>
  )
}

export const ITSStudioWrapper = (ctx: ITSContext) => {
  // We return a function that Sanity expects for the 'layout' component
  const Wrapper = (props: LayoutProps) => (
    <ThemeProvider theme={studioTheme}>
      <ITSCoreProvider ctx={ctx}>
        <StudioChrome layout={props} />
      </ITSCoreProvider>
    </ThemeProvider>
  )
  Wrapper.displayName = 'ITSStudioWrapper'
  return Wrapper
}
