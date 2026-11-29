import { Toast as BaseToast, type ToastObject } from '@base-ui/react/toast'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import type { ReactNode } from 'react'

export type NotificationPlacement = 'top-end' | 'bottom-end'

const viewportStyles = cva(
  'pointer-events-none fixed end-0 z-40 flex max-h-dvh w-full flex-col gap-4 overflow-y-auto overscroll-contain p-4 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
  {
    variants: {
      placement: {
        'top-end': 'top-0',
        'bottom-end': 'bottom-0 flex-col-reverse',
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
  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className={cn(viewportStyles({ placement }), className)} aria-label={label}>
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
