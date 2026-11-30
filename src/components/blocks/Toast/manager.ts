import { createElement } from 'react'
import { createNotificationProvider } from '@/components/primitives/NotificationProvider'
import type { ToastContent, ToastOptions } from './Toast'

const { Provider, useActions } = createNotificationProvider<ToastContent>('Toast')

export function ToastProvider({ timeout = 7000, limit = 4, ...props }: Parameters<typeof Provider>[0]) {
  return createElement(Provider, { ...props, timeout, limit: Math.max(1, Math.min(4, limit)) })
}

export function useToast() {
  const { add, close } = useActions()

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
