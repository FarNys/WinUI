import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/primitives/Button'
import { ProgressRing, type ProgressRingSize } from '@/components/primitives/ProgressRing'

export type LoadingButtonProps = ButtonProps & {
  isLoading?: boolean
  /** Completion percentage from 0 to 100. Defaults to 0. */
  progress?: number
}

const ringSizes = {
  xsmall: 'xxsmall',
  small: 'xsmall',
  medium: 'small',
  large: 'medium',
} satisfies Record<NonNullable<ButtonProps['size']>, ProgressRingSize>

// Fit the ring's width into the icon slot while keeping the button's vertical layout.
const loadingStyles = [
  '[&>[data-slot=button-icon]:has(>[data-slot=loading-ring])]:w-auto',
  '[&>[data-slot=button-icon]>[data-slot=loading-ring]]:size-auto',
]

export function LoadingButton({ isLoading = false, progress = 0, ...props }: LoadingButtonProps) {
  if (!isLoading) return <Button {...props} />

  const busyProps = {
    disabled: true,
    'aria-busy': true,
    className: cn(loadingStyles, props.className),
  }

  const progressRing = (
    <span data-slot="loading-ring" className="inline-flex self-center">
      <ProgressRing
        render={<span />}
        size={ringSizes[props.size ?? 'medium']}
        value={Number.isFinite(progress) ? progress : 0}
        aria-hidden="true"
      />
    </span>
  )

  if (props.icon !== undefined) return <Button {...props} {...busyProps} icon={progressRing} />
  if (!props.startIcon && props.endIcon) return <Button {...props} {...busyProps} endIcon={progressRing} />
  return <Button {...props} {...busyProps} startIcon={progressRing} />
}
