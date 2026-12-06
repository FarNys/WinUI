import { Toast as BaseToast, type ToastObject } from '@base-ui/react/toast'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { ScrollView } from './ScrollView'

export type NotificationPlacement = 'top-end' | 'bottom-end'

const viewportStyles = cva(
  'pointer-events-none end-0 z-40 max-h-dvh w-full [&>[data-orientation=vertical]]:pointer-events-auto',
  {
    variants: {
      placement: {
        'top-end': 'top-0',
        'bottom-end': 'bottom-0',
      },
    },
  },
)

const rootStyles = cva([
  'pointer-events-auto w-full shrink-0 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
  'data-ending-style:pointer-events-none data-ending-style:opacity-0 data-limited:hidden',
  'motion-safe:transition-[translate,opacity] motion-safe:duration-[167ms,83ms] motion-safe:ease-[cubic-bezier(0,0,0,1),linear]',
  'motion-safe:data-starting-style:translate-y-(--notification-offset) motion-safe:data-starting-style:opacity-0',
  'motion-safe:data-ending-style:translate-y-[calc(var(--toast-swipe-movement-y,0px)_+_var(--notification-offset))]',
], {
  variants: {
    placement: {
      'top-end': '[--notification-offset:-12px]',
      'bottom-end': '[--notification-offset:12px]',
    },
  },
})

export function NotificationViewport<Data extends object>({
  toasts, placement, label, className, children,
}: {
  toasts: ToastObject<Data>[]
  placement: NotificationPlacement
  label: string
  className?: string
  children: (toast: ToastObject<Data>) => ReactNode
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const newestToastId = toasts[0]?.id

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (placement !== 'bottom-end' || !newestToastId || !viewport) return

    // Keep the newest notification in view when the stack or viewport changes size.
    let bottom = viewport.scrollHeight - viewport.clientHeight
    viewport.scrollTop = bottom

    const observer = new ResizeObserver(() => {
      const nextBottom = viewport.scrollHeight - viewport.clientHeight
      if (viewport.scrollTop >= bottom - 1) viewport.scrollTop = nextBottom
      bottom = nextBottom
    })
    observer.observe(viewport)
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild)
    return () => observer.disconnect()
  }, [newestToastId, placement])

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport
        ref={viewportRef}
        data-slot="notification-viewport"
        className={cn(viewportStyles({ placement }), className)}
        aria-label={label}
        style={{ position: 'fixed' }}
        render={
          <ScrollView
            orientation="vertical"
            viewportClassName="overscroll-contain outline-none"
            contentClassName={cn('flex gap-4 p-4', placement === 'bottom-end' ? 'flex-col-reverse' : 'flex-col')}
          />
        }
      >
        {toasts.map((toast) => (
          <BaseToast.Root
            key={toast.id}
            toast={toast}
            swipeDirection={placement === 'top-end' ? 'up' : 'down'}
            className={rootStyles({ placement })}
            inert={toast.limited || toast.transitionStatus === 'ending' || undefined}
            onPointerDown={(event) => {
              // Menus and selects bubble pointer events through React portals.
              if (!event.currentTarget.contains(event.target as Node)) event.preventBaseUIHandler()
            }}
          >
            <BaseToast.Content>{children(toast)}</BaseToast.Content>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  )
}
