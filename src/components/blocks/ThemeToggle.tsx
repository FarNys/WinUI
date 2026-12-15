import { motion, type Transition, type Variants } from 'motion/react'
import { useSyncExternalStore } from 'react'
import { MoonIcon } from '@/components/icons/MoonIcon'
import { SunIcon } from '@/components/icons/SunIcon'
import { Button } from '@/components/primitives/Button'
import { getActiveTheme, getServerTheme, subscribeToTheme, toggleTheme } from '@/components/theme'

const visibleIcon = { opacity: 1, rotate: 0, scale: 1 }
const sunVariants = {
  light: visibleIcon,
  dark: { opacity: 0, rotate: -18, scale: 0.85 },
} satisfies Variants
const moonVariants = {
  light: { opacity: 0, rotate: 18, scale: 0.85 },
  dark: visibleIcon,
} satisfies Variants
const iconTransition = { type: 'tween', duration: 0.167, ease: [0.55, 0.55, 0, 1] } satisfies Transition
const reducedMotionQuery = typeof window === 'undefined' ? undefined : window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribeToReducedMotion(onChange: () => void) {
  reducedMotionQuery?.addEventListener('change', onChange)
  return () => reducedMotionQuery?.removeEventListener('change', onChange)
}

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeToTheme, getActiveTheme, getServerTheme)
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, () => reducedMotionQuery?.matches ?? false, () => false)
  const transition = reducedMotion ? { duration: 0 } : iconTransition
  const isDark = theme === 'dark'

  return (
    <Button
      className={className}
      variant="subtle"
      size="large"
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      icon={(
        <motion.span className="grid" initial={false} animate={theme}>
          <motion.span className="col-start-1 row-start-1" variants={sunVariants} transition={transition}>
            <SunIcon />
          </motion.span>
          <motion.span className="col-start-1 row-start-1" variants={moonVariants} transition={transition}>
            <MoonIcon />
          </motion.span>
        </motion.span>
      )}
    />
  )
}
