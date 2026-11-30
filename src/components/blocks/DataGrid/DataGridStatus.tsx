import { ProgressBar } from '@/components/primitives/ProgressBar'
import { ProgressRing } from '@/components/primitives/ProgressRing'
import { useDataGrid } from './dataGridContext'

const statusText = {
  loading: 'Loading rows…',
  error: 'Could not load rows.',
  refreshing: 'Refreshing rows…',
}

export function DataGridStatus() {
  const { compact, state, isRefetching, emptyComponent } = useDataGrid()
  const message = state === 'loading' || state === 'error' ? statusText[state] : isRefetching ? statusText.refreshing : ''

  return (
    <>
      <span role="status" className="sr-only">{message}</span>
      {isRefetching && <ProgressBar aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20" />}
      {state !== 'ready' && (
        <div className={compact ? 'px-3 py-6 text-center' : 'px-4 py-8 text-center'}>
          {state === 'loading' && (
            <div className="flex items-center justify-center gap-2 text-TextFillColorSecondary">
              <ProgressRing size="xxsmall" aria-hidden="true" />
              {statusText.loading}
            </div>
          )}
          {state === 'error' && <p className="text-SystemFillColorCritical forced-colors:text-SystemColorWindowTextColor">{statusText.error}</p>}
          {state === 'empty' && <div className="text-TextFillColorSecondary">{emptyComponent}</div>}
        </div>
      )}
    </>
  )
}
