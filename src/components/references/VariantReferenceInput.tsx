import { Box, Button, Card, Flex, Stack, Text } from '@sanity/ui'
import { Autocomplete } from '@sanity/ui/autocomplete'
import { Menu, MenuButton, MenuDivider, MenuItem } from '@sanity/ui/menu'
import { useToast } from '@sanity/ui/toast'
import { type ReactElement, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ChangeIndicator,
  Preview,
  type ReferenceInputProps,
  set,
  setIfMissing,
  unset,
  useClient,
  useFormValue,
  usePerspective,
  useSchema,
  useSource,
} from 'sanity'
import { useRouter } from 'sanity/router'

import {
  CloseIcon,
  EllipsisHorizontalIcon,
  LaunchIcon,
  SyncIcon,
  TrashIcon,
} from '../../assets/icons'
import { useITSContext } from '../../context/ITSCoreProvider'
import { buildVariantSearch, getAtPath } from '../../utils/variantSearch'

type Hit = { _id: string; _type: string }
type FilterResult = { filter?: string; params?: Record<string, unknown> }
type FilterOptions = {
  filter?: string | ((context: Record<string, unknown>) => FilterResult | Promise<FilterResult>)
  filterParams?: Record<string, unknown>
}
type Option = { value: string; hit: Hit }

const DEBOUNCE_MS = 250
const noFilter = () => true
const emptyValue = () => ''

/**
 * Reference input for references whose `to` is exactly `productVariant` (registered globally by
 * `VariantReferenceInputSwitch`). Unlike Sanity's picker it also finds a variant by its product's
 * title / internal name, vintage, SKU and option titles (`utils/variantSearch.ts`). Published
 * variants only. Writes the same patches as Sanity's own input (keeps `_key`, the member's
 * `_type` and `_weak`).
 */
export function VariantReferenceInput(props: ReferenceInputProps): ReactElement {
  const {
    value,
    onChange,
    readOnly,
    schemaType,
    path,
    focusPath,
    onPathFocus,
    elementProps,
    changed,
    focused,
  } = props
  const { config, componentT, studioT } = useITSContext()
  const client = useClient({ apiVersion: config.apiVersion })
  const schema = useSchema()
  const variantType = schema.get('productVariant')
  const { perspectiveStack } = usePerspective()
  const { getClient } = useSource()
  const router = useRouter()
  const toast = useToast()

  // Read in the search only — keeps edits elsewhere in the document from re-running it
  const formDocument = useFormValue([])
  const documentRef = useRef(formDocument)
  useEffect(() => {
    documentRef.current = formDocument
  }, [formDocument])

  const ref = value?._ref
  const isEditing = !ref || focusPath[0] === '_ref'

  const [query, setQuery] = useState('')
  const [hits, setHits] = useState<Hit[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState('')
  // the open button (chevron) lists all variants the filter allows, like Sanity's picker
  const [browsing, setBrowsing] = useState(false)
  const requestRef = useRef(0)

  const options = schemaType.options as FilterOptions | undefined

  const resolveFilter = useCallback(async (): Promise<FilterResult> => {
    if (!options?.filter) return {}
    if (typeof options.filter === 'function') {
      // Same context as Sanity's resolveUserDefinedFilter
      const document = documentRef.current
      const parentPath = path.slice(0, -1)
      return options.filter({
        document,
        parentPath,
        parent: getAtPath(document, parentPath),
        perspective: perspectiveStack,
        getClient,
      })
    }
    return { filter: options.filter, params: options.filterParams }
  }, [options, path, perspectiveStack, getClient])

  useEffect(() => {
    const input = query.trim()
    requestRef.current += 1
    const requestId = requestRef.current
    if (!input && !browsing) return undefined
    const timer = setTimeout(async () => {
      try {
        const { filter, params } = await resolveFilter()
        const search = buildVariantSearch({
          input,
          filter,
          filterParams: params,
          lang: config.localization.defaultLocale,
        })
        const result = await client.fetch<Hit[]>(search.query, search.params)
        if (requestId !== requestRef.current) return
        setHits(result)
        setSearched(input)
      } catch (err) {
        if (requestId !== requestRef.current) return
        setHits([])
        setSearched('')
        toast.push({
          status: 'error',
          title: componentT.default('variantReferenceInput.searchError'),
          description: err instanceof Error ? err.message : String(err),
        })
      } finally {
        if (requestId === requestRef.current) setLoading(false)
      }
    }, DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [query, browsing, resolveFilter, client, config.localization.defaultLocale, toast, componentT])

  // Without input nothing is searched; old hits are hidden, not reset (no setState in the effect)
  const hasQuery = query.trim() !== ''
  const active = hasQuery || browsing
  const autocompleteOptions = useMemo<Option[]>(
    () => (active ? hits.map((hit) => ({ value: hit._id, hit })) : []),
    [hits, active],
  )

  const handleSelect = useCallback(
    (id: string) => {
      if (!id) return
      onChange([
        setIfMissing({}),
        set(schemaType.name, ['_type']),
        set(id, ['_ref']),
        schemaType.weak ? set(true, ['_weak']) : unset(['_weak']),
        unset(['_strengthenOnPublish']),
      ])
      setQuery('')
      setBrowsing(false)
      onPathFocus([])
    },
    [onChange, onPathFocus, schemaType.name, schemaType.weak],
  )

  const handleQueryChange = useCallback((q: string | null) => {
    const next = q ?? ''
    setQuery(next)
    // typing replaces the full list; the effect searches after the debounce
    setBrowsing(false)
    setLoading(next.trim() !== '')
  }, [])
  const openButton = useMemo(
    () => ({
      'aria-label': componentT.default('variantReferenceInput.showAll'),
      onClick: () => {
        setSearched('')
        setBrowsing(true)
        setLoading(true)
      },
    }),
    [componentT],
  )
  const handleClear = useCallback(() => onChange(unset()), [onChange])
  const handleReplace = useCallback(() => onPathFocus(['_ref']), [onPathFocus])
  const handleCancelReplace = useCallback(() => {
    setQuery('')
    setBrowsing(false)
    onPathFocus([])
  }, [onPathFocus])
  const handleOpen = useCallback(() => {
    if (ref) router.navigateIntent('edit', { id: ref, type: 'productVariant' })
  }, [ref, router])

  // "Replace" re-shows the search field: move focus into it
  const wasEditing = useRef(isEditing)
  useEffect(() => {
    if (isEditing && !wasEditing.current && elementProps.id) {
      window.requestAnimationFrame(() => document.getElementById(elementProps.id)?.focus())
    }
    wasEditing.current = isEditing
  }, [isEditing, elementProps.id])

  const renderOption = useCallback(
    (option: Option) => (
      <Card as="button" padding={1} radius={2}>
        {variantType ? (
          <Preview schemaType={variantType} value={option.hit} layout="default" />
        ) : (
          <Text size={1}>{option.hit._id}</Text>
        )}
      </Card>
    ),
    [variantType],
  )

  const preview =
    ref && variantType ? (
      <Preview
        schemaType={variantType}
        value={{ _id: ref, _type: 'productVariant' }}
        layout="default"
      />
    ) : (
      <Text size={1}>{ref}</Text>
    )

  let status = ''
  if (active) {
    if (loading) status = componentT.default('variantReferenceInput.searching')
    else if (browsing && hits.length === 0)
      status = componentT.default('variantReferenceInput.noneAvailable')
    else if (searched && hits.length === 0)
      status = componentT.default('variantReferenceInput.noResults', undefined, { query: searched })
    else if (searched || browsing)
      status = componentT.default('variantReferenceInput.resultCount', undefined, {
        count: hits.length,
      })
  }

  // Read-only with a value: preview + "open" only; read-only without one: the disabled search field
  const content =
    isEditing && (!readOnly || !ref) ? (
      <Stack gap={2}>
        <Flex gap={1} align="center">
          <Box flex={1}>
            <Autocomplete
              {...elementProps}
              loading={active && loading}
              openButton={openButton}
              options={autocompleteOptions}
              value=""
              placeholder={studioT('inputs.reference.search-placeholder')}
              onSelect={handleSelect}
              onQueryChange={handleQueryChange}
              filterOption={noFilter}
              renderOption={renderOption}
              renderValue={emptyValue}
              readOnly={readOnly}
            />
          </Box>
          {ref && !readOnly && (
            <Button
              mode="bleed"
              icon={CloseIcon}
              onClick={handleCancelReplace}
              aria-label={studioT('inputs.reference.action.replace-cancel')}
            />
          )}
        </Flex>
        {/* Result count / no results — announced, the listbox alone says nothing when empty */}
        <Text size={1} muted role="status">
          {status}
        </Text>
      </Stack>
    ) : (
      <Card border radius={2} padding={1}>
        <Flex align="center" gap={1}>
          <Box flex={1}>{preview}</Box>
          <MenuButton
            id={`${elementProps.id}-menu`}
            button={
              <Button
                mode="bleed"
                icon={EllipsisHorizontalIcon}
                aria-label={componentT.default('variantReferenceInput.actions')}
              />
            }
            menu={
              <Menu>
                {!readOnly && (
                  <MenuItem
                    text={studioT('inputs.reference.action.clear')}
                    icon={TrashIcon}
                    tone="critical"
                    onClick={handleClear}
                  />
                )}
                {!readOnly && (
                  <MenuItem
                    text={studioT('inputs.reference.action.replace')}
                    icon={SyncIcon}
                    onClick={handleReplace}
                  />
                )}
                {!readOnly && <MenuDivider />}
                <MenuItem
                  text={componentT.default('variantReferenceInput.open')}
                  icon={LaunchIcon}
                  onClick={handleOpen}
                />
              </Menu>
            }
          />
        </Flex>
      </Card>
    )

  return (
    <ChangeIndicator path={path} isChanged={changed} hasFocus={Boolean(focused)}>
      {content}
    </ChangeIndicator>
  )
}
