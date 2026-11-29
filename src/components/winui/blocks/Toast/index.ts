import { Toast as BaseToast } from '@base-ui/react/toast'
import { ToastPreview, ToastProvider, ToastViewport, type ToastContent, type ToastOptions } from './Toast'

export type { ToastAction, ToastAppearance, ToastContent, ToastIntent, ToastOptions } from './Toast'

function useToast() {
  const { add, close } = BaseToast.useToastManager<ToastContent>()

  function show({ id, timeout, onClose, ...data }: ToastOptions) {
    const persistent = data.dismissible || data.titleAction || data.footerActions?.length || data.progress
    return add({
      id, title: data.title, description: data.body, onClose, data,
      priority: data.intent && data.intent !== 'info' ? 'high' : 'low',
      timeout: timeout ?? (persistent ? 0 : undefined),
    })
  }

  return { show, dismiss: close }
}

export const Toast = {
  Provider: ToastProvider,
  Viewport: ToastViewport,
  Preview: ToastPreview,
  useManager: useToast,
}
