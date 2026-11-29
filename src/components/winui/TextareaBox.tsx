import { cn } from 'cn'
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef, useState, type ComponentPropsWithRef } from 'react'
import { fieldContentStyles, fieldEditorStyles, textFieldStyles, type TextFieldStyleProps } from './textFieldStyles'

export type TextareaBoxProps = Omit<ComponentPropsWithRef<'textarea'>, 'wrap' | 'spellCheck' | 'autoCorrect'> & TextFieldStyleProps

const wrappingStyles = 'whitespace-pre-wrap [overflow-wrap:anywhere]'

export function TextareaBox({
  className, style, size, rows = 1, value, defaultValue, onInput, form, dir, 'data-preview-state': previewState, ...props
}: TextareaBoxProps) {
  const fieldRef = useRef<HTMLDivElement>(null)
  const mirrorRef = useRef<HTMLDivElement>(null)
  const [text, setText] = useState(() => String(defaultValue ?? ''))
  const height = useMotionValue<number | 'auto'>('auto')
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const mirror = mirrorRef.current!
    let target = mirror.offsetHeight + 2
    let animation: ReturnType<typeof animate> | undefined
    height.jump(target)

    const observer = new ResizeObserver(([entry]) => {
      const nextHeight = entry.borderBoxSize[0].blockSize + 2
      if (target === nextHeight) return

      target = nextHeight
      animation?.stop()
      if (reducedMotion) {
        height.jump(target)
      } else {
        animation = animate(height, target, { type: 'tween', duration: 0.167, ease: [0.55, 0.55, 0, 1] })
      }
    })

    observer.observe(mirror, { box: 'border-box' })
    return () => {
      observer.disconnect()
      animation?.stop()
    }
  }, [height, reducedMotion])

  useLayoutEffect(() => {
    const textarea = fieldRef.current?.querySelector('textarea')
    const owner = textarea?.form
    if (!textarea || !owner || value !== undefined) return

    let frame = 0
    const syncAfterReset = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setText(textarea.value))
    }

    owner.addEventListener('reset', syncAfterReset)
    return () => {
      owner.removeEventListener('reset', syncAfterReset)
      cancelAnimationFrame(frame)
    }
  }, [form, value])

  return (
    <motion.div
      ref={fieldRef}
      className={cn(textFieldStyles({ size }), className)}
      style={{ ...style, height }}
      dir={dir}
      data-preview-state={previewState}
    >
      {/* Mirror line wrapping independently of the textarea's animated height. */}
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
      />
    </motion.div>
  )
}
