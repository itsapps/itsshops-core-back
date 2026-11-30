import { Badge, Flex, Inline, Stack, Text } from '@sanity/ui'
import { ReactElement } from 'react'

import { WineIcon } from '../../assets/icons'
import { VinofactWine } from '../../types'
import { vinofactVintageLabel } from '../../utils/vintage'

export const WinePreview = ({ wine }: { wine: VinofactWine }): ReactElement => (
  <Flex align="center" gap={3}>
    <Text size={2} muted>
      <WineIcon />
    </Text>
    <Stack gap={2} flex={1}>
      <Text weight="semibold" size={1}>
        {wine.title}
      </Text>
      <Inline gap={2}>
        <Badge>
          <Flex align="center" gap={1}>
            {vinofactVintageLabel(wine) ?? '—'}
          </Flex>
        </Badge>
        <Text size={1} muted>
          /{wine.slug}
        </Text>
      </Inline>
    </Stack>
  </Flex>
)
