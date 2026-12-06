import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import type { ComponentPropsWithRef } from 'react'

export const optionPopupStyles = 'flex max-h-[min(16rem,var(--available-height))] origin-(--transform-origin) flex-col rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault p-1 shadow-lg outline-none forced-colors:border-SystemColorButtonTextColor'

const entrance = {
  scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
} satisfies HTMLMotionProps<'div'>['transition']

type PopupMotionProps = {
  elementProps: ComponentPropsWithRef<'div'>
  open: boolean
  instant?: boolean
  exitScale?: { duration: number; ease?: [number, number, number, number] }
  onExitComplete?: () => void
}

export function PopupMotion({ elementProps, open, instant, exitScale, onExitComplete }: PopupMotionProps) {
  const reducedMotion = useReducedMotion()
  const skipMotion = reducedMotion || instant
  const transition = !open && exitScale
    ? { ...entrance, scale: { ...entrance.scale, ...exitScale } }
    : entrance

  return (
    <motion.div
      {...elementProps as HTMLMotionProps<'div'>}
      initial={open && !skipMotion ? { opacity: 0, scale: 0.96 } : false}
      animate={{ opacity: open ? 1 : 0, scale: open || skipMotion ? 1 : 0.96 }}
      transition={skipMotion ? { duration: 0 } : transition}
      onAnimationComplete={open ? undefined : onExitComplete}
    />
  )
}
