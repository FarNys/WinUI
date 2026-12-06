import { useEffectEvent, useLayoutEffect, type RefObject } from 'react'

export function useInputFormReset(
  inputRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  form: string | undefined,
  restoreValue: () => void,
) {
  const restore = useEffectEvent(restoreValue)

  useLayoutEffect(() => {
    const owner = inputRef.current?.form

    function handleReset(event: Event) {
      // A reset can be canceled, and the native controls reset after event dispatch.
      queueMicrotask(() => {
        if (!event.defaultPrevented && inputRef.current?.form === owner) restore()
      })
    }

    owner?.addEventListener('reset', handleReset)
    return () => owner?.removeEventListener('reset', handleReset)
  }, [inputRef, form])
}
