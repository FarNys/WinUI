import type { ComponentPropsWithRef } from 'react'
import './button.css'

const sizes = {
  SMALL: 'min-h-control-small px-2 py-[3px]',
  MEDIUM: 'min-h-control-medium px-3 py-[5px]',
  LARGE: 'min-h-control-large px-4 py-[9px]',
}

const variants = {
  standard: 'bg-ControlFillColorDefault text-TextFillColorPrimary enabled:hover:bg-ControlFillColorSecondary enabled:active:bg-ControlFillColorTertiary enabled:active:text-TextFillColorSecondary disabled:bg-ControlFillColorDisabled disabled:text-TextFillColorDisabled',
  accent: 'bg-AccentFillColorDefault text-TextOnAccentFillColorPrimary enabled:hover:bg-AccentFillColorSecondary enabled:active:bg-AccentFillColorTertiary enabled:active:text-TextOnAccentFillColorSecondary disabled:bg-AccentFillColorDisabled disabled:text-TextOnAccentFillColorDisabled',
  subtle: 'bg-SubtleFillColorTransparent text-TextFillColorPrimary enabled:hover:bg-SubtleFillColorSecondary enabled:active:bg-SubtleFillColorTertiary enabled:active:text-TextFillColorSecondary disabled:bg-SubtleFillColorDisabled disabled:text-TextFillColorDisabled',
}

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  size?: keyof typeof sizes
  variant?: keyof typeof variants
}

export function Button({
  size = 'MEDIUM',
  variant = 'standard',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`winui-button winui-button--${variant} relative inline-flex max-w-full items-center justify-center gap-2 rounded-sm border border-transparent text-center text-sm font-normal wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-FocusStrokeColorOuter ${sizes[size]} ${variants[variant]} ${className}`}
    />
  )
}
