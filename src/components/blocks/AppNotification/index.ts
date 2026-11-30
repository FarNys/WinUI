import { AppNotificationViewport } from './AppNotification'
import { AppNotificationProvider, useAppNotification } from './manager'

export type { AppNotificationOptions } from './AppNotification'

export const AppNotification = {
  Provider: AppNotificationProvider,
  Viewport: AppNotificationViewport,
  useManager: useAppNotification,
}
