import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentPropsWithRef } from 'react'
import { Link, type To } from 'react-router'
import type { ButtonProps } from './Button'

const hyperlinkStyles = cva([
  'relative inline-flex max-w-full items-center justify-center rounded-sm border border-transparent text-center font-normal underline underline-offset-2 wrap-anywhere',
  'text-AccentTextFillColorPrimary aria-disabled:text-AccentTextFillColorDisabled',
  '[&:not([aria-disabled=true]):is(:hover:not(:active),[data-preview-state=hover])]:text-AccentTextFillColorSecondary',
  '[&:not([aria-disabled=true]):is(:active,[data-preview-state=pressed])]:text-AccentTextFillColorTertiary',
  '[&:is(:focus-visible,[data-preview-state=focus])]:outline-2 [&:is(:focus-visible,[data-preview-state=focus])]:outline-offset-1',
  '[&:is(:focus-visible,[data-preview-state=focus])]:outline-FocusStrokeColorOuter',
  '[&:is(:focus-visible,[data-preview-state=focus])]:shadow-[0_0_0_1px_var(--color-FocusStrokeColorInner)]',
  'forced-colors:text-SystemColorHotlightColor forced-colors:aria-disabled:text-SystemColorGrayTextColor',
], {
  variants: {
    size: {
      xsmall: 'min-h-control-xsmall px-2 py-[3px] text-xs',
      small: 'min-h-control-small px-2 py-[3px] text-sm',
      medium: 'min-h-control-medium px-3 py-[5px] text-sm',
      large: 'min-h-control-large px-4 py-[9px] text-sm',
    },
  },
  defaultVariants: { size: 'medium' },
})

type HyperlinkDestination = { href: string; to?: never } | { to: To; href?: never }

export type HyperlinkButtonProps = Omit<ComponentPropsWithRef<'a'>, 'href'> &
  HyperlinkDestination & VariantProps<typeof hyperlinkStyles> & {
    disabled?: boolean
    'data-preview-state'?: ButtonProps['data-preview-state']
  }

export function HyperlinkButton({
  href,
  to,
  disabled,
  size,
  className,
  onClick,
  onAuxClick,
  ...props
}: HyperlinkButtonProps) {
  const classes = cn(hyperlinkStyles({ size: size ?? undefined }), className)

  if (disabled) {
    return <a {...props} className={classes} role="link" aria-disabled="true" tabIndex={undefined} />
  }

  if (to !== undefined) {
    return <Link {...props} className={classes} to={to} onClick={onClick} onAuxClick={onAuxClick} />
  }

  return <a {...props} className={classes} href={href} onClick={onClick} onAuxClick={onAuxClick} />
}
