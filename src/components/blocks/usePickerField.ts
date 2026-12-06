import type { Popover as BasePopover } from '@base-ui/react/popover'
import { useId, useRef, useState } from 'react'
import { useInputFormReset } from '@/components/primitives/useInputFormReset'

export function usePickerField<Value>({
  id, value, defaultValue, disabled, form,
}: {
  id?: string
  value: Value | undefined
  defaultValue: Value
  disabled: boolean
  form?: string
}) {
  const generatedId = useId()
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const selected = value === undefined ? uncontrolledValue : value
  const [open, setOpen] = useState(false)
  const actionsRef = useRef<BasePopover.Root.Actions>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  if (disabled && open) setOpen(false)

  function close() {
    actionsRef.current?.close()
  }

  useInputFormReset(inputRef, form, () => {
    if (value === undefined) setUncontrolledValue(defaultValue)
    if (open) close()
  })

  return {
    triggerId: id ?? generatedId,
    selected,
    setSelected(next: Value) {
      if (value === undefined) setUncontrolledValue(next)
    },
    inputRef,
    actionsRef,
    open: open && !disabled,
    setOpen,
    close,
  }
}
