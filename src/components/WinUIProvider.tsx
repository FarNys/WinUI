'use client'

import { Tooltip } from '@base-ui/react/tooltip'
import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { AppNotificationProvider } from '@/components/blocks/AppNotification/manager'
import { ToastProvider } from '@/components/blocks/Toast/manager'
import { initializeTheme } from './theme'

const AppNotificationViewport = lazy(() => import('@/components/blocks/AppNotification/AppNotification').then(({ AppNotificationViewport }) => ({ default: AppNotificationViewport })))
const ToastViewport = lazy(() => import('@/components/blocks/Toast/Toast').then(({ ToastViewport }) => ({ default: ToastViewport })))

export function WinUIProvider({ children }: { children: ReactNode }) {
  useEffect(initializeTheme, [])

  useEffect(() => {
    const viewportSelector = '[data-slot="notification-viewport"]'
    let returnFocus: HTMLElement | undefined

    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target
      if (!(target instanceof HTMLElement)) return
      const viewport = target.closest(viewportSelector)

      if (event.key === 'F6' && !viewport) returnFocus = target

      // Base UI tracks focus separately in each viewport. Keep the app's original
      // focus target when F6 moves between notification viewports.
      if (event.key === 'Tab' && event.shiftKey && viewport === target && returnFocus?.isConnected) {
        event.preventDefault()
        event.stopPropagation()
        returnFocus.focus({ preventScroll: true })
      }
    }

    function handleFocusIn(event: FocusEvent) {
      if (event.target instanceof Element && !event.target.closest(viewportSelector)) returnFocus = undefined
    }

    window.addEventListener('keydown', handleKeyDown, true)
    window.addEventListener('focusin', handleFocusIn)
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('focusin', handleFocusIn)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Tooltip.Provider>
        <ToastProvider>
          <AppNotificationProvider>
            {children}
            <Suspense fallback={null}>
              <AppNotificationViewport />
            </Suspense>
          </AppNotificationProvider>
          <Suspense fallback={null}>
            <ToastViewport />
          </Suspense>
        </ToastProvider>
      </Tooltip.Provider>
    </MotionConfig>
  )
}
