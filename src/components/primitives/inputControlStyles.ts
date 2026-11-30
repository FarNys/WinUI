import { cva, type VariantProps } from 'class-variance-authority'

export const inputControlSizes = {
  xsmall: 'min-h-control-xsmall typography-caption',
  small: 'min-h-control-small typography-body',
  medium: 'min-h-control-medium typography-body',
  large: 'min-h-control-large typography-body',
}

export const selectionControlStyles = cva([
  'group relative inline-flex max-w-full cursor-pointer items-center gap-2 rounded-sm text-TextFillColorPrimary',
  'has-disabled:cursor-default has-disabled:text-TextFillColorDisabled',
  '[&:is(:has(:focus-visible),[data-preview-state=focus])]:outline-2 outline-offset-2 outline-FocusStrokeColorOuter',
  'forced-colors:outline-SystemColorHighlightColor forced-colors:has-disabled:text-SystemColorGrayTextColor',
  '[--selection-fill:var(--color-ControlAltFillColorSecondary)] [--selection-accent:var(--color-AccentFillColorDefault)] [--selection-ink:var(--color-TextOnAccentFillColorPrimary)]',
  'not-forced-colors:[&:is(:hover,[data-preview-state=hover]):not(:active,[data-preview-state=pressed],:has(:disabled))]:[--selection-fill:var(--color-ControlAltFillColorTertiary)]',
  'not-forced-colors:[&:is(:hover,[data-preview-state=hover]):not(:active,[data-preview-state=pressed],:has(:disabled))]:[--selection-accent:var(--color-AccentFillColorSecondary)]',
  'not-forced-colors:[&:is(:active,[data-preview-state=pressed]):not(:has(:disabled))]:[--selection-fill:var(--color-ControlAltFillColorQuarternary)]',
  'not-forced-colors:[&:is(:active,[data-preview-state=pressed]):not(:has(:disabled))]:[--selection-accent:var(--color-AccentFillColorTertiary)]',
  'not-forced-colors:[&:is(:active,[data-preview-state=pressed]):not(:has(:disabled))]:[--selection-ink:var(--color-TextOnAccentFillColorSecondary)]',
  'has-disabled:[--selection-fill:var(--color-ControlAltFillColorDisabled)] has-disabled:[--selection-accent:var(--color-AccentFillColorDisabled)] has-disabled:[--selection-ink:var(--color-TextOnAccentFillColorDisabled)]',
  'forced-colors:[--selection-fill:var(--color-SystemColorWindowColor)] forced-colors:[--selection-accent:var(--color-SystemColorHighlightColor)] forced-colors:[--selection-ink:var(--color-SystemColorHighlightTextColor)]',
  'forced-colors:has-disabled:[--selection-accent:var(--color-SystemColorGrayTextColor)] forced-colors:has-disabled:[--selection-ink:var(--color-SystemColorWindowColor)]',
], { variants: { size: inputControlSizes }, defaultVariants: { size: 'medium' } })

export const selectionIndicator = 'pointer-events-none grid shrink-0 place-items-center border border-ControlStrongStrokeColorDefault bg-(--selection-fill) peer-disabled:border-ControlStrongStrokeColorDisabled forced-colors:forced-color-adjust-none forced-colors:border-SystemColorButtonTextColor forced-colors:peer-disabled:border-SystemColorGrayTextColor'

export type InputControlStyleProps = VariantProps<typeof selectionControlStyles> & {
  'data-preview-state'?: 'hover' | 'pressed' | 'focus'
}
