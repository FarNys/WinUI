import type { ToastContent } from '../../components/winui/blocks/Toast'

export const toastFigmaSource = 'https://www.figma.com/design/j9MRZPx5ppiiiBPrSvv8LO/Microsoft-Fluent-2-Web--Community-?node-id=8934-22'
export const toastSource = 'https://fluent2.microsoft.design/components/web/react/core/toast/usage/'

export const toastIntents = [
  { label: 'Info', intent: 'info', title: 'Update available', body: 'Restart to install the update.' },
  { label: 'Success', intent: 'success', title: 'Changes saved', body: 'Your preferences are up to date.' },
  { label: 'Warning', intent: 'warning', title: 'Storage is almost full', body: 'Free up space to keep syncing.' },
  { label: 'Error', intent: 'error', title: 'Connection lost', body: 'Reconnect to continue working.' },
] as const satisfies readonly (ToastContent & { label: string })[]

export const toastAppearances = [
  { label: 'Default', appearance: 'default' },
  { label: 'Inverted', appearance: 'inverted' },
] as const satisfies readonly (Pick<ToastContent, 'appearance'> & { label: string })[]

export const toastExample = `import { Toast } from './components/winui/blocks/Toast'

function SaveButton() {
  const { show } = Toast.useManager()

  return (
    <button onClick={() => show({ title: 'Changes saved', intent: 'success' })}>
      Save changes
    </button>
  )
}

<Toast.Provider>
  <SaveButton />
  <Toast.Viewport placement="top-end" />
</Toast.Provider>`
