import { cn } from 'cn'
import { useEffect, useImperativeHandle, useRef, useState, type ComponentPropsWithRef, type KeyboardEvent } from 'react'
import { EyeIcon } from '@/components/icons/EyeIcon'
import { fieldActionStyles, fieldContentStyles, fieldEditorStyles, singleLineEditorStyles, singleLineFieldStyles, textFieldStyles, type TextFieldStyleProps } from './textFieldStyles'

export type PasswordBoxProps = Omit<ComponentPropsWithRef<'input'>, 'size' | 'type' | 'spellCheck' | 'autoCorrect'> & TextFieldStyleProps & {
  revealLabel?: string
}

export function PasswordBox({
  className, style, size, revealLabel = 'Show password while held',
  placeholder, disabled, readOnly, ref, dir, onChange, 'data-preview-state': previewState, ...props
}: PasswordBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [canPeek, setCanPeek] = useState(false)
  const [isPeeking, setIsPeeking] = useState(false)
  useImperativeHandle(ref, () => inputRef.current!, [])

  useEffect(() => {
    if (!isPeeking) return

    function hideOnWindowBlur() {
      setIsPeeking(false)
    }

    window.addEventListener('blur', hideOnWindowBlur)
    return () => window.removeEventListener('blur', hideOnWindowBlur)
  }, [isPeeking])

  function handlePeekKey(event: KeyboardEvent<HTMLButtonElement>, pressed: boolean) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      setIsPeeking(pressed)
    }
  }

  const canShowButton = canPeek && !disabled && !readOnly

  return (
    <div
      className={cn(textFieldStyles({ size }), singleLineFieldStyles, className)}
      style={style}
      dir={dir}
      data-preview-state={previewState}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && !inputRef.current?.value) setCanPeek(true)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPeeking(false)
          setCanPeek(false)
        }
      }}
    >
      <input
        {...props}
        ref={inputRef}
        dir={dir}
        type={isPeeking && canShowButton ? 'text' : 'password'}
        placeholder={placeholder || ' '}
        disabled={disabled}
        readOnly={readOnly}
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="none"
        className={cn(fieldContentStyles, fieldEditorStyles, singleLineEditorStyles)}
        onChange={(event) => {
          if (!event.currentTarget.value) setCanPeek(true)
          onChange?.(event)
        }}
      />
      {canShowButton && (
        <button
          type="button"
          aria-label={revealLabel}
          className={fieldActionStyles}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return

            event.preventDefault()
            event.currentTarget.setPointerCapture(event.pointerId)
            setIsPeeking(true)
          }}
          onPointerUp={() => setIsPeeking(false)}
          onLostPointerCapture={() => setIsPeeking(false)}
          onPointerCancel={() => setIsPeeking(false)}
          onKeyDown={(event) => handlePeekKey(event, true)}
          onKeyUp={(event) => handlePeekKey(event, false)}
          onBlur={() => setIsPeeking(false)}
        >
          <EyeIcon />
        </button>
      )}
    </div>
  )
}
