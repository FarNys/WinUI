import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { StatusIcon } from '@/components/icons/StatusIcon'
import { Button } from './Button'

const infoBarVariants = cva(
  'relative flex min-h-12 items-start gap-3 rounded-sm px-4 py-2 text-TextFillColorPrimary ring ring-CardStrokeColorDefault ring-inset forced-colors:outline forced-colors:-outline-offset-1 forced-colors:outline-SystemColorWindowTextColor',
  {
    variants: {
      severity: {
        informational: 'bg-SystemFillColorAttentionBackground [--info-bar-icon-fill:var(--color-SystemFillColorAttention)]',
        success: 'bg-SystemFillColorSuccessBackground [--info-bar-icon-fill:var(--color-SystemFillColorSuccess)]',
        warning: 'bg-SystemFillColorCautionBackground [--info-bar-icon-fill:var(--color-SystemFillColorCaution)]',
        error: 'bg-SystemFillColorCriticalBackground [--info-bar-icon-fill:var(--color-SystemFillColorCritical)]',
      },
    },
    defaultVariants: { severity: 'informational' },
  },
)

const severityIcons = {
  informational: <StatusIcon symbol="information" />,
  success: <CheckIcon />,
  warning: <StatusIcon symbol="warning" />,
  error: <DismissIcon />,
}

export type InfoBarSeverity = NonNullable<VariantProps<typeof infoBarVariants>['severity']>

export type InfoBarProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  severity?: InfoBarSeverity
  title?: ReactNode
  message?: ReactNode
  icon?: ReactNode
  showIcon?: boolean
  action?: ReactNode
  closable?: boolean
  closeLabel?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function InfoBar({
  severity = 'informational',
  title,
  message,
  icon,
  showIcon = true,
  action,
  closable = true,
  closeLabel = 'Dismiss notification',
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  className,
  ...props
}: InfoBarProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const open = controlledOpen ?? uncontrolledOpen
  const announcementRole = severity === 'warning' || severity === 'error' ? 'alert' : 'status'

  function dismiss() {
    if (controlledOpen === undefined) setUncontrolledOpen(false)
    onOpenChange?.(false)
  }

  return (
    <div {...props} className={open ? cn(infoBarVariants({ severity }), className) : 'sr-only'}>
      {open && showIcon && (
        <span
          aria-hidden="true"
          className={cn(
            'mt-2 inline-flex size-4 shrink-0 items-center justify-center',
            icon == null
              ? 'rounded-full bg-[color:var(--info-bar-icon-fill)] text-TextOnAccentFillColorPrimary [&>*]:size-3 forced-colors:forced-color-adjust-none forced-colors:bg-SystemColorHighlightColor forced-colors:text-SystemColorHighlightTextColor'
              : 'text-[color:var(--info-bar-icon-fill)] [&>*]:size-full',
          )}
        >
          {icon ?? severityIcons[severity]}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3">
          <div role={announcementRole} aria-atomic="true" className="min-w-0 py-1.5 typography-body wrap-anywhere empty:py-0">
            {open && (
              <>
                {title != null && <span className={cn('font-semibold', message != null && 'me-2')}>{title}</span>}
                {title != null && message != null && ' '}
                {message}
              </>
            )}
          </div>
          {open && action}
        </div>
        {open && children != null && <div className="mt-2 mb-1 wrap-anywhere">{children}</div>}
      </div>
      {open && closable && (
        <Button variant="subtle" icon={<DismissIcon />} aria-label={closeLabel} onClick={dismiss} className="-me-2" />
      )}
    </div>
  )
}
