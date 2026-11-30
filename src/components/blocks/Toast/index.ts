import { ToastProvider, useToast } from './manager'
import { ToastPreview, ToastViewport } from './Toast'

export type { ToastAction, ToastAppearance, ToastContent, ToastIntent, ToastOptions } from './Toast'

export const Toast = {
  Provider: ToastProvider,
  Viewport: ToastViewport,
  Preview: ToastPreview,
  useManager: useToast,
}
