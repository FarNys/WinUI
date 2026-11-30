import { cn } from 'cn'
import { motion, useReducedMotion, type MotionStyle } from 'motion/react'
import type { ComponentPropsWithRef } from 'react'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'

export function DisclosureChevron({ open, closedAngle = 0, openAngle = 180 }: {
  open: boolean
  closedAngle?: number
  openAngle?: number
}) {
  const reduceMotion = useReducedMotion()
  const angle = open ? openAngle : closedAngle

  return (
    <motion.span
      aria-hidden="true"
      className="inline-flex size-4 motion-reduce:transform-[rotate(var(--disclosure-angle))]!"
      style={{ '--disclosure-angle': `${angle}deg` } as MotionStyle}
      initial={false}
      animate={{ rotate: angle }}
      transition={{ type: 'tween', duration: reduceMotion ? 0 : 0.167, ease: [0.55, 0.55, 0, 1] }}
    >
      <ChevronDownIcon />
    </motion.span>
  )
}

// Base UI keeps the panel mounted through its exit transition.
export function DisclosurePanel({ open, className, children, ...props }: ComponentPropsWithRef<'div'> & { open: boolean }) {
  return (
    <div
      {...props}
      inert={!open}
      className={cn(
        'grid min-w-0 grid-rows-[1fr] opacity-100 [&[hidden]]:hidden',
        'data-starting-style:grid-rows-[0fr] data-starting-style:opacity-0 data-ending-style:grid-rows-[0fr] data-ending-style:opacity-0',
        'motion-safe:transition-[grid-template-rows,opacity] motion-safe:[transition-duration:167ms,83ms] motion-safe:[transition-timing-function:cubic-bezier(0.55,0.55,0,1),linear]',
        className,
      )}
    >
      <div className="min-h-0 min-w-0 overflow-clip">{children}</div>
    </div>
  )
}
