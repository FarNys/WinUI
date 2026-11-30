import { createElement } from 'react'
import { createNotificationProvider } from '@/components/primitives/NotificationProvider'
import type { AppNotificationData, AppNotificationOptions } from './AppNotification'

const { Provider, useActions } = createNotificationProvider<AppNotificationData>('AppNotification')

export function AppNotificationProvider({ timeout = 7000, ...props }: Pick<Parameters<typeof Provider>[0], 'children' | 'timeout'>) {
  return createElement(Provider, { ...props, timeout, limit: 1 })
}

export function useAppNotification() {
  const { add, close } = useActions()

  function show({ id, timeout, onClose, ...data }: AppNotificationOptions) {
    return add({
      id, title: data.title, description: data.message, onClose, data,
      timeout: timeout ?? (data.actions || data.progress ? 0 : undefined),
    })
  }

  return { show, dismiss: close }
}
