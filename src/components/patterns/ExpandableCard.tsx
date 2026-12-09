import { Dialog } from '@base-ui/react/dialog'
import { cn } from 'cn'
import { animate, motion } from 'motion/react'
import { useCallback, useId, useLayoutEffect, useRef, useSyncExternalStore, type ComponentPropsWithRef, type ReactNode, type RefObject } from 'react'
import { DialogAction } from '@/components/blocks/Dialog/DialogPopup'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { FullScreenIcon } from '@/components/icons/FullScreenIcon'
import { ScrollView } from '@/components/primitives/ScrollView'

const surfaceStyle = 'rounded-xl border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase text-TextFillColorPrimary forced-colors:border-current'
const expandedTransform = 'matrix(1, 0, 0, 1, 0, 0)'
const reducedMotionQuery = typeof window === 'undefined' ? undefined : window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribeToReducedMotion(onChange: () => void) {
  reducedMotionQuery?.addEventListener('change', onChange)
  return () => reducedMotionQuery?.removeEventListener('change', onChange)
}

type ExpandableCardProps = {
  title: string
  summary: string
  icon: ReactNode
  iconClassName?: string
  indicator?: ReactNode
  children: ReactNode
}

function CardIcon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('grid size-10 shrink-0 place-items-center rounded-lg bg-SubtleFillColorSecondary [&>svg]:size-5', className)}>
      {children}
    </span>
  )
}

function CardSurface({
  open, reduceMotion, triggerRef, surfaceRef, onCloseComplete, elementProps, children,
}: {
  open: boolean
  reduceMotion: boolean
  triggerRef: RefObject<HTMLButtonElement | null>
  surfaceRef: RefObject<HTMLDivElement | null>
  onCloseComplete: () => void
  elementProps: ComponentPropsWithRef<'div'>
  children: ReactNode
}) {
  const previouslyAnimated = useRef(false)

  useLayoutEffect(() => {
    const trigger = triggerRef.current
    const surface = surfaceRef.current
    if (!surface) return

    if (reduceMotion || !trigger) {
      previouslyAnimated.current = true
      surface.style.transform = 'none'
      if (!open) onCloseComplete()
      return
    }

    const currentTransform = getComputedStyle(surface).transform
    surface.style.transform = 'none'
    const expanded = surface.getBoundingClientRect()
    const compact = trigger.getBoundingClientRect()
    const scaleX = compact.width / expanded.width
    const scaleY = compact.height / expanded.height
    const x = compact.left - expanded.left
    const y = compact.top - expanded.top
    const compactTransform = `matrix(${scaleX}, 0, 0, ${scaleY}, ${x}, ${y})`
    const current = currentTransform === 'none' ? expandedTransform : currentTransform
    const from = open && !previouslyAnimated.current ? compactTransform : current
    const to = open ? expandedTransform : compactTransform

    previouslyAnimated.current = true
    const animation = animate(surface, { transform: [from, to] }, {
      type: 'tween',
      duration: open ? 0.25 : 0.167,
      ease: [0.55, 0.55, 0, 1],
      onComplete: () => {
        if (open) surface.style.transform = 'none'
        else onCloseComplete()
      },
    })

    return () => animation.stop()
  }, [open, reduceMotion, triggerRef, surfaceRef, onCloseComplete])

  return <div {...elementProps}>{children}</div>
}

export function ExpandableCard({ title, summary, icon, iconClassName, indicator, children }: ExpandableCardProps) {
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const surfaceRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const actionsRef = useRef<Dialog.Root.Actions>(null)
  const reduceMotion = useSyncExternalStore(subscribeToReducedMotion, () => reducedMotionQuery?.matches ?? false, () => false)

  const finishClose = useCallback(() => actionsRef.current?.unmount(), [])

  return (
    <Dialog.Root actionsRef={actionsRef} onOpenChange={(open, details) => {
      if (!open && !reduceMotion) details.preventUnmountOnClose()
    }}>
      <Dialog.Trigger
        ref={triggerRef}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-summary`}
        className={cn(
          surfaceStyle,
          'flex h-full min-h-36 w-full min-w-0 flex-col gap-4 p-4 text-start',
          'hover:bg-CardBackgroundFillColorDefault hover:shadow-sm active:bg-CardBackgroundFillColorSecondary',
          'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
          'motion-safe:transition-[background-color,box-shadow] motion-safe:duration-[83ms]',
        )}
      >
        <span className="flex items-start justify-between gap-2">
          <CardIcon className={iconClassName}>{icon}</CardIcon>
          <FullScreenIcon className="shrink-0 text-TextFillColorSecondary" />
        </span>
        <span className="grid gap-1 wrap-anywhere">
          <span id={`${id}-title`} className="typography-body-strong">{title}</span>
          <span id={`${id}-summary`} className="typography-caption text-TextFillColorSecondary">{summary}</span>
        </span>
        {indicator != null && <span className="mt-auto">{indicator}</span>}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-SmokeFillColorDefault data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:transition-opacity motion-safe:duration-[83ms]" />
        <Dialog.Viewport className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
          <Dialog.Popup
            ref={surfaceRef}
            initialFocus={closeRef}
            finalFocus={triggerRef}
            aria-modal="true"
            className={cn(
              surfaceStyle,
              'pointer-events-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-lg origin-top-left flex-col overflow-clip shadow-xl outline-none data-closed:pointer-events-none',
            )}
            render={(elementProps, { open }) => (
              <CardSurface
                elementProps={elementProps}
                open={open}
                reduceMotion={reduceMotion}
                triggerRef={triggerRef}
                surfaceRef={surfaceRef}
                onCloseComplete={finishClose}
              >
                <div className="flex shrink-0 items-start gap-3 p-4 sm:p-5">
                  <CardIcon className={iconClassName}>{icon}</CardIcon>
                  <div className="min-w-0 flex-1 wrap-anywhere">
                    <Dialog.Title className="typography-subtitle">{title}</Dialog.Title>
                    <Dialog.Description className="typography-caption text-TextFillColorSecondary">{summary}</Dialog.Description>
                    {indicator != null && <div className="mt-2">{indicator}</div>}
                  </div>
                  <DialogAction
                    ref={closeRef}
                    aria-label="Close card"
                    icon={<DismissIcon />}
                    variant="subtle"
                    size="small"
                    className="shrink-0"
                  />
                </div>
                <ScrollView
                  orientation="vertical"
                  className="border-t border-DividerStrokeColorDefault bg-CardBackgroundFillColorDefault"
                  viewportClassName="overscroll-contain"
                  contentClassName="px-4 py-4 sm:px-5 sm:py-5"
                >
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: open ? 1 : 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.083, delay: open && !reduceMotion ? 0.083 : 0 }}
                  >
                    {children}
                  </motion.div>
                </ScrollView>
              </CardSurface>
            )}
          />
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
