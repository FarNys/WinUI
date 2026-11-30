import { Toast as BaseToast } from '@base-ui/react/toast'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ReactNode } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { StatusIcon } from '@/components/icons/StatusIcon'
import { NotificationViewport, type NotificationPlacement } from '@/components/primitives/NotificationViewport'
import { ProgressBar } from '@/components/primitives/ProgressBar'

const intentStyles = cva('inline-flex size-4 shrink-0 items-center justify-center rounded-full [&>svg]:size-full', {
  variants: {
    intent: {
      info: 'text-TextFillColorSecondary',
      success: 'text-SystemFillColorSuccess',
      warning: 'text-SystemFillColorCaution',
      error: 'text-SystemFillColorCritical',
    },
  },
})

const surfaceStyles = cva(
  'grid w-full max-w-[18.25rem] grid-cols-[auto_minmax(0,1fr)_auto] rounded-sm border p-3 shadow-lg forced-colors:border-SystemColorWindowTextColor',
  {
    variants: {
      appearance: {
        default: 'border-CardStrokeColorDefault bg-SolidBackgroundFillColorQuarternary text-TextFillColorPrimary',
        inverted: 'border-CardStrokeColorDefault bg-TextFillColorPrimary text-SolidBackgroundFillColorQuarternary',
      },
    },
    defaultVariants: { appearance: 'default' },
  },
)

const intentIcons = {
  info: <StatusIcon symbol="information" />,
  success: <CheckIcon />,
  warning: <StatusIcon symbol="warning" />,
  error: <DismissIcon />,
}

const actionStyle = 'rounded-sm typography-body text-AccentTextFillColorPrimary hover:underline active:text-AccentTextFillColorTertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter'

export type ToastIntent = NonNullable<VariantProps<typeof intentStyles>['intent']>
export type ToastAppearance = NonNullable<VariantProps<typeof surfaceStyles>['appearance']>
export type ToastAction = { label: string; onClick: (dismiss: () => void) => void }

export type ToastContent = {
  title: string
  body?: string
  subtitle?: string
  intent?: ToastIntent
  appearance?: ToastAppearance
  media?: ReactNode
  metadata?: ReactNode
  titleAction?: ToastAction
  footerActions?: readonly ToastAction[]
  progress?: { value: number; label: string }
  dismissible?: boolean
  dismissLabel?: string
}

export type ToastOptions = ToastContent & {
  id?: string
  /** Milliseconds before dismissal. Use zero to keep the toast visible. */
  timeout?: number
  onClose?: () => void
}

function ToastSurface({
  title, body, subtitle, intent, appearance = 'default', media, metadata, titleAction, footerActions, progress,
  dismissible = false, dismissLabel = 'Dismiss toast', className, dismiss,
}: ToastContent & { className?: string; dismiss?: () => void }) {
  const Title = dismiss ? BaseToast.Title : 'div'
  const Description = dismiss ? BaseToast.Description : 'div'
  const inverted = appearance === 'inverted'
  const defaultIcon = intent && intentIcons[intent]

  function renderAction({ label, onClick }: ToastAction) {
    return (
      <button
        key={label}
        type="button"
        className={cn(actionStyle, inverted && 'text-inherit underline active:text-inherit focus-visible:outline-current')}
        onClick={() => { if (dismiss) onClick(dismiss) }}
      >
        {label}
      </button>
    )
  }

  return (
    <div className={cn(surfaceStyles({ appearance }), className)}>
      <div aria-hidden="true" className="col-start-1 row-start-1 self-start pe-2 empty:hidden [&>img]:size-4 [&>img]:rounded-full [&>img]:object-cover [&>svg]:size-4">
        {media ?? (defaultIcon && (
          <span className={cn(intentStyles({ intent }), 'mt-0.5 bg-current [&>svg]:size-3', inverted && 'text-SolidBackgroundFillColorQuarternary')}>
            <span className={cn('inline-flex size-3 [&>svg]:size-full', inverted ? 'text-TextFillColorPrimary' : 'text-SolidBackgroundFillColorQuarternary')}>
              {defaultIcon}
            </span>
          </span>
        ))}
      </div>
      <Title className="col-start-2 row-start-1 min-w-0 self-start typography-body-strong wrap-anywhere">{title}</Title>
      {(metadata != null || titleAction || dismissible) && (
        <div className="col-start-3 row-start-1 flex max-w-28 flex-wrap items-start justify-end gap-1 ps-2">
          {metadata != null && <span className="py-0.5 typography-caption">{metadata}</span>}
          {titleAction && renderAction(titleAction)}
          {dismissible && (
            <button
              type="button"
              aria-label={dismissLabel}
              className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm hover:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary focus-visible:outline-2 focus-visible:outline-current"
              onClick={dismiss}
            >
              <DismissIcon />
            </button>
          )}
        </div>
      )}
      {subtitle && <p className={cn('col-start-2 mt-1 typography-caption wrap-anywhere', !inverted && 'text-TextFillColorSecondary')}>{subtitle}</p>}
      {body && <Description className="col-[2/-1] mt-1 typography-body wrap-anywhere">{body}</Description>}
      {progress && (
        <div className="col-[2/-1] mt-2 space-y-2">
          <ProgressBar value={progress.value} aria-label={title} />
          <p className="typography-caption wrap-anywhere">{progress.label}</p>
        </div>
      )}
      {footerActions && footerActions.length > 0 && (
        <div className="col-[2/-1] mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {footerActions.map(renderAction)}
        </div>
      )}
    </div>
  )
}

export function ToastProvider({ timeout = 7000, limit = 4, ...props }: Pick<BaseToast.Provider.Props, 'children' | 'timeout' | 'limit'>) {
  return <BaseToast.Provider {...props} timeout={timeout} limit={Math.max(1, Math.min(4, limit))} />
}

export function ToastViewport({ placement = 'top-end', label = 'Toasts' }: { placement?: NotificationPlacement; label?: string }) {
  const { toasts, close } = BaseToast.useToastManager<ToastContent>()

  return (
    <NotificationViewport toasts={toasts} placement={placement} label={label} className="max-w-[20.25rem]">
      {({ id, data }) => data && (
        <ToastSurface {...data} dismiss={() => close(id)} />
      )}
    </NotificationViewport>
  )
}

export function ToastPreview(props: ToastContent & { className?: string }) {
  return <ToastSurface {...props} />
}
