import { useId, useState, type ReactNode } from 'react'
import { RefreshIcon } from '@/components/icons/RefreshIcon'
import { Button } from '@/components/primitives/Button'
import { InfoBar } from '@/components/primitives/InfoBar'
import { ProgressRing } from '@/components/primitives/ProgressRing'

export type AssistantResponseStatus = 'streaming' | 'complete' | 'stopped' | 'error'

export type AssistantResponseProps = {
  status: AssistantResponseStatus
  children?: ReactNode
  copyText?: string
  errorMessage?: string
  onStop?: () => void
  onRetry?: () => void
}

function CopyResponse({ text }: { text: string }) {
  const [message, setMessage] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied to clipboard.')
    } catch {
      setMessage('Couldn’t copy the response.')
    }
  }

  return (
    <>
      <Button size="small" variant="subtle" onClick={copy}>Copy response</Button>
      <span role="status" className="typography-caption text-TextFillColorSecondary">{message}</span>
    </>
  )
}

export function AssistantResponse({ status, children, copyText, errorMessage, onStop, onRetry }: AssistantResponseProps) {
  const titleId = useId()
  const streaming = status === 'streaming'
  const action = streaming ? onStop : onRetry

  return (
    <article aria-labelledby={titleId} className="min-w-0 space-y-3 rounded-xl border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 forced-colors:border-SystemColorWindowTextColor sm:p-5">
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h3 id={titleId} className="typography-body-strong">Assistant</h3>
        <div role="status" className="flex items-center gap-2 typography-caption text-TextFillColorSecondary">
          {streaming && <><ProgressRing size="xxsmall" aria-hidden="true" /> Generating…</>}
          {status === 'complete' && <span className="sr-only">Response ready.</span>}
          {status === 'stopped' && 'Generation stopped.'}
        </div>
      </header>

      {children != null && <div className="typography-body wrap-anywhere" dir="auto">{children}</div>}
      <InfoBar open={status === 'error'} severity="error" closable={false} title={errorMessage ?? 'Couldn’t generate a response.'} />

      {(action || (!streaming && copyText)) && (
        <footer className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-DividerStrokeColorDefault pt-2">
          {action && (
            <Button size="small" variant="standard" startIcon={streaming ? undefined : <RefreshIcon />} onClick={action}>
              {streaming ? 'Stop generating' : status === 'complete' ? 'Regenerate' : 'Retry'}
            </Button>
          )}
          {!streaming && copyText && <CopyResponse key={copyText} text={copyText} />}
        </footer>
      )}
    </article>
  )
}
