import { cn } from 'cn'
import { useId, type ReactNode } from 'react'
import { Checkbox, type CheckboxProps } from '@/components/primitives/Checkbox'
import { RadioButton, type RadioButtonProps } from '@/components/primitives/RadioButton'

type CardContentProps = {
  children: ReactNode
  description?: ReactNode
}

export type RadioCardButtonProps = Omit<RadioButtonProps, 'children' | 'size'> & CardContentProps
export type CheckboxCardProps = Omit<CheckboxProps, 'children' | 'size'> & CardContentProps

type SelectionCardProps =
  | ({ control: 'radio' } & RadioCardButtonProps)
  | ({ control: 'checkbox' } & CheckboxCardProps)

const cardStyles = cn(
  'w-full items-start gap-3 rounded-lg border-2 border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3',
  '[--card-description-color:var(--color-TextFillColorSecondary)] has-disabled:[--card-description-color:currentColor]',
  '[&:has(>input:checked,>input[type=checkbox]:indeterminate)]:border-AccentFillColorDefault',
  '[&:has(>input:disabled:checked,>input[type=checkbox]:disabled:indeterminate)]:border-AccentFillColorDisabled',
  'not-forced-colors:[&:is(:hover,[data-preview-state=hover]):not(:active,[data-preview-state=pressed],:has(:disabled))]:bg-CardBackgroundFillColorTertiary',
  'not-forced-colors:[&:is(:active,[data-preview-state=pressed]):not(:has(:disabled))]:bg-CardBackgroundFillColorSecondary',
  'forced-colors:forced-color-adjust-none forced-colors:bg-SystemColorWindowColor forced-colors:text-SystemColorWindowTextColor forced-colors:border-SystemColorButtonTextColor',
  'forced-colors:[--card-description-color:currentColor] forced-colors:has-disabled:border-SystemColorGrayTextColor',
  'forced-colors:[&:has(>input:checked,>input[type=checkbox]:indeterminate)]:border-SystemColorHighlightColor',
  'forced-colors:[&:has(>input:disabled:checked,>input[type=checkbox]:disabled:indeterminate)]:border-SystemColorGrayTextColor',
)

export function SelectionCard({ children, description, className, ...props }: SelectionCardProps) {
  const id = useId()
  const descriptionId = description != null ? `${id}-description` : undefined
  const describedBy = [props['aria-describedby'], descriptionId].filter(Boolean).join(' ')
  const labelId = props['aria-labelledby'] ?? (descriptionId && !props['aria-label'] ? `${id}-label` : undefined)

  const cardProps = {
    className: cn(cardStyles, className),
    'aria-describedby': describedBy || undefined,
    'aria-labelledby': labelId,
    children: (
      <span className="flex flex-col gap-1">
        <span id={`${id}-label`} className="typography-body-strong">{children}</span>
        {descriptionId && (
          <span id={descriptionId} className="typography-caption text-(--card-description-color)">{description}</span>
        )}
      </span>
    ),
  }

  if (props.control === 'radio') {
    const { control: _control, ...inputProps } = props
    return <RadioButton {...inputProps} {...cardProps} />
  }

  const { control: _control, ...inputProps } = props
  return <Checkbox {...inputProps} {...cardProps} />
}
