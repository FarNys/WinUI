import { Combobox } from '@base-ui/react/combobox'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { createContext, useContext, useEffect, useImperativeHandle, useRef, useState, type ComponentPropsWithRef, type RefObject } from 'react'
import { DismissIcon } from '../../../icons/DismissIcon'
import { fieldActionStyles, fieldContentStyles, fieldEditorStyles, singleLineEditorStyles, singleLineFieldStyles, textFieldStyles, type TextFieldStyleProps } from '../../textFieldStyles'
import { useInputFormReset } from '../../useInputFormReset'

export type AutoCompleteItem = { value: string; label: string }

type InputContext = {
  inputRef: RefObject<HTMLInputElement | null>
  positionerRef: RefObject<HTMLDivElement | null>
  editable: boolean
  discardDraft: () => void
}

const AutoCompleteContext = createContext<InputContext | null>(null)

export type AutoCompleteRootProps = Pick<Combobox.Root.Props<AutoCompleteItem>,
  'children' | 'disabled' | 'readOnly' | 'name' | 'form' | 'required' | 'autoComplete' | 'value' | 'defaultValue'
> & {
  items: readonly AutoCompleteItem[]
  onValueChange?: (value: AutoCompleteItem | null) => void
}

export function AutoCompleteRoot({ value, defaultValue = null, onValueChange, disabled, readOnly, form, children, ...props }: AutoCompleteRootProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const [draft, setDraft] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const positionerRef = useRef<HTMLDivElement>(null)
  const actionsRef = useRef<Combobox.Root.Actions>(null)
  const selected = value === undefined ? uncontrolledValue : value
  const editable = !disabled && !readOnly

  function discardDraft() {
    actionsRef.current?.close()
    setDraft(null)
  }

  useInputFormReset(inputRef, form, () => {
    if (value === undefined) setUncontrolledValue(defaultValue)
    discardDraft()
  })

  function commit(next: AutoCompleteItem | null) {
    if (value === undefined) setUncontrolledValue(next)
    setDraft(null)
    if (next?.value !== selected?.value) onValueChange?.(next)
  }

  return (
    <AutoCompleteContext.Provider value={{ inputRef, positionerRef, editable, discardDraft }}>
      <Combobox.Root<AutoCompleteItem>
        {...props}
        actionsRef={actionsRef}
        disabled={disabled}
        readOnly={readOnly}
        form={form}
        openOnInputClick={false}
        open={editable && open}
        value={selected}
        inputValue={(editable ? draft : null) ?? selected?.label ?? ''}
        isItemEqualToValue={(item, selection) => item.value === selection.value}
        onOpenChange={(nextOpen, details) => {
          setOpen(nextOpen && editable)
          if (details.reason === 'escape-key') setDraft(null)
        }}
        onValueChange={(next, details) => {
          if (details.reason === 'item-press' || details.reason === 'none') commit(next)
          else details.cancel()
        }}
        onInputValueChange={(next, { reason }) => {
          if (reason === 'escape-key') setDraft(null)
          if (reason !== 'input-change' && reason !== 'clear-press') return

          if (next === '') {
            actionsRef.current?.close()
            commit(null)
          } else {
            setDraft(next)
            setOpen(Boolean(next.trim()))
          }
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

export function AutoCompleteInput({ className, style, size, placeholder, clearLabel = 'Clear text', dir, ref, onFocus, onBlur, 'data-preview-state': previewState, ...props }: AutoCompleteInputProps) {
  const context = useContext(AutoCompleteContext)
  if (!context) throw new Error('AutoComplete.Input must be inside AutoComplete.Root')

  const { inputRef, positionerRef, editable, discardDraft } = context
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
          onFocus?.(event)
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

export function AutoCompleteContent({ className, emptyLabel = 'No results found' }: AutoCompleteContentProps) {
  const context = useContext(AutoCompleteContext)
  const reduceMotion = useReducedMotion()

  return (
    <Combobox.Portal>
      <Combobox.Positioner ref={context?.positionerRef} sideOffset={4} align="start" className="z-50 w-[min(var(--anchor-width),var(--available-width))] data-closed:pointer-events-none">
        <Combobox.Popup
          className={cn('max-h-[min(16rem,var(--available-height))] origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault p-1 shadow-lg outline-none forced-colors:border-SystemColorButtonTextColor', className)}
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
          <Combobox.Empty className="flex min-h-control-medium items-center px-3 typography-body text-TextFillColorSecondary empty:min-h-0 empty:p-0" onMouseDown={(event) => event.preventDefault()}>
            {emptyLabel}
          </Combobox.Empty>
          <Combobox.List>
            {(item: AutoCompleteItem) => (
              <Combobox.Item
                key={item.value}
                value={item}
                className="relative flex min-h-control-medium min-w-0 cursor-default items-center rounded-sm px-3 py-1 typography-body text-TextFillColorPrimary outline-none data-highlighted:bg-SubtleFillColorSecondary data-selected:before:absolute data-selected:before:start-0 data-selected:before:h-4 data-selected:before:w-[3px] data-selected:before:rounded-full data-selected:before:bg-AccentFillColorDefault active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-SystemColorHighlightColor forced-colors:data-selected:before:bg-SystemColorHighlightColor forced-colors:data-selected:before:forced-color-adjust-none"
              >
                <span className="min-w-0 wrap-anywhere">{item.label}</span>
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  )
}

