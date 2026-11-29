import { Toast as BaseToast } from '@base-ui/react/toast'
import { AppNotificationProvider, AppNotificationViewport, type AppNotificationData, type AppNotificationOptions } from './AppNotification'

export type { AppNotificationOptions } from './AppNotification'

function useAppNotification() {
  const { add, close } = BaseToast.useToastManager<AppNotificationData>()

  function show({ id, timeout, onClose, ...data }: AppNotificationOptions) {
    return add({
      id, title: data.title, description: data.message, onClose, data,
      timeout: timeout ?? (data.actions || data.progress ? 0 : undefined),
    })
  }

  return { show, dismiss: close }
}

export const AppNotification = {
  Provider: AppNotificationProvider,
  Viewport: AppNotificationViewport,
  useManager: useAppNotification,
}
