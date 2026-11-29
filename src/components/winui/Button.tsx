import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentPropsWithRef, ReactNode } from 'react'

const baseStyles = [
  'relative inline-flex max-w-full items-center justify-center rounded-sm border border-transparent text-center font-normal wrap-anywhere',
  '[&>[data-slot=button-icon]]:size-4',
  'bg-[color:var(--button-fill)] text-[color:var(--button-text)]',
  'enabled:hover:[&:not(:active)]:[--button-fill:var(--button-hover-fill)]',
  'enabled:data-[preview-state=hover]:[--button-fill:var(--button-hover-fill)]',
  '[&:enabled:is(:active,[data-preview-state=pressed])]:[--button-fill:var(--button-pressed-fill)]',
  '[&:enabled:is(:active,[data-preview-state=pressed])]:[--button-text:var(--button-pressed-text)]',
  '[&:enabled:is(:active,[data-preview-state=pressed])]:[--button-stroke:var(--button-pressed-stroke,transparent)]',
  'disabled:[--button-fill:var(--button-disabled-fill)] disabled:[--button-text:var(--button-disabled-text)]',
  'disabled:[--button-stroke:var(--button-disabled-stroke,transparent)]',
  'before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:p-px',
  'before:[background:var(--button-stroke,transparent)]',
  'before:[mask-image:linear-gradient(white_0_0),linear-gradient(white_0_0)] before:[mask-clip:content-box,border-box] before:mask-exclude',
  'outline-offset-1 [&:is(:focus-visible,[data-preview-state=focus])]:[outline:2px_solid_var(--button-focus-stroke,var(--color-FocusStrokeColorOuter))]',
  '[&:is(:focus-visible,[data-preview-state=focus])]:shadow-[0_0_0_1px_var(--color-FocusStrokeColorInner)]',
  'forced-colors:border-SystemColorButtonTextColor forced-colors:disabled:border-SystemColorGrayTextColor',
  'forced-colors:[--button-focus-stroke:var(--color-SystemColorHighlightColor)]',
]

const buttonVariants = cva(baseStyles, {
  variants: {
    size: {
      xsmall: 'min-h-control-xsmall gap-1 px-2 py-[3px] text-xs [&>[data-slot=button-icon]]:size-3',
      small: 'min-h-control-small gap-2 px-2 py-[3px] text-sm',
      medium: 'min-h-control-medium gap-2 px-3 py-[5px] text-sm',
      large: 'min-h-control-large gap-2 px-4 py-[9px] text-sm',
    },
    variant: {
      standard: [
        '[--button-fill:var(--color-ControlFillColorDefault)] [--button-text:var(--color-TextFillColorPrimary)]',
        '[--button-hover-fill:var(--color-ControlFillColorSecondary)] [--button-pressed-fill:var(--color-ControlFillColorTertiary)]',
        '[--button-disabled-fill:var(--color-ControlFillColorDisabled)] [--button-disabled-text:var(--color-TextFillColorDisabled)]',
        '[--button-pressed-text:var(--color-TextFillColorSecondary)]',
        '[--button-stroke:var(--button-standard-stroke,var(--background-image-ControlElevationBorderBrush))]',
        '[--button-pressed-stroke:var(--color-ControlStrokeColorDefault)] [--button-disabled-stroke:var(--color-ControlStrokeColorDefault)]',
      ],
      accent: [
        '[--button-fill:var(--color-AccentFillColorDefault)] [--button-text:var(--color-TextOnAccentFillColorPrimary)]',
        '[--button-hover-fill:var(--color-AccentFillColorSecondary)] [--button-pressed-fill:var(--color-AccentFillColorTertiary)]',
        '[--button-disabled-fill:var(--color-AccentFillColorDisabled)] [--button-disabled-text:var(--color-TextOnAccentFillColorDisabled)]',
        '[--button-pressed-text:var(--color-TextOnAccentFillColorSecondary)]',
        '[--button-stroke:var(--background-image-AccentControlElevationBorderBrush)]',
        '[--button-pressed-stroke:var(--color-ControlStrokeColorOnAccentTertiary)] [--button-disabled-stroke:var(--color-ControlStrokeColorOnAccentDisabled)]',
      ],
      subtle: [
        '[--button-fill:var(--color-SubtleFillColorTransparent)] [--button-text:var(--color-TextFillColorPrimary)]',
        '[--button-hover-fill:var(--color-SubtleFillColorSecondary)] [--button-pressed-fill:var(--color-SubtleFillColorTertiary)]',
        '[--button-disabled-fill:var(--color-SubtleFillColorDisabled)] [--button-disabled-text:var(--color-TextFillColorDisabled)]',
        '[--button-pressed-text:var(--color-TextFillColorSecondary)]',
      ],
    },
  },
  compoundVariants: [
    {
      size: 'small',
      variant: 'standard',
      class: '[@media(prefers-color-scheme:light)]:[--button-standard-stroke:linear-gradient(to_top_in_srgb,var(--color-ControlStrokeColorSecondary),var(--color-ControlStrokeColorDefault)_1px)]',
    },
  ],
  defaultVariants: {
    size: 'medium',
    variant: 'standard',
  },
})

const iconStyles = 'inline-flex shrink-0 [&>*]:size-full'

export type ButtonProps = ComponentPropsWithRef<'button'> & VariantProps<typeof buttonVariants> & {
  startIcon?: ReactNode
  endIcon?: ReactNode
  'data-preview-state'?: 'hover' | 'pressed' | 'focus'
}

export function Button({
  size,
  variant,
  type = 'button',
  className,
  children,
  startIcon,
  endIcon,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={cn(buttonVariants({ size: size ?? undefined, variant: variant ?? undefined }), className)}
    >
      {startIcon ? (
        <span data-slot="button-icon" aria-hidden="true" className={iconStyles}>
          {startIcon}
        </span>
      ) : null}
      {children}
      {endIcon ? (
        <span data-slot="button-icon" aria-hidden="true" className={iconStyles}>
          {endIcon}
        </span>
      ) : null}
    </button>
  )
}
