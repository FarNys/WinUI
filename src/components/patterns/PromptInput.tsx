import { useId, useRef, type ReactNode, type Ref } from 'react'
import { ArrowUpIcon } from '@/components/icons/ArrowUpIcon'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { TextareaBox } from '@/components/primitives/TextareaBox'

export type PromptInputProps = {
  label: string
  placeholder?: string
  value: string
  onValueChange: (value: string) => void
  onSubmit: (prompt: string) => void
  actionLabel?: string
  submitDisabled?: boolean
  attachments?: ReactNode
  actions?: ReactNode
  editorRef?: Ref<HTMLTextAreaElement>
}

export function PromptInput({
  label, placeholder, value, onValueChange, onSubmit, actionLabel = 'Send prompt',
  submitDisabled = false, attachments, actions, editorRef,
}: PromptInputProps) {
  const editorId = useId()
  const hintId = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const prompt = value.trim()

  return (
    <form
      ref={formRef}
      aria-label={label}
      className="min-w-0 space-y-1 rounded-xl border border-ControlStrokeColorSecondary bg-CardBackgroundFillColorTertiary p-2 shadow-sm focus-within:border-AccentFillColorDefault/70 motion-safe:transition-colors motion-safe:duration-150 forced-colors:border-SystemColorButtonTextColor forced-colors:focus-within:border-SystemColorHighlightColor"
      onSubmit={(event) => {
        event.preventDefault()
        if (prompt && !submitDisabled) onSubmit(prompt)
      }}
    >
      <label htmlFor={editorId} className="sr-only">{label}</label>
      {attachments}
      <ScrollView
        ref={viewportRef}
        orientation="vertical"
        className="max-h-44 rounded-sm"
      >
        <TextareaBox
          ref={editorRef}
          id={editorId}
          aria-describedby={hintId}
          appearance="embedded"
          size="large"
          className="w-full typography-body"
          dir="auto"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          onCaretMove={(caret) => {
            const viewport = viewportRef.current
            if (!viewport || viewport.scrollHeight <= viewport.clientHeight) return
            const bounds = viewport.getBoundingClientRect()
            const offset = Math.min(0, caret.top - bounds.top - 4) + Math.max(0, caret.bottom - bounds.bottom + 4)
            if (offset) viewport.scrollTop += offset
          }}
          onKeyDown={(event) => {
            if (
              event.key !== 'Enter' || event.shiftKey || event.altKey || event.ctrlKey ||
              event.metaKey || event.nativeEvent.isComposing
            ) return

            event.preventDefault()
            formRef.current?.requestSubmit()
          }}
        />
      </ScrollView>
      <div className="flex items-center gap-2 px-1 pb-1">
        {actions}
        <p id={hintId} className={actions ? 'sr-only' : 'min-w-0 ps-2 typography-caption text-TextFillColorSecondary'}>
          Enter to send · Shift+Enter for a new line
        </p>
        <Button
          type="submit"
          variant="accent"
          aria-label={actionLabel}
          title={actionLabel}
          icon={<ArrowUpIcon />}
          disabled={!prompt || submitDisabled}
          className="ms-auto shrink-0 rounded-full motion-safe:transition-[background-color,scale] motion-safe:duration-150 motion-safe:enabled:active:scale-90"
        />
      </div>
    </form>
  )
}
