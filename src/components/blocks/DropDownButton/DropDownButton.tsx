import { Menu } from '@base-ui/react/menu'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { Button, type ButtonProps } from '@/components/primitives/Button'

export type DropDownButtonTriggerProps = Omit<ButtonProps, 'icon' | 'endIcon' | 'type'>

export function DropDownButtonTrigger({ children, disabled, id, ...props }: DropDownButtonTriggerProps) {
  return (
    <Menu.Trigger
      id={id}
      disabled={disabled}
      render={<Button {...props} endIcon={<ChevronDownIcon />} />}
    >
      {children}
    </Menu.Trigger>
  )
}
