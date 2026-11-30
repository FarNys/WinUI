import { Menu } from '@base-ui/react/menu'
import { Toast as BaseToast } from '@base-ui/react/toast'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import type { ReactNode } from 'react'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { MoreHorizontalIcon } from '@/components/icons/MoreHorizontalIcon'
import { Button } from '@/components/primitives/Button'
import { NotificationViewport } from '@/components/primitives/NotificationViewport'
import { ProgressBar } from '@/components/primitives/ProgressBar'
import { MenuBarContent } from '@/components/blocks/MenuBar/MenuBarContent'

const cardStyles = cva(
  'overflow-hidden rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault text-TextFillColorPrimary shadow-xl forced-colors:border-SystemColorWindowTextColor',
)

type NotificationImage = { src: string; alt?: string }
type NotificationCommand = { label: string; onSelect: (dismiss: () => void) => void }

export type AppNotificationOptions = {
  id?: string
  appName: string
  appIcon?: NotificationImage
  title: string
  message?: string
  logo?: NotificationImage & { crop?: 'square' | 'circle' }
  hero?: NotificationImage
  attribution?: string
  timestamp?: Date
  progress?: { title: string; value: number | null; status?: string; valueText?: string }
  actions?: (dismiss: () => void) => ReactNode
  menuItems?: readonly NotificationCommand[]
  menuLabel?: string
  dismissLabel?: string
  /** Milliseconds before dismissal. Use zero to keep the notification visible. */
  timeout?: number
  onClose?: () => void
}

export type AppNotificationData = Omit<AppNotificationOptions, 'id' | 'timeout' | 'onClose'>

function AppNotificationCard({
  appName, appIcon, title, message, logo, hero, attribution, timestamp, progress, actions, menuItems,
  menuLabel = 'Notification options', dismissLabel = 'Dismiss notification', dismiss,
}: AppNotificationData & { dismiss: () => void }) {
  return (
    <div className={cardStyles()}>
      {hero && <img src={hero.src} alt={hero.alt ?? ''} className="aspect-[364/180] w-full object-cover" />}
      <div className="flex min-h-10 items-center gap-2 px-3 py-1">
        {appIcon && <img src={appIcon.src} alt={appIcon.alt ?? ''} className="size-4 shrink-0 object-contain" />}
        <span className="min-w-0 flex-1 typography-caption wrap-anywhere">{appName}</span>
        {menuItems && menuItems.length > 0 && (
          <Menu.Root modal={false}>
            <Menu.Trigger render={<Button variant="subtle" size="small" icon={<MoreHorizontalIcon />} aria-label={menuLabel} />} />
            <MenuBarContent align="end">
              {menuItems.map(({ label, onSelect }) => (
                <Menu.Item
                  key={label}
                  className="cursor-default rounded-sm px-3 py-2 typography-body outline-none data-highlighted:bg-SubtleFillColorSecondary forced-colors:data-highlighted:outline-SystemColorHighlightColor"
                  onClick={() => onSelect(dismiss)}
                >
                  {label}
                </Menu.Item>
              ))}
            </MenuBarContent>
          </Menu.Root>
        )}
        <BaseToast.Close
          aria-hidden={false}
          render={<Button className="-me-1" variant="subtle" size="small" icon={<DismissIcon />} aria-label={dismissLabel} />}
        />
      </div>
      <div className="space-y-3 px-4 pt-1 pb-4">
        <div className="flex items-start gap-4">
          {logo && (
            <img
              src={logo.src}
              alt={logo.alt ?? ''}
              className={cn('size-12 shrink-0 object-cover', logo.crop === 'circle' && 'rounded-full')}
            />
          )}
          <div className="min-w-0 flex-1 wrap-anywhere">
            <BaseToast.Title className="typography-body-strong">{title}</BaseToast.Title>
            {message && <BaseToast.Description className="typography-body text-TextFillColorSecondary">{message}</BaseToast.Description>}
          </div>
        </div>
        {(attribution || timestamp) && (
          <div className="flex flex-wrap gap-x-2 typography-caption text-TextFillColorSecondary">
            {attribution && <span>{attribution}</span>}
            {timestamp && (
              <time dateTime={timestamp.toISOString()}>
                {timestamp.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
              </time>
            )}
          </div>
        )}
        {progress && (
          <div className="space-y-2">
            <div className="flex justify-between gap-2 typography-caption wrap-anywhere">
              <span>{progress.title}</span>
              {progress.valueText && <span>{progress.valueText}</span>}
            </div>
            <ProgressBar value={progress.value} aria-label={progress.title} aria-valuetext={progress.valueText} />
            {progress.status && <p className="typography-caption text-TextFillColorSecondary">{progress.status}</p>}
          </div>
        )}
        {actions?.(dismiss)}
      </div>
    </div>
  )
}

export function AppNotificationProvider({ timeout = 7000, ...props }: Pick<BaseToast.Provider.Props, 'children' | 'timeout'>) {
  return <BaseToast.Provider {...props} timeout={timeout} limit={1} />
}

export function AppNotificationViewport({ label = 'App notifications' }: { label?: string }) {
  const { toasts, close } = BaseToast.useToastManager<AppNotificationData>()

  return (
    <NotificationViewport toasts={toasts} placement="bottom-end" label={label} className="max-w-[24.75rem]">
      {({ id, data }) => data && (
        <AppNotificationCard {...data} dismiss={() => close(id)} />
      )}
    </NotificationViewport>
  )
}
