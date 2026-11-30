import { Toast as BaseToast } from '@base-ui/react/toast'
import { createContext, useContext, useMemo, type ReactNode } from 'react'

export function createNotificationProvider<Data extends object>(name: string) {
  type Actions = Pick<ReturnType<typeof BaseToast.useToastManager<Data>>, 'add' | 'close'>
  const ActionsContext = createContext<Actions | null>(null)

  function NotificationActions({ children }: { children?: ReactNode }) {
    const { add, close } = BaseToast.useToastManager<Data>()
    const actions = useMemo(() => ({ add, close }), [add, close])

    // Each manager keeps its own actions when the two Base UI providers are nested.
    return <ActionsContext.Provider value={actions}>{children}</ActionsContext.Provider>
  }

  function Provider({ children, ...props }: Pick<BaseToast.Provider.Props, 'children' | 'timeout' | 'limit'>) {
    return (
      <BaseToast.Provider {...props}>
        <NotificationActions>{children}</NotificationActions>
      </BaseToast.Provider>
    )
  }

  function useActions() {
    const actions = useContext(ActionsContext)
    if (!actions) throw new Error(`${name}.useManager must be used within WinUIProvider or ${name}.Provider.`)
    return actions
  }

  return { Provider, useActions }
}
