import { motion, type SVGMotionProps, type Transition, type Variants } from 'motion/react'
import { useSyncExternalStore } from 'react'

const reducedMotionQuery = typeof window === 'undefined' ? undefined : window.matchMedia?.('(prefers-reduced-motion: reduce)')

function subscribeToReducedMotion(onChange: () => void) {
  reducedMotionQuery?.addEventListener('change', onChange)
  return () => reducedMotionQuery?.removeEventListener('change', onChange)
}

const drawn = { pathLength: 1, opacity: 1 }
const hidden = { pathLength: 0, opacity: 0 }

const checkVariants = {
  unchecked: hidden,
  checked: drawn,
  indeterminate: hidden,
} satisfies Variants

const dashVariants = {
  unchecked: hidden,
  checked: hidden,
  indeterminate: drawn,
} satisfies Variants

const drawTransition = {
  pathLength: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
} satisfies Transition

export type AnimatedCheckIconProps = Omit<SVGMotionProps<SVGSVGElement>, 'animate' | 'children' | 'initial'> & {
  state?: keyof typeof checkVariants
}

export function AnimatedCheckIcon({ state = 'checked', ...props }: AnimatedCheckIconProps) {
  const reduceMotion = useSyncExternalStore(subscribeToReducedMotion, () => reducedMotionQuery?.matches ?? false, () => false)
  const transition = reduceMotion ? { duration: 0 } : drawTransition

  return (
    <motion.svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
      initial={false}
      animate={state}
    >
      {/* Centerline of the Segoe Fluent checkmark in CheckIcon. */}
      <motion.path d="M2.5 8.25 6 11.75 13.5 4.25" variants={checkVariants} transition={transition} />
      <motion.path d="M4 8H12" strokeWidth={2} variants={dashVariants} transition={transition} />
    </motion.svg>
  )
}
