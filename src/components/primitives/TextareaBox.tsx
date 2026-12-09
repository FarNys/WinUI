import { cn } from 'cn'
import { useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentPropsWithRef } from 'react'
import { fieldContentStyles, fieldEditorStyles, textFieldStyles, type TextFieldStyleProps } from './textFieldStyles'
import { useInputFormReset } from './useInputFormReset'

export type TextareaBoxProps = Omit<ComponentPropsWithRef<'textarea'>, 'wrap' | 'spellCheck' | 'autoCorrect'> & TextFieldStyleProps & {
  appearance?: 'field' | 'embedded'
  /** Reports the active end of the selection in viewport coordinates. */
  onCaretMove?: (rect: DOMRect) => void
}

const wrappingStyles = 'whitespace-pre-wrap [overflow-wrap:anywhere]'

function getCaretRect(editor: HTMLTextAreaElement, mirror: HTMLDivElement) {
  const activeEnd = editor.selectionDirection === 'backward' ? editor.selectionStart : editor.selectionEnd
  const text = mirror.firstChild
  if (!text?.nodeValue || activeEnd >= text.nodeValue.length) return

  const range = mirror.ownerDocument.createRange()
  range.setStart(text, activeEnd)
  range.collapse(true)
  return range.getBoundingClientRect()
}

export function TextareaBox({
  appearance, className, style, size, rows = 1, value, defaultValue, onInput, onSelect, onCaretMove,
  form, dir, ref, 'data-preview-state': previewState, ...props
}: TextareaBoxProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const mirrorRef = useRef<HTMLDivElement>(null)
  const [text, setText] = useState(() => String(defaultValue ?? ''))
  useImperativeHandle(ref, () => textareaRef.current!, [])
  useInputFormReset(textareaRef, form, () => {
    if (value === undefined && textareaRef.current) setText(textareaRef.current.value)
  })

  useLayoutEffect(() => {
    if (!onCaretMove) return
    const editor = textareaRef.current!
    if (editor !== editor.ownerDocument.activeElement) return
    const rect = getCaretRect(editor, mirrorRef.current!)
    if (rect) onCaretMove(rect)
  }, [value, text, onCaretMove])

  return (
    <div
      className={cn(textFieldStyles({ appearance, size }), className)}
      style={style}
      dir={dir}
      data-preview-state={previewState}
    >
      {/* Keep the mirror in flow so the editor and its scroll viewport resize in the same layout. */}
      <div
        ref={mirrorRef}
        aria-hidden="true"
        dir={dir}
        className={cn('pointer-events-none invisible', fieldContentStyles, wrappingStyles)}
        style={{ minHeight: `calc(${Math.max(1, rows)}lh + 2 * var(--text-field-padding-block))` }}
      >
        {`${value ?? text}\u200b`}
      </div>
      <textarea
        {...props}
        ref={textareaRef}
        form={form}
        rows={rows}
        dir={dir}
        value={value}
        defaultValue={defaultValue}
        spellCheck={false}
        autoCorrect="off"
        className={cn('absolute inset-0 h-full w-full resize-none overflow-hidden', fieldContentStyles, fieldEditorStyles, wrappingStyles)}
        onInput={(event) => {
          if (value === undefined) setText(event.currentTarget.value)
          onInput?.(event)
        }}
        onSelect={(event) => {
          onSelect?.(event)
          if (!onCaretMove) return
          const rect = getCaretRect(event.currentTarget, mirrorRef.current!)
          if (rect) onCaretMove(rect)
        }}
      />
    </div>
  )
}
