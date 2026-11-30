/* eslint-disable max-nested-callbacks */
/* eslint-disable no-nested-ternary */
import { Box, Button, Card, Flex, Label, Stack, Text, TextInput } from '@sanity/ui'
import { Autocomplete } from '@sanity/ui/autocomplete'
import { useToast } from '@sanity/ui/toast'
import { ChangeEvent, ReactElement } from 'react'
import { memo, useCallback, useEffect, useId, useMemo, useState } from 'react'

import { AddIcon, CloseIcon } from '../../../../assets/icons'
import { useITSContext } from '../../../../context/ITSCoreProvider'
import { parseWholeNumber } from '../../../../utils/productManager'
import { uid } from '../../../../utils/utils'
import { compareLabels, matchesAllTerms, variantLabel } from '../../../../utils/variantLabel'
import { DuplicateNotice, useTitleDuplicates } from '../duplicates'
import { I18nTitleInputs } from '../fields/I18nTitleField'
import { AdvancedSection } from '../fields/AdvancedSection'
import { inheritedPriceLabel } from '../fields/inherited'
import { extrasSetCount, VariantExtrasFields } from '../fields/VariantExtrasFields'
import { PriceField } from '../fields/PriceField'
import { VariantRow } from '../fields/VariantRow'
import { VariantSectionHeader } from '../fields/VariantSectionHeader'
import {
  BundleTabProps,
  BundleVariantResult,
  BundleVariantRow,
  BundleVariantRowItemProps,
  BundleVariantRowProps,
  I18nTitleEntry,
  SubmitCheck,
  SummaryLine,
  VariantExtras,
} from '../ProductCreator.types'
import { ProductTab } from './ProductTab'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function emptyBundleRow(): BundleVariantRow {
  return { id: uid(), items: [], price: undefined, titles: [], status: 'active', sku: '' }
}

export const BundleVariantRowItem = memo(function BundleVariantRowItem({
  item,
  rowId,
  onRemove,
  onQuantityChange,
}: BundleVariantRowItemProps) {
  const { schemaT, componentT } = useITSContext()
  const quantityId = useId()
  const handleRemove = useCallback(
    () => onRemove(rowId, item.variantId),
    [onRemove, rowId, item.variantId],
  )

  const handleQuantityChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) =>
      onQuantityChange(rowId, item.variantId, e.currentTarget.value),
    [onQuantityChange, rowId, item.variantId],
  )

  return (
    <Card border radius={2} padding={2}>
      <Flex align="center" gap={3}>
        <Box flex={1}>
          <Text size={1}>{item.variantLabel}</Text>
        </Box>
        <Flex align="center" gap={2} style={{ flexShrink: 0 }}>
          <Label as="label" htmlFor={quantityId} size={0}>
            {schemaT.default('bundleItem.fields.quantity.title')}
          </Label>
          <Box style={{ width: 64 }}>
            <TextInput
              id={quantityId}
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={item.quantity}
              onChange={handleQuantityChange}
              aria-invalid={parseWholeNumber(item.quantity, 1) === undefined || undefined}
            />
          </Box>
          <Button
            mode="bleed"
            tone="critical"
            icon={CloseIcon}
            padding={1}
            onClick={handleRemove}
            aria-label={componentT.default('productCreatorTool.a11y.removeItem', undefined, {
              label: item.variantLabel,
            })}
          />
        </Flex>
      </Flex>
    </Card>
  )
})

export const BundleVariantRowCard = memo(function BundleVariantRowCard(
  props: BundleVariantRowProps,
) {
  const {
    row,
    index,
    canRemove,
    allVariantOptions,
    loadingVariants,
    locales,
    defaultLocale,
    titlePlaceholder,
    globalPrice,
    getVariantLabel,
    onRemoveRow,
    onAddItem,
    onRemoveItem,
    onQuantityChange,
    onUpdateRow,
  } = props
  const { studioT, structureT, schemaT, componentT, format } = useITSContext()
  const [query, setQuery] = useState('')

  const handleRemoveRow = useCallback(() => onRemoveRow(row.id), [onRemoveRow, row.id])
  const pickerId = `bundle-picker-${row.id}`
  const rowLabel = `${structureT.default('products.variant')} ${index + 1}`

  const handleAddItem = useCallback(
    (variantId: string) => {
      onAddItem(row.id, variantId)
      setQuery('')
    },
    [onAddItem, row.id],
  )

  const handleQueryChange = useCallback((q: string | null) => setQuery(q ?? ''), [])

  const handlePriceChange = useCallback(
    (value: number | undefined) => onUpdateRow(row.id, 'price', value),
    [onUpdateRow, row.id],
  )

  const handleTitlesChange = useCallback(
    (titles: I18nTitleEntry[]) => onUpdateRow(row.id, 'titles', titles),
    [onUpdateRow, row.id],
  )

  const handleExtrasChange = useCallback(
    // `stock` never comes: the bundle row shows no stock field
    (key: keyof VariantExtras, value: string) =>
      onUpdateRow(row.id, key as keyof BundleVariantRow, value),
    [onUpdateRow, row.id],
  )

  // Filter out already-selected items and apply local query
  const filteredOptions = useMemo(() => {
    const selectedIds = new Set(row.items.map((i) => i.variantId))
    return allVariantOptions
      .filter((opt) => !selectedIds.has(opt.value))
      .filter((opt) => matchesAllTerms(getVariantLabel(opt.payload), query))
  }, [allVariantOptions, row.items, query, getVariantLabel])

  const renderOption = useCallback(
    (opt: { value: string; payload: BundleVariantResult }) => (
      <Card padding={3} radius={0} borderBottom>
        <Text size={1}>{getVariantLabel(opt.payload)}</Text>
      </Card>
    ),
    [getVariantLabel],
  )

  const renderValue = useCallback(() => '', [])

  const filterOption = useCallback(
    (inputValue: string, option: { value: string; payload: BundleVariantResult }) =>
      matchesAllTerms(getVariantLabel(option.payload), inputValue),
    [getVariantLabel],
  )

  return (
    <VariantRow index={index}>
      <Stack gap={4}>
        {/* Row header */}
        <Flex align="center" justify="space-between">
          <Text size={1} muted>
            {rowLabel}
          </Text>
          {canRemove && (
            <Button
              mode="bleed"
              tone="critical"
              icon={CloseIcon}
              onClick={handleRemoveRow}
              padding={2}
              aria-label={componentT.default('productCreatorTool.a11y.removeRow', undefined, {
                label: rowLabel,
              })}
            />
          )}
        </Flex>

        {/* Selected items */}
        {row.items.length > 0 && (
          <Stack gap={2}>
            {row.items.map((item) => (
              <BundleVariantRowItem
                key={item.variantId}
                item={item}
                rowId={row.id}
                onRemove={onRemoveItem}
                onQuantityChange={onQuantityChange}
              />
            ))}
          </Stack>
        )}

        {/* Variant search */}
        <Stack gap={2}>
          <Label as="label" htmlFor={pickerId} size={1}>
            {schemaT.default('productVariant.title')}
          </Label>
          <Autocomplete
            id={pickerId}
            loading={loadingVariants}
            openButton
            options={filteredOptions}
            value=""
            placeholder={studioT('inputs.reference.search-placeholder')}
            onSelect={handleAddItem}
            onQueryChange={handleQueryChange}
            renderOption={renderOption}
            filterOption={filterOption}
            renderValue={renderValue}
          />
        </Stack>

        <I18nTitleInputs
          locales={locales}
          defaultLocale={defaultLocale}
          requiredLocales={[]}
          required={false}
          titles={row.titles}
          onChange={handleTitlesChange}
          placeholder={titlePlaceholder}
        />

        {/* Price (no tax category: VAT comes from the items) */}
        <Stack gap={2}>
          <PriceField
            value={row.price}
            onChange={handlePriceChange}
            required={false}
            inheritedLabel={inheritedPriceLabel(componentT, format, globalPrice)}
          />
          <Text size={1} muted>
            {componentT.default(
              'productCreatorTool.bundle.vatFromItems',
              'VAT is taken from the items',
            )}
          </Text>
        </Stack>

        {/* Status + SKU (no stock: a bundle's stock comes from its items) */}
        <AdvancedSection setCount={extrasSetCount(row)}>
          <VariantExtrasFields extras={row} showStock={false} onChange={handleExtrasChange} />
        </AdvancedSection>
      </Stack>
    </VariantRow>
  )
})

export function BundleTab(props: BundleTabProps): ReactElement {
  const {
    titles,
    globalPrice,
    taxCategories,
    loadingTax,
    defaultLocale,
    locales,
    titlePlaceholder,
  } = props.global
  const { onSubmit, submitting, hideProductSection } = props
  const { sanityClient, localizer, format, componentT, structureT } = useITSContext()
  const toast = useToast()

  const [variants, setVariants] = useState<BundleVariantResult[]>([])
  const [loadingVariants, setLoadingVariants] = useState(true)
  const [rows, setRows] = useState<BundleVariantRow[]>([emptyBundleRow()])

  // Load all non-bundle active variants
  useEffect(() => {
    sanityClient
      .fetch<BundleVariantResult[]>(
        // Items need a price (own or product's): checkout splits the bundle's VAT by them.
        `*[_type == "productVariant" && kind != "bundle" && status == "active" && (defined(price) || defined(product->price)) && !(_id in path("drafts.**"))]{
          _id,
          kind,
          "title": title,
          "productTitle": product->title,
          "productCmsTitle": product->cmsTitle,
          "wineVolume": wine.volume,
          "wineVintage": wine.vintage,
          "optionTitles": options[]->title
        }`,
      )
      .then(setVariants)
      .catch((err) => {
        toast.push({
          status: 'error',
          title: componentT.default('productCreatorTool.errors.loadVariants'),
          description: err.message,
        })
      })
      .finally(() => setLoadingVariants(false))
  }, [sanityClient, toast, componentT])

  // Product — own title — vintage/volume or options (all of them, also with an own title)
  const getVariantLabel = useCallback(
    (v: BundleVariantResult): string => variantLabel({ localizer, format }, v) || v._id,
    [localizer, format],
  )

  // const variantOptions = useMemo(() => {
  //   const q = query.toLowerCase()
  //   return variants
  //     .filter((v) => getVariantLabel(v).toLowerCase().includes(q))
  //     .map((v) => ({ value: v._id, payload: v }))
  // }, [variants, query, getVariantLabel])

  // Sorted by label: products alphabetically, their variants next to each other
  const allVariantOptions = useMemo(
    () =>
      variants
        .map((v) => ({ value: v._id, payload: v, label: getVariantLabel(v) }))
        .sort((a, b) => compareLabels(a.label, b.label))
        .map(({ value, payload }) => ({ value, payload })),
    [variants, getVariantLabel],
  )

  const addRow = useCallback(() => setRows((r) => [...r, emptyBundleRow()]), [])

  const removeRow = useCallback(
    (id: string) => setRows((r) => r.filter((row) => row.id !== id)),
    [],
  )

  const addItemToRow = useCallback(
    (rowId: string, variantId: string) => {
      const variant = variants.find((v) => v._id === variantId)
      if (!variant) return
      const label = getVariantLabel(variant)
      setRows((prev) =>
        prev.map((row) => {
          if (row.id !== rowId) return row
          // Prevent duplicate
          // eslint-disable-next-line max-nested-callbacks
          if (row.items.some((i) => i.variantId === variantId)) return row
          return {
            ...row,
            items: [...row.items, { variantId, variantLabel: label, quantity: '1' }],
          }
        }),
      )
    },
    [variants, getVariantLabel],
  )

  const removeItemFromRow = useCallback((rowId: string, variantId: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? { ...row, items: row.items.filter((i) => i.variantId !== variantId) }
          : row,
      ),
    )
  }, [])

  const updateItemQuantity = useCallback((rowId: string, variantId: string, quantity: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? {
              ...row,
              items: row.items.map((i) => (i.variantId === variantId ? { ...i, quantity } : i)),
            }
          : row,
      ),
    )
  }, [])

  const updateRow = useCallback((id: string, key: keyof BundleVariantRow, val: any) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, [key]: val } : row)))
  }, [])

  const submitCheck = useMemo((): SubmitCheck => {
    const reasons: string[] = []
    if (!hideProductSection) {
      const defaultTitle = titles.find((t) => t.locale === defaultLocale)?.value
      if (!defaultTitle?.trim())
        reasons.push(componentT.default('productCreatorTool.reasons.title'))
    }
    if (rows.length === 0) reasons.push(componentT.default('productCreatorTool.reasons.noVariant'))
    const rowLabel = (i: number) => `${structureT.default('products.variant')} ${i + 1}`
    rows.forEach((row, i) => {
      if (row.items.length === 0) {
        reasons.push(
          componentT.default('productCreatorTool.reasons.bundleNoItems', undefined, {
            label: rowLabel(i),
          }),
        )
      }
      // The schema's `Rule.min(1)` doesn't run on tool writes
      if (row.items.some((item) => parseWholeNumber(item.quantity, 1) === undefined)) {
        reasons.push(
          componentT.default('productCreatorTool.reasons.bundleQuantity', undefined, {
            label: rowLabel(i),
          }),
        )
      }
      // Active variants need a price — the global (product) one or the row's (also when adding
      // variants to an existing product: `globalPrice` is then the product's price). A
      // "coming soon" variant may stay without one.
      if (!globalPrice && !row.price && row.status === 'active') {
        const key = hideProductSection ? 'priceMissingExisting' : 'priceMissing'
        reasons.push(
          componentT.default(`productCreatorTool.reasons.${key}`, undefined, {
            label: rowLabel(i),
          }),
        )
      }
    })
    return { ok: reasons.length === 0, reasons }
  }, [hideProductSection, titles, defaultLocale, globalPrice, rows, componentT, structureT])

  const summaryLines = useMemo(
    (): SummaryLine[] =>
      rows.map((row, i) => ({
        key: row.id,
        label: `${structureT.default('products.variant')} ${i + 1}`,
        price: row.price ?? globalPrice,
        status: row.status,
      })),
    [rows, structureT, globalPrice],
  )

  const handleSubmit = useCallback(async () => {
    if (!submitCheck.ok) return
    const ok = await onSubmit(rows)
    if (!ok) return // keep the editor's rows after a failed commit
    setRows([emptyBundleRow()])
  }, [submitCheck.ok, onSubmit, rows])

  const duplicateLines = useTitleDuplicates(
    'bundle',
    titles.find((t) => t.locale === defaultLocale)?.value ?? '',
    !hideProductSection,
  )

  const content = (
    <Stack gap={6}>
      <DuplicateNotice lines={duplicateLines} />
      {/* Bundle variant rows */}
      <Stack gap={3}>
        <VariantSectionHeader count={rows.length} />

        {rows.map((row, index) => (
          <BundleVariantRowCard
            key={row.id}
            row={row}
            index={index}
            canRemove={rows.length > 1}
            allVariantOptions={allVariantOptions}
            loadingVariants={loadingVariants}
            taxCategories={taxCategories}
            loadingTax={loadingTax}
            locales={locales}
            defaultLocale={defaultLocale}
            titlePlaceholder={titlePlaceholder}
            globalPrice={globalPrice}
            getVariantLabel={getVariantLabel}
            onRemoveRow={removeRow}
            onAddItem={addItemToRow}
            onRemoveItem={removeItemFromRow}
            onQuantityChange={updateItemQuantity}
            onUpdateRow={updateRow}
          />
        ))}

        <Button
          mode="ghost"
          icon={AddIcon}
          text={componentT.default('productCreatorTool.addVariantButton.add', 'Add Variant')}
          onClick={addRow}
        />
      </Stack>
    </Stack>
  )

  return (
    <ProductTab
      global={props.global}
      submitting={submitting}
      rows={rows.length}
      submitCheck={submitCheck}
      handleSubmit={handleSubmit}
      content={content}
      hideProductSection={props.hideProductSection}
      summaryLines={summaryLines}
    />
  )
}
