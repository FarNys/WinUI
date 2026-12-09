import { useId, useRef, type ReactNode, type Ref } from 'react'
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
  actions?: ReactNode
  editorRef?: Ref<HTMLTextAreaElement>
}

export function PromptInput({
  label, placeholder, value, onValueChange, onSubmit, actionLabel = 'Send prompt',
  submitDisabled = false, actions, editorRef,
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
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (prompt && !submitDisabled) onSubmit(prompt)
      }}
    >
      <label htmlFor={editorId} className="block typography-body-strong">{label}</label>
      <ScrollView
        ref={viewportRef}
        orientation="vertical"
        className="max-h-44 rounded-sm"
        viewportClassName="data-has-overflow-y:focus-within:ring-2 data-has-overflow-y:focus-within:ring-inset data-has-overflow-y:focus-within:ring-AccentFillColorDefault forced-colors:data-has-overflow-y:focus-within:outline-2 forced-colors:data-has-overflow-y:focus-within:-outline-offset-2"
      >
        <TextareaBox
          ref={editorRef}
          id={editorId}
          aria-describedby={hintId}
          className="w-full"
          rows={2}
          dir="auto"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          onCaretMove={(caret) => {
            const viewport = viewportRef.current
            if (!viewport) return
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p id={hintId} className="typography-caption text-TextFillColorSecondary">
          Enter to submit · Shift+Enter for a new line
        </p>
        <div className="ms-auto flex flex-wrap items-center justify-end gap-2">
          {actions}
          <Button type="submit" variant="accent" disabled={!prompt || submitDisabled}>{actionLabel}</Button>
        </div>
      </div>
    </form>
  )
}
