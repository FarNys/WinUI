import { Combobox } from '@base-ui/react/combobox'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { createContext, useContext, useImperativeHandle, useRef, useState, type ComponentPropsWithRef, type RefObject } from 'react'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { ScrollView } from '@/components/primitives/ScrollView'
import { fieldEditorStyles, textFieldStyles, type TextFieldStyleProps } from '@/components/primitives/textFieldStyles'
import { useInputFormReset } from '@/components/primitives/useInputFormReset'

export type TagPickerItem = { value: string; label: string }

export type TagPickerRootProps = Pick<Combobox.Root.Props<TagPickerItem, true>,
  'children' | 'defaultValue' | 'value' | 'disabled' | 'readOnly' | 'name' | 'form' | 'required'
> & {
  items: readonly TagPickerItem[]
  /** Offer to create a tag when the query has no exact match. Defaults to true. */
  creatable?: boolean
  onValueChange?: (value: TagPickerItem[]) => void
  /** Called when a new tag is created and added to the selection. */
  onCreate?: (item: TagPickerItem) => void
}

const TagPickerContext = createContext<{
  inputRef: RefObject<HTMLInputElement | null>
  actionsRef: RefObject<Combobox.Root.Actions | null>
  editable: boolean
  createItem: TagPickerItem | null
} | null>(null)

const emptySelection: readonly TagPickerItem[] = []
const normalize = (text: string) => text.trim().normalize('NFC').toLowerCase()
const sameValue = (item: TagPickerItem, selected: TagPickerItem) => item.value === selected.value

export function TagPickerRoot({
  items, value, defaultValue = emptySelection, creatable = true, onValueChange, onCreate,
  disabled, readOnly, form, children, ...props
}: TagPickerRootProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? emptySelection)
  const [createdItems, setCreatedItems] = useState<TagPickerItem[]>([])
  const [draft, setDraft] = useState('')
  const [closingMenu, setClosingMenu] = useState<{ items: TagPickerItem[]; createItem: TagPickerItem | null } | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const actionsRef = useRef<Combobox.Root.Actions>(null)
  const reduceMotion = useReducedMotion()
  const selected = value === undefined ? uncontrolledValue : value ?? emptySelection
  const editable = !disabled && !readOnly
  const query = normalize(draft)
  const itemValues = new Set(items.map((item) => item.value))
  const selectedValues = new Set(selected.map((item) => item.value))
  const catalog = [...items, ...createdItems.filter((item) => !itemValues.has(item.value))]
  const isExactMatch = (item: TagPickerItem) => normalize(item.label) === query || normalize(item.value) === query
  const matches = catalog.filter((item) => !selectedValues.has(item.value) &&
    (normalize(item.label).includes(query) || isExactMatch(item)))
  const exactMatch = query ? matches.find(isExactMatch) : undefined
  const suggestions = exactMatch ? [exactMatch, ...matches.filter((item) => item !== exactMatch)] : matches
  const createItem = editable && creatable && query && !catalog.some(isExactMatch) && !selected.some(isExactMatch)
    ? { value: draft.trim(), label: draft.trim() }
    : null
  const menu = closingMenu ?? { items: createItem ? [...suggestions, createItem] : suggestions, createItem }

  useInputFormReset(inputRef, form, () => {
    if (value === undefined) setUncontrolledValue(defaultValue ?? emptySelection)
    actionsRef.current?.close()
    setDraft('')
  })

  return (
    <TagPickerContext.Provider value={{ inputRef, actionsRef, editable, createItem: menu.createItem }}>
      <Combobox.Root<TagPickerItem, true>
        {...props}
        multiple
        autoHighlight
        disabled={disabled}
        readOnly={readOnly}
        form={form}
        items={menu.items}
        filter={null}
        value={selected}
        inputValue={editable ? draft : ''}
        actionsRef={actionsRef}
        isItemEqualToValue={sameValue}
        onInputValueChange={setDraft}
        onOpenChange={(open, details) => {
          if (open) {
            setClosingMenu(null)
            return
          }
          setDraft('')
          if (reduceMotion) return
          // Keep the dismissed results visible as the input clears and the popup fades out.
          setClosingMenu(menu)
          details.preventUnmountOnClose()
        }}
        onOpenChangeComplete={(open) => {
          if (!open) setClosingMenu(null)
        }}
        onValueChange={(next, details) => {
          if (details.reason === 'escape-key') {
            details.cancel()
            details.allowPropagation()
            return
          }
          if (value === undefined) setUncontrolledValue(next)
          if (createItem && details.reason === 'item-press' && next.includes(createItem)) {
            setCreatedItems((previous) => [...previous, createItem])
            onCreate?.(createItem)
          }
          onValueChange?.(next)
          // Base UI closes after a filtered selection. Close after an unfiltered selection as well.
          if (details.reason === 'item-press' && !query) actionsRef.current?.close()
        }}
      >
        {children}
      </Combobox.Root>
    </TagPickerContext.Provider>
  )
}

const chipStyles = cva(
  'flex min-w-0 max-w-full items-center gap-1 rounded-sm border border-ControlStrokeColorDefault bg-ControlFillColorSecondary px-1.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter data-disabled:bg-ControlFillColorDisabled forced-colors:border-SystemColorButtonTextColor forced-colors:data-disabled:border-SystemColorGrayTextColor forced-colors:focus-visible:outline-SystemColorHighlightColor',
  {
    variants: {
      size: {
        xsmall: 'h-4 typography-caption',
        small: 'h-5 typography-caption',
        medium: 'h-6 typography-body',
        large: 'h-7 typography-body',
      },
    },
    defaultVariants: { size: 'medium' },
  },
)

const removeStyles = 'inline-flex size-4 shrink-0 items-center justify-center rounded-sm text-TextFillColorSecondary hover:bg-SubtleFillColorSecondary hover:text-TextFillColorPrimary active:bg-SubtleFillColorTertiary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter forced-colors:focus-visible:outline-SystemColorHighlightColor'

export type TagPickerInputProps = Omit<ComponentPropsWithRef<typeof Combobox.Input>,
  'size' | 'type' | 'render' | 'className' | 'name' | 'form' | 'value' | 'defaultValue' | 'disabled' | 'readOnly' | 'required' | 'autoComplete'
> & TextFieldStyleProps & {
  className?: string
  tagsLabel?: string
  removeLabel?: (item: TagPickerItem) => string
}

export function TagPickerInput({
  size, className, style, dir, ref, placeholder, tagsLabel = 'Selected tags', removeLabel = (item) => `Remove ${item.label}`,
  'data-preview-state': previewState, 'aria-description': description, ...props
}: TagPickerInputProps) {
  const context = useContext(TagPickerContext)
  if (!context) throw new Error('TagPicker.Input must be inside TagPicker.Root')
  const { inputRef, editable } = context
  useImperativeHandle(ref, () => inputRef.current!, [inputRef])

  return (
    <Combobox.InputGroup
      className={cn(textFieldStyles({ size }), 'flex items-center', className)}
      style={style}
      dir={dir}
      data-preview-state={previewState}
    >
      <Combobox.Chips className="flex min-w-0 flex-1 flex-wrap items-center gap-1 px-1 py-0.5" aria-label={tagsLabel}>
        <Combobox.Value>
          {(selected: readonly TagPickerItem[]) => selected.map((item) => (
            <Combobox.Chip key={item.value} className={chipStyles({ size })}
              aria-description={editable ? 'Press Backspace or Delete to remove' : undefined}>
              <span className="min-w-0 truncate" title={item.label}>{item.label}</span>
              {editable && (
                <Combobox.ChipRemove type="button" aria-label={removeLabel(item)} className={cn(removeStyles, size === 'xsmall' && 'h-3')}>
                  <DismissIcon className="size-3" />
                </Combobox.ChipRemove>
              )}
            </Combobox.Chip>
          ))}
        </Combobox.Value>
        <Combobox.Input
          {...props}
          dir={dir}
          ref={inputRef}
          placeholder={placeholder}
          aria-description={description ?? (editable ? 'When the field is empty, press Backspace to remove the last tag' : undefined)}
          className={cn(
            fieldEditorStyles,
            'min-w-0 flex-1 px-2',
            placeholder ? 'basis-20' : 'basis-6',
            size === 'xsmall' ? 'typography-caption' : 'typography-body',
          )}
        />
      </Combobox.Chips>
    </Combobox.InputGroup>
  )
}

const popupTransition = {
  scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
} satisfies HTMLMotionProps<'div'>['transition']

export type TagPickerContentProps = {
  className?: string
  emptyLabel?: string
  createLabel?: (label: string) => string
}

export function TagPickerContent({
  className, emptyLabel = 'No tags found', createLabel = (label) => `Create “${label}”`,
}: TagPickerContentProps) {
  const context = useContext(TagPickerContext)
  const reduceMotion = useReducedMotion()
  if (!context) throw new Error('TagPicker.Content must be inside TagPicker.Root')
  const { actionsRef, createItem } = context

  return (
    <Combobox.Portal>
      <Combobox.Positioner sideOffset={4} align="start" className="z-50 w-[min(var(--anchor-width),var(--available-width))] data-closed:pointer-events-none">
        <Combobox.Popup
          className={cn('flex max-h-[min(16rem,var(--available-height))] origin-(--transform-origin) flex-col rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault p-1 shadow-lg outline-none forced-colors:border-SystemColorButtonTextColor', className)}
          render={(popupProps, { open }) => (
            <motion.div
              {...popupProps as HTMLMotionProps<'div'>}
              inert={!open}
              initial={!reduceMotion && open ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: open ? 1 : 0, scale: open || reduceMotion ? 1 : 0.96 }}
              transition={reduceMotion ? { duration: 0 } : popupTransition}
              onAnimationComplete={() => {
                if (!open) actionsRef.current?.unmount()
              }}
            />
          )}
        >
          <ScrollView orientation="vertical" tabIndex={-1} viewportClassName="overscroll-contain" onMouseDown={(event) => {
            if (event.target === event.currentTarget || event.target === event.currentTarget.firstElementChild) {
              event.preventDefault()
            }
          }}>
            <Combobox.Empty className="flex min-h-control-medium items-center px-3 typography-body text-TextFillColorSecondary empty:hidden" onMouseDown={(event) => event.preventDefault()}>
              {emptyLabel}
            </Combobox.Empty>
            <Combobox.List>
              {(item: TagPickerItem) => (
                <Combobox.Item key={item.value} value={item} className="flex min-h-control-medium min-w-0 cursor-default items-center rounded-sm px-3 py-1 typography-body text-TextFillColorPrimary outline-none data-highlighted:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-SystemColorHighlightColor">
                  <span className="min-w-0 wrap-anywhere">{item === createItem ? createLabel(item.label) : item.label}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </ScrollView>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  )
}
