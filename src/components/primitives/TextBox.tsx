import { cn } from 'cn'
import { useImperativeHandle, useRef, type ComponentPropsWithRef } from 'react'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { fieldActionStyles, fieldContentStyles, fieldEditorStyles, singleLineEditorStyles, singleLineFieldStyles, textFieldStyles, type TextFieldStyleProps } from './textFieldStyles'

export type TextBoxProps = Omit<ComponentPropsWithRef<'input'>, 'size' | 'type'> & TextFieldStyleProps & {
  type?: 'text' | 'email' | 'tel' | 'url' | 'search'
  clearLabel?: string
}

export function TextBox({
  className, style, size, type = 'text', clearLabel = 'Clear text',
  placeholder, disabled, readOnly, ref, dir, 'data-preview-state': previewState, ...props
}: TextBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => inputRef.current!, [])

  function clear() {
    const input = inputRef.current
    if (!input || !input.value) return

    input.focus()
    // Use the same input event as typing so controlled fields receive onChange.
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setValue?.call(input, '')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  return (
    <div className={cn(textFieldStyles({ size }), singleLineFieldStyles, className)} style={style} dir={dir} data-preview-state={previewState}>
      <input
        {...props}
        ref={inputRef}
        dir={dir}
        type={type}
        placeholder={placeholder || ' '}
        disabled={disabled}
        readOnly={readOnly}
        className={cn(fieldContentStyles, fieldEditorStyles, singleLineEditorStyles)}
      />
      {!disabled && !readOnly && (
        <button type="button" aria-label={clearLabel} className={fieldActionStyles} onMouseDown={(event) => event.preventDefault()} onClick={clear}>
          <DismissIcon />
        </button>
      )}
    </div>
  )
}
