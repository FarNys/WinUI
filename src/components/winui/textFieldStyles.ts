import { cva, type VariantProps } from 'class-variance-authority'

export const textFieldStyles = cva([
  'relative w-60 min-w-0 max-w-full rounded-sm border border-transparent',
  'bg-ControlFillColorDefault text-TextFillColorPrimary [--text-field-stroke:var(--background-image-TextControlElevationBorderBrush)]',
  '[&:is(:hover,[data-preview-state=hover]):not(:focus-within,[data-preview-state=focus],:has(:disabled))]:bg-ControlFillColorSecondary',
  '[&:is(:focus-within,[data-preview-state=focus])]:bg-ControlFillColorInputActive',
  '[&:is(:focus-within,[data-preview-state=focus])]:[--text-field-stroke:var(--background-image-TextControlElevationBorderFocusedBrush)]',
  '[&:is(:focus-within,[data-preview-state=focus])]:before:pb-0.5',
  'has-disabled:bg-ControlFillColorDisabled has-disabled:text-TextFillColorDisabled has-disabled:[--text-field-stroke:var(--color-ControlStrokeColorDefault)]',
  'before:pointer-events-none before:absolute before:z-10 before:-inset-px before:rounded-[inherit] before:p-px',
  'before:[background:var(--text-field-stroke)]',
  'before:[mask-image:linear-gradient(white_0_0),linear-gradient(white_0_0)] before:[mask-clip:content-box,border-box] before:mask-exclude',
  'forced-colors:border-SystemColorButtonTextColor forced-colors:has-disabled:border-SystemColorGrayTextColor',
  'forced-colors:[&:is(:focus-within,[data-preview-state=focus])]:outline-2 forced-colors:outline-SystemColorHighlightColor',
], {
  variants: {
    size: {
      xsmall: 'min-h-control-xsmall text-xs [--text-field-padding-block:3px]',
      small: 'min-h-control-small text-sm [--text-field-padding-block:3px]',
      medium: 'min-h-control-medium text-sm [--text-field-padding-block:5px]',
      large: 'min-h-control-large text-sm [--text-field-padding-block:9px]',
    },
  },
  defaultVariants: { size: 'medium' },
})

export type TextFieldStyleProps = VariantProps<typeof textFieldStyles> & {
  'data-preview-state'?: 'hover' | 'focus'
}

export const fieldContentStyles = 'px-3 py-(--text-field-padding-block) [font:inherit]'

export const fieldEditorStyles = 'appearance-none bg-transparent text-inherit outline-none placeholder:text-TextFillColorSecondary disabled:placeholder:text-TextFillColorDisabled selection:bg-AccentFillColorSelectedTextBackground selection:text-TextOnAccentFillColorSelectedText'

export const singleLineFieldStyles = 'flex items-stretch [&:has(input:placeholder-shown)>button]:hidden [&:not(:focus-within)>button]:hidden [&:focus-within:has(>button):not(:has(input:placeholder-shown))>input]:pe-9'

export const singleLineEditorStyles = 'w-full min-w-0 flex-1 [&::-ms-reveal]:hidden [&::-webkit-search-cancel-button]:hidden'

export const fieldActionStyles = 'absolute inset-y-0.5 end-1 inline-flex w-6 touch-none items-center justify-center rounded-sm text-TextFillColorSecondary hover:bg-SubtleFillColorSecondary hover:text-TextFillColorPrimary active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter'
