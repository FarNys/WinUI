import { Combobox } from '@base-ui/react/combobox'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { createContext, useContext, useEffect, useImperativeHandle, useRef, useState, type ComponentPropsWithRef, type RefObject } from 'react'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { ProgressRing } from '@/components/primitives/ProgressRing'
import { ScrollView } from '@/components/primitives/ScrollView'
import { fieldActionStyles, fieldContentStyles, fieldEditorStyles, singleLineEditorStyles, singleLineFieldStyles, textFieldStyles, type TextFieldStyleProps } from '@/components/primitives/textFieldStyles'
import { useInputFormReset } from '@/components/primitives/useInputFormReset'

export type AutoCompleteItem = { value: string; label: string }

type SuggestionStatus = 'prompt' | 'pending' | null

type InputContext = {
  inputRef: RefObject<HTMLInputElement | null>
  positionerRef: RefObject<HTMLDivElement | null>
  editable: boolean
  discardDraft: () => void
  openIfEmpty: () => void
  suggestionStatus: SuggestionStatus | undefined
}

const AutoCompleteContext = createContext<InputContext | null>(null)

export type AutoCompleteRootProps = Pick<Combobox.Root.Props<AutoCompleteItem>,
  'children' | 'disabled' | 'readOnly' | 'name' | 'form' | 'required' | 'autoComplete' | 'value' | 'defaultValue'
> & {
  items: readonly AutoCompleteItem[]
  onValueChange?: (value: AutoCompleteItem | null) => void
}

export type AsyncAutoCompleteRootProps = Omit<AutoCompleteRootProps, 'items'> & {
  options: readonly AutoCompleteItem[]
  isPending?: boolean
  /** Receives the trimmed query, or an empty string when the search ends. */
  onQueryChange?: (query: string) => void
}

const emptyItems: readonly AutoCompleteItem[] = []

export function AutoCompleteRoot(props: AutoCompleteRootProps) {
  return <AutoCompleteRootBase {...props} />
}

export function AsyncAutoCompleteRoot({ options, isPending, onQueryChange, ...props }: AsyncAutoCompleteRootProps) {
  return <AutoCompleteRootBase {...props} items={options} remoteSearch={{ isPending, onQueryChange }} />
}

type AutoCompleteRootBaseProps = AutoCompleteRootProps & {
  remoteSearch?: Pick<AsyncAutoCompleteRootProps, 'isPending' | 'onQueryChange'>
}

function AutoCompleteRootBase({ items, remoteSearch, value, defaultValue = null, onValueChange, disabled, readOnly, form, children, ...props }: AutoCompleteRootBaseProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const [draft, setDraft] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const positionerRef = useRef<HTMLDivElement>(null)
  const actionsRef = useRef<Combobox.Root.Actions>(null)
  const selected = value === undefined ? uncontrolledValue : value
  const editable = !disabled && !readOnly
  const inputValue = (editable ? draft : null) ?? selected?.label ?? ''
  const query = draft?.trim() ?? ''
  let suggestionStatus: SuggestionStatus | undefined = remoteSearch ? null : undefined
  if (remoteSearch && !query) suggestionStatus = 'prompt'
  else if (remoteSearch?.isPending) suggestionStatus = 'pending'

  function updateDraft(next: string | null) {
    setDraft(next)
    const nextQuery = next?.trim() ?? ''
    if (nextQuery !== query) remoteSearch?.onQueryChange?.(nextQuery)
  }

  function discardDraft() {
    actionsRef.current?.close()
    updateDraft(null)
  }

  function openIfEmpty() {
    if (editable && !inputRef.current?.value.trim()) setOpen(true)
  }

  useInputFormReset(inputRef, form, () => {
    if (value === undefined) setUncontrolledValue(defaultValue)
    discardDraft()
  })

  function commit(next: AutoCompleteItem | null) {
    if (value === undefined) setUncontrolledValue(next)
    updateDraft(null)
    if (next?.value !== selected?.value) onValueChange?.(next)
  }

  return (
    <AutoCompleteContext.Provider value={{ inputRef, positionerRef, editable, discardDraft, openIfEmpty, suggestionStatus }}>
      <Combobox.Root<AutoCompleteItem>
        {...props}
        items={suggestionStatus ? emptyItems : items}
        filter={remoteSearch ? null : undefined}
        actionsRef={actionsRef}
        disabled={disabled}
        readOnly={readOnly}
        form={form}
        openOnInputClick={false}
        open={editable && open}
        value={selected}
        inputValue={inputValue}
        isItemEqualToValue={(item, selection) => item.value === selection.value}
        onOpenChange={(nextOpen, details) => {
          // Clearing a focused field changes its suggestions while keeping the popup open.
          if (details.reason === 'input-clear' && inputRef.current?.matches(':focus')) {
            details.cancel()
            return
          }
          setOpen(nextOpen && editable)
          if (details.reason === 'escape-key') updateDraft(null)
        }}
        onValueChange={(next, details) => {
          if (details.reason === 'item-press' || details.reason === 'none') commit(next)
          else details.cancel()
        }}
        onInputValueChange={(next, { reason }) => {
          if (reason === 'escape-key') updateDraft(null)
          if (reason !== 'input-change' && reason !== 'clear-press') return

          if (next === '') commit(null)
          else updateDraft(next)
          if (editable && inputRef.current?.matches(':focus')) setOpen(true)
        }}
      >
        {children}
      </Combobox.Root>
    </AutoCompleteContext.Provider>
  )
}

export type AutoCompleteInputProps = Omit<ComponentPropsWithRef<typeof Combobox.Input>,
  'size' | 'type' | 'render' | 'className' | 'name' | 'form' | 'value' | 'defaultValue' | 'disabled' | 'readOnly' | 'required' | 'autoComplete'
> & TextFieldStyleProps & { className?: string; clearLabel?: string }

export function AutoCompleteInput({ className, style, size, placeholder, clearLabel = 'Clear text', dir, ref, onFocus, onClick, onBlur, 'data-preview-state': previewState, ...props }: AutoCompleteInputProps) {
  const context = useContext(AutoCompleteContext)
  if (!context) throw new Error('AutoComplete.Input must be inside AutoComplete.Root')

  const { inputRef, positionerRef, editable, discardDraft, openIfEmpty } = context
  const groupRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(false)
  useImperativeHandle(ref, () => inputRef.current!, [inputRef])

  useEffect(() => {
    const input = inputRef.current
    if (!focused || !input) return

    const blurOnOutsideClick = (event: MouseEvent) => {
      const path = event.composedPath()
      const insideControl = path.some((target) => target === groupRef.current || target === positionerRef.current)
      const clickedLabel = Array.from(input.labels ?? []).some((label) => path.includes(label))

      // Some controls prevent the pointer's default focus change.
      if (!insideControl && !clickedLabel) input.blur()
    }

    input.ownerDocument.addEventListener('click', blurOnOutsideClick, true)
    return () => input.ownerDocument.removeEventListener('click', blurOnOutsideClick, true)
  }, [focused, inputRef, positionerRef])

  return (
    <Combobox.InputGroup ref={groupRef} className={cn(textFieldStyles({ size }), singleLineFieldStyles, className)} style={style} dir={dir} data-preview-state={previewState}>
      <Combobox.Input
        {...props}
        ref={inputRef}
        dir={dir}
        placeholder={placeholder || ' '}
        className={cn(fieldContentStyles, fieldEditorStyles, singleLineEditorStyles)}
        onFocus={(event) => {
          setFocused(true)
          openIfEmpty()
          onFocus?.(event)
        }}
        onClick={(event) => {
          openIfEmpty()
          onClick?.(event)
        }}
        onBlur={(event) => {
          setFocused(false)
          discardDraft()
          onBlur?.(event)
        }}
      />
      {editable && (
        <Combobox.Clear keepMounted aria-label={clearLabel} className={fieldActionStyles}>
          <DismissIcon />
        </Combobox.Clear>
      )}
    </Combobox.InputGroup>
  )
}

const popupTransition = {
  scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
} satisfies HTMLMotionProps<'div'>['transition']

export type AutoCompleteContentProps = {
  className?: string
  emptyLabel?: string
}

const suggestionMessageStyles = 'flex min-h-control-medium items-center gap-2 px-3 typography-body text-TextFillColorSecondary empty:min-h-0 empty:p-0'

export function AutoCompleteContent({ className, emptyLabel = 'No results found' }: AutoCompleteContentProps) {
  const context = useContext(AutoCompleteContext)
  const reduceMotion = useReducedMotion()
  const status = context?.suggestionStatus

  return (
    <Combobox.Portal>
      <Combobox.Positioner ref={context?.positionerRef} sideOffset={4} align="start" className="z-50 w-[min(var(--anchor-width),var(--available-width))] data-closed:pointer-events-none">
        <Combobox.Popup
          className={cn('flex max-h-[min(16rem,var(--available-height))] origin-(--transform-origin) flex-col rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault p-1 shadow-lg outline-none forced-colors:border-SystemColorButtonTextColor', className)}
          render={(popupProps, { open }) => (
            <motion.div
              {...popupProps as HTMLMotionProps<'div'>}
              inert={!open}
              initial={!reduceMotion && open ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: open ? 1 : 0, scale: open || reduceMotion ? 1 : 0.96 }}
              transition={reduceMotion ? { duration: 0 } : popupTransition}
            />
          )}
        >
          <ScrollView tabIndex={-1} viewportClassName="overscroll-contain" onMouseDown={(event) => {
            if (event.target === event.currentTarget || event.target === event.currentTarget.firstElementChild) {
              event.preventDefault()
            }
          }}>
            <Combobox.Empty className={suggestionMessageStyles} onMouseDown={(event) => event.preventDefault()}>
              {status ? null : emptyLabel}
            </Combobox.Empty>
            {status !== undefined && (
              <Combobox.Status className={suggestionMessageStyles} onMouseDown={(event) => event.preventDefault()}>
                {status === 'pending' && (
                  <>
                    <ProgressRing size="xsmall" className="size-4" aria-hidden="true" />
                    Loading…
                  </>
                )}
              </Combobox.Status>
            )}
            <Combobox.List aria-busy={status === 'pending' || undefined}>
              {status === 'prompt' ? (
                <div role="option" aria-disabled="true" aria-selected="false" className={cn(suggestionMessageStyles, 'cursor-default text-TextFillColorDisabled')} onMouseDown={(event) => event.preventDefault()}>
                  Please type something
                </div>
              ) : (item: AutoCompleteItem) => (
                <Combobox.Item
                  key={item.value}
                  value={item}
                  className="relative flex min-h-control-medium min-w-0 cursor-default items-center rounded-sm px-3 py-1 typography-body text-TextFillColorPrimary outline-none data-highlighted:bg-SubtleFillColorSecondary data-selected:before:absolute data-selected:before:start-0 data-selected:before:h-4 data-selected:before:w-[3px] data-selected:before:rounded-full data-selected:before:bg-AccentFillColorDefault active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-SystemColorHighlightColor forced-colors:data-selected:before:bg-SystemColorHighlightColor forced-colors:data-selected:before:forced-color-adjust-none"
                >
                  <span className="min-w-0 wrap-anywhere">{item.label}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </ScrollView>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  )
}

