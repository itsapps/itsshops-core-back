import { Box, Button, Card, Flex, Stack, Text } from '@sanity/ui'
import { Autocomplete } from '@sanity/ui/autocomplete'
import { Menu, MenuButton, MenuDivider, MenuItem } from '@sanity/ui/menu'
import { useToast } from '@sanity/ui/toast'
import { ReactElement, useCallback, useEffect, useMemo, useState } from 'react'
import { FormField, type ObjectInputProps, PatchEvent, set, unset, useFormValue } from 'sanity'
import { IntentLink } from 'sanity/router'

import {
  EllipsisHorizontalIcon,
  LaunchIcon,
  SyncIcon,
  TrashIcon,
  WarningOutlineIcon,
} from '../../assets/icons'
// import { WineIcon } from '../assets/icons'
import { useITSContext } from '../../context/ITSCoreProvider'
import { VinofactWine } from '../../types'
import { variantDetails } from '../../utils/variantLabel'
import { vinofactVintageLabel, vintageFromVinofact } from '../../utils/vintage'
import { compareWineTitleVintage } from '../../utils/wineName'
import { WinePreview } from './WinePreview'

/** The published `shopSettings.showNonVintage` (drafts don't count). */
const SHOW_NON_VINTAGE_QUERY =
  '*[_type == "shopSettings" && !(_id in path("drafts.**"))][0].showNonVintage == true'

/** The product's other published variants — for the duplicate N.V. hint. */
const OTHER_VARIANTS_QUERY = `*[_type == "productVariant" && product._ref == $productId && _id != $id &&
  !(_id in path("drafts.**")) && !(_id in path("versions.**"))]{_id, wine}`

/** `drafts.x` / `versions.<release>.x` → `x`. */
function publishedDocId(id: string): string {
  return id.replace(/^(drafts\.|versions\.[^.]+\.)/, '')
}

interface WineOption {
  value: string
  payload: VinofactWine
}

export function WineSelector(props: ObjectInputProps): ReactElement {
  const { value, onChange, readOnly, elementProps, members, renderDefault, renderField } = props

  const wineIdMember = members.find((m) => m.kind === 'field' && m.name === 'vinofactWineId')
  // if (wineIdMember) {
  //   if (wineIdMember?.kind === 'field') {
  //     wineIdMember.
  //   }
  // }
  // const otherFields = members.filter(
  //   (member) => member.kind === 'field' && member.name !== 'vinofactWineId',
  // )
  const renderFieldOverride = useCallback(
    (fieldProps: any) => {
      if (fieldProps.name === 'vinofactWineId') return null
      return renderField(fieldProps)
    },
    [renderField],
  )

  const wineIdMarkers = wineIdMember?.kind === 'field' ? wineIdMember.field.validation : []
  const wineIdHasError = wineIdMarkers.some((m) => m.level === 'error')
  const wineIdHasWarning = wineIdMarkers.some((m) => m.level === 'warning')
  const wineIdWarningTone = wineIdHasWarning ? 'caution' : 'default'
  const wineIdTone = wineIdHasError ? 'critical' : wineIdWarningTone

  // const validationErrors = useMemo(
  //   () => validation.filter((error) => error.path.includes('vinofactWineId')),
  //   [validation],
  // )

  // const hasError = validationErrors.length > 0

  const { vinofactClient, sanityClient, secretsLoading, studioT, componentT, format, localizer } =
    useITSContext()
  const toast = useToast()

  const [wines, setWines] = useState<VinofactWine[]>([])
  /** Loaded together with the wines, so no wine can be picked before the switch is known. */
  const [showNonVintage, setShowNonVintage] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isReplacing, setIsReplacing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadWines = useCallback(async () => {
    // Right after a reload the secrets (VinoFact token) are still loading: wait, this runs again
    // once they're there
    if (secretsLoading) return
    if (!vinofactClient) {
      toast.push({
        status: 'error',
        title: componentT.default('vinofact.notInitialized.title'),
        description: componentT.default('vinofact.notInitialized.description'),
      })
      return
    }
    setError(null)
    setLoading(true)
    try {
      const [data, nonVintageOn] = await Promise.all([
        vinofactClient.getWines(),
        sanityClient.fetch<boolean>(SHOW_NON_VINTAGE_QUERY, {}, { perspective: 'raw' }),
      ])
      setShowNonVintage(nonVintageOn)
      setWines([...data.wines].sort(compareWineTitleVintage))
    } catch (err: any) {
      toast.push({
        status: 'error',
        title: componentT.default('vinofact.winesLoadedError.title'),
        description: err.message,
      })
      setError(err.message || componentT.default('vinofact.winesLoadedError.title'))
    } finally {
      setLoading(false)
    }
  }, [vinofactClient, sanityClient, secretsLoading, toast, componentT])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch wines on mount
    loadWines()
  }, [loadWines])

  const options = useMemo(
    (): WineOption[] =>
      wines.map((w) => ({
        value: w.id,
        payload: w,
      })),
    [wines],
  )

  const selectedWine = useMemo(
    () => wines.find((w) => w.id === value?.vinofactWineId),
    [wines, value],
  )

  const handleSelect = useCallback(
    (id: string) => {
      const selection = wines.find((w) => w.id === id)
      if (selection) {
        const vintage = vintageFromVinofact(selection, { showNonVintage })
        onChange(
          PatchEvent.from([
            set(selection.id, ['vinofactWineId']),
            vintage ? set(vintage, ['vintage']) : unset(['vintage']),
          ]),
        )
      } else {
        onChange(unset(['vinofactWineId']))
      }
      setIsReplacing(false)
    },
    [onChange, wines, showNonVintage],
  )
  const handleClearSelection = useCallback(() => {
    onChange(unset(['vinofactWineId']))
    setIsReplacing(false)
  }, [onChange])

  const openEditUrl = useCallback(
    () => selectedWine?.editUrl && window.open(selectedWine.editUrl, '_blank'),
    [selectedWine],
  )
  const handleIsReplacing = useCallback(() => setIsReplacing(true), [])

  const filterOption = useCallback((query: string, option: WineOption) => {
    const label = vinofactVintageLabel(option.payload)
    return `${option.payload.title} ${label ?? ''}`.toLowerCase().includes(query.toLowerCase())
  }, [])

  // ─── Duplicate N.V. hint ────────────────────────────────────────────────────
  // Another published variant of this product with a non-vintage wine and the same volume can't
  // be told apart in the shop: suggest switching that variant to this wine instead (a hint only).
  const docId = useFormValue(['_id']) as string | undefined
  const productRef = useFormValue(['product']) as { _ref?: string } | undefined
  const productId = productRef?._ref
  const volume = value?.volume as number | undefined
  const [otherVariants, setOtherVariants] = useState<
    { _id: string; wine?: { vinofactWineId?: string; volume?: number } }[]
  >([])
  const checkNonVintage = !!selectedWine?.nonVintage && !!productId && !!docId && !!volume

  useEffect(() => {
    if (!checkNonVintage) return undefined
    let cancelled = false
    sanityClient
      .fetch<typeof otherVariants>(
        OTHER_VARIANTS_QUERY,
        { productId, id: publishedDocId(docId!) },
        { perspective: 'raw' },
      )
      .then((res) => {
        if (!cancelled) setOtherVariants(res)
      })
      .catch(() => {
        // Only a hint: without it nothing breaks
        if (!cancelled) setOtherVariants([])
      })
    return () => {
      cancelled = true
    }
  }, [checkNonVintage, sanityClient, productId, docId])

  // Cheap (a handful of variants): computed per render, no memo
  const nonVintageConflict = checkNonVintage
    ? otherVariants
        .map((v) => ({
          variantId: v._id,
          volume: v.wine?.volume,
          wine: wines.find((w) => w.id === v.wine?.vinofactWineId),
        }))
        .find((v) => v.wine?.nonVintage && v.volume === volume && v.wine.id !== selectedWine?.id)
    : undefined

  const volumeText = volume
    ? variantDetails({ localizer, format }, { kind: 'wine', wineVolume: volume }) || String(volume)
    : ''

  const renderOption = useCallback(
    (option: WineOption) => (
      <Card as="button" padding={3} radius={0} borderBottom>
        <WinePreview wine={option.payload} />
      </Card>
    ),
    [],
  )
  const renderValue = useCallback((val: string, option?: WineOption) => {
    return option?.payload.title || val
  }, [])

  if (error) {
    return (
      <Card padding={3} radius={2} tone="caution" border>
        <Flex align="center" gap={3}>
          <Text size={2}>
            <WarningOutlineIcon />
          </Text>
          <Stack gap={2}>
            <Text size={1} weight="semibold">
              Vinofact Configuration Issue
            </Text>
            <Text size={1} muted>
              {error}
            </Text>
          </Stack>
        </Flex>
      </Card>
    )
  }

  const wineField =
    selectedWine && !isReplacing ? (
      <Card border radius={2} padding={1}>
        <Flex align="center">
          <Box flex={1} onClick={openEditUrl} style={{ cursor: 'pointer' }}>
            <Card padding={2} radius={1} tone={wineIdTone}>
              <WinePreview wine={selectedWine} />
            </Card>
          </Box>
          <MenuButton
            button={<Button mode="bleed" icon={EllipsisHorizontalIcon} />}
            id="wine-menu"
            menu={
              <Menu>
                <MenuItem
                  text={studioT('inputs.reference.action.clear')}
                  icon={TrashIcon}
                  tone="critical"
                  onClick={handleClearSelection}
                />
                <MenuItem
                  text={studioT('inputs.reference.action.replace')}
                  icon={SyncIcon}
                  onClick={handleIsReplacing}
                />
                <MenuDivider />
                <MenuItem
                  text={studioT('inputs.reference.action.open-in-new-tab')}
                  icon={LaunchIcon}
                  onClick={openEditUrl}
                />
              </Menu>
            }
          />
        </Flex>
      </Card>
    ) : (
      <Autocomplete
        // id="wine-autocomplete"
        loading={loading}
        // icon={SearchIcon}
        {...elementProps}
        openButton
        options={options}
        placeholder={studioT('inputs.reference.search-placeholder')}
        onSelect={handleSelect}
        // Custom Filter (Searches Title + Year)
        filterOption={filterOption}
        renderOption={renderOption}
        // What to display in the text field when an item is chosen
        renderValue={renderValue}
        readOnly={readOnly}
      />
    )

  return (
    <Stack gap={3}>
      {wineIdMember && wineIdMember.kind === 'field' && (
        <Stack gap={2}>
          {/* This renders the Label and Description automatically */}
          {/* <Text size={1} weight="semibold">
            {wineIdMember.field.schemaType.title}
          </Text>
          {wineIdMember.field.schemaType.description && (
            <Text size={1} muted>
              {wineIdMember.field.schemaType.description}
            </Text>
          )} */}
          <FormField
            path={wineIdMember?.field.path ?? []}
            title={wineIdMember?.field.schemaType.title}
            description={wineIdMember?.field.schemaType.description}
            validation={wineIdMember?.field.validation} // This renders the red error text below the input
          >
            {wineField}
          </FormField>
        </Stack>
      )}
      {/* Stays mounted, so the hint is announced when it appears */}
      <div role="status">
        {nonVintageConflict && (
          <Card padding={3} radius={2} tone="caution" border>
            <Stack gap={3}>
              <Text size={1} weight="semibold">
                {componentT.default('vinofact.nonVintage.title')}
              </Text>
              <Text size={1}>
                {componentT.default('vinofact.nonVintage.variantLine', undefined, {
                  volume: volumeText,
                  other: nonVintageConflict.wine?.title ?? '',
                })}
              </Text>
              <Text size={1}>
                <IntentLink
                  intent="edit"
                  params={{ id: nonVintageConflict.variantId, type: 'productVariant' }}
                >
                  {componentT.default('vinofact.nonVintage.openVariant')}
                </IntentLink>
              </Text>
            </Stack>
          </Card>
        )}
      </div>
      {renderDefault({ ...props, renderField: renderFieldOverride })}
      {/* <Card radius={2}>
        <Stack gap={4}>
          {otherFields.map((member) => {
            if (member.kind !== 'field') return null
            return (
              <MemberField
                key={member.key}
                member={member}
                renderField={renderField}
                renderInput={renderInput}
                renderPreview={renderPreview}
                renderItem={renderItem}
              />
            )
          })}
        </Stack>
      </Card> */}
    </Stack>
  )
}
