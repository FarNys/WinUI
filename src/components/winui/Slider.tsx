import { DirectionProvider } from '@base-ui/react/direction-provider'
import { Slider as SliderPrimitive } from '@base-ui/react/slider'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useRef, useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { inputControlSizes, type InputControlStyleProps } from './inputControlStyles'
import { useInputFormReset } from './useInputFormReset'

const sliderControlStyles = cva('relative flex w-full touch-pan-y items-center px-2.5 select-none has-disabled:pointer-events-none', {
  variants: { size: inputControlSizes },
  defaultVariants: { size: 'medium' },
})

const sliderThumbStyles = [
  'grid size-5 place-items-center rounded-full border border-ControlStrokeColorSecondary bg-ControlSolidFillColorDefault',
  'before:size-2.5 before:rounded-full before:bg-AccentFillColorDefault',
  '[&:is(:hover,.group[data-preview-state=hover]_*):not([data-dragging],[data-disabled])]:before:size-3',
  '[&:is([data-dragging]:focus-within,.group[data-preview-state=pressed]_*)]:before:size-2',
  '[&:is(:has(:focus-visible),.group[data-preview-state=focus]_*)]:outline-2 outline-offset-2 outline-FocusStrokeColorOuter',
  'group-has-disabled:border-ControlStrokeColorDefault group-has-disabled:before:bg-AccentFillColorDisabled group-has-disabled:before:size-2.5',
  'forced-colors:forced-color-adjust-none forced-colors:border-SystemColorButtonTextColor forced-colors:bg-SystemColorButtonFaceColor',
  'forced-colors:before:bg-SystemColorHighlightColor forced-colors:outline-SystemColorHighlightColor',
  'forced-colors:group-has-disabled:border-SystemColorGrayTextColor forced-colors:group-has-disabled:before:bg-SystemColorGrayTextColor',
]

export type SliderRange = readonly [number, number]

export type SliderProps = InputControlStyleProps &
  Pick<SliderPrimitive.Root.Props, 'disabled' | 'form' | 'largeStep' | 'max' | 'min' | 'name' | 'step'> &
  Pick<ComponentPropsWithRef<'div'>, 'aria-describedby' | 'aria-label' | 'aria-labelledby' | 'className' | 'id' | 'ref' | 'style'> & {
    dir?: 'ltr' | 'rtl'
    label?: ReactNode
    getAriaValueText?: SliderPrimitive.Thumb.Props['getAriaValueText']
  } & (
    | { thumbLabels?: never; value?: number; defaultValue?: number; onValueChange?: (value: number) => void }
    | { thumbLabels: readonly [string, string]; value?: SliderRange; defaultValue?: SliderRange; onValueChange?: (value: SliderRange) => void }
  )

export function Slider(props: SliderProps) {
  const {
    className, dir, size, label, thumbLabels, getAriaValueText,
    min = 0, max = 100, value, defaultValue, onValueChange,
    'aria-label': ariaLabel, 'aria-describedby': ariaDescribedBy, 'aria-labelledby': ariaLabelledBy,
    'data-preview-state': previewState, ...rootProps
  } = props
  const initialValue: number | SliderRange = defaultValue ?? (thumbLabels ? [min, max] : min)
  const [uncontrolledValue, setUncontrolledValue] = useState(initialValue)
  const inputRef = useRef<HTMLInputElement>(null)
  useInputFormReset(inputRef, rootProps.form, () => {
    if (value === undefined) setUncontrolledValue(initialValue)
  })

  const slider = (
    <SliderPrimitive.Root<number | SliderRange>
      {...rootProps}
      dir={dir}
      className={cn('group w-60 min-w-0 max-w-full has-disabled:text-TextFillColorDisabled', className)}
      data-preview-state={previewState}
      min={min}
      max={max}
      value={value ?? uncontrolledValue}
      onValueChange={(next) => {
        if (value === undefined) setUncontrolledValue(next)
        if (thumbLabels && typeof next !== 'number') onValueChange?.(next)
        if (!thumbLabels && typeof next === 'number') onValueChange?.(next)
      }}
      thumbCollisionBehavior="none"
    >
      {label != null && <SliderPrimitive.Label className="typography-body">{label}</SliderPrimitive.Label>}
      <SliderPrimitive.Control className={sliderControlStyles({ size })}>
        <SliderPrimitive.Track className="h-1 w-full rounded-full bg-ControlStrongFillColorDefault group-has-disabled:bg-ControlStrongFillColorDisabled forced-colors:forced-color-adjust-none forced-colors:bg-SystemColorButtonTextColor forced-colors:group-has-disabled:bg-SystemColorGrayTextColor">
          <SliderPrimitive.Indicator className="rounded-full bg-AccentFillColorDefault group-has-disabled:bg-AccentFillColorDisabled forced-colors:bg-SystemColorHighlightColor forced-colors:group-has-disabled:bg-SystemColorGrayTextColor" />
          {(thumbLabels ?? [ariaLabel]).map((thumbLabel, index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={index}
              inputRef={index === 0 ? inputRef : undefined}
              aria-label={thumbLabel}
              aria-labelledby={thumbLabels ? undefined : ariaLabelledBy}
              aria-describedby={ariaDescribedBy}
              getAriaValueText={getAriaValueText}
              className={cn(sliderThumbStyles)}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )

  return dir ? <DirectionProvider direction={dir}>{slider}</DirectionProvider> : slider
}
