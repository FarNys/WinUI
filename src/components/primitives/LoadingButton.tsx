import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/primitives/Button'
import { ProgressRing } from '@/components/primitives/ProgressRing'

export type LoadingButtonProps = ButtonProps & {
  isLoading?: boolean
}

const ringSizeClasses = {
  xsmall: '[&>span]:size-4',
  small: '[&>span]:size-5',
  medium: '[&>span]:size-control-xsmall',
  large: '[&>span]:size-control-medium',
} satisfies Record<NonNullable<ButtonProps['size']>, string>

// Fit the ring's width into the icon slot while keeping the button's vertical layout.
const loadingStyles = [
  '[&>[data-slot=button-icon]:has(>[data-slot=loading-ring])]:w-auto',
  '[&>[data-slot=button-icon]>[data-slot=loading-ring]]:size-auto',
]

export function LoadingButton({ isLoading = false, ...props }: LoadingButtonProps) {
  if (!isLoading) return <Button {...props} />

  const busyProps = {
    disabled: true,
    'aria-busy': true,
    className: cn(loadingStyles, props.className),
  }

  const progressRing = (
    <span
      data-slot="loading-ring"
      className={cn('inline-flex self-center', ringSizeClasses[props.size ?? 'medium'])}
    >
      <ProgressRing render={<span />} showTrack aria-hidden="true" />
    </span>
  )

  if (props.icon !== undefined) return <Button {...props} {...busyProps} icon={progressRing} />
  if (!props.startIcon && props.endIcon) return <Button {...props} {...busyProps} endIcon={progressRing} />
  return <Button {...props} {...busyProps} startIcon={progressRing} />
}
