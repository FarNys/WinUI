import { Menu } from '@base-ui/react/menu'
import { ChevronDownIcon } from '../../../icons/ChevronDownIcon'
import { Button, type ButtonProps } from '../../Button'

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
