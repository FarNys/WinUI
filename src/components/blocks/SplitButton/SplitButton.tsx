import { Menu } from '@base-ui/react/menu'
import { cn } from 'cn'
import { createContext, useContext, type ReactNode } from 'react'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { Button, type ButtonAccessibleName, type ButtonProps } from '@/components/primitives/Button'
import { ButtonMenuRoot } from '@/components/blocks/ButtonMenuRoot'
import { MenuBarContent, type MenuBarContentProps } from '@/components/blocks/MenuBar/MenuBarContent'

type SplitButtonAppearance = Pick<ButtonProps, 'size' | 'variant' | 'disabled'>

const SplitButtonContext = createContext<SplitButtonAppearance>({})

export type SplitButtonRootProps = Omit<Menu.Root.Props, 'children'> & SplitButtonAppearance & {
  children?: ReactNode
  className?: string
}

export type SplitButtonPrimaryProps = Omit<ButtonProps, 'size' | 'variant' | 'icon'>
export type SplitButtonTriggerProps = Omit<SplitButtonPrimaryProps, 'children' | 'startIcon' | 'endIcon' | 'type'> & ButtonAccessibleName

export function SplitButtonRoot({ size, variant, disabled, children, className, ...props }: SplitButtonRootProps) {
  return (
    <ButtonMenuRoot {...props} disabled={disabled}>
      <SplitButtonContext value={{ size, variant, disabled }}>
        <div className={cn('inline-flex max-w-full items-stretch align-middle', className)}>{children}</div>
      </SplitButtonContext>
    </ButtonMenuRoot>
  )
}

export function SplitButtonPrimary({ disabled, className, ...props }: SplitButtonPrimaryProps) {
  const appearance = useContext(SplitButtonContext)

  return (
    <Button
      {...appearance}
      {...props}
      disabled={appearance.disabled || disabled}
      className={cn('min-w-0 rounded-e-none focus-visible:z-10', className)}
    />
  )
}

export function SplitButtonTrigger({ disabled, id, className, ...props }: SplitButtonTriggerProps) {
  const { size, variant, disabled: rootDisabled } = useContext(SplitButtonContext)

  return (
    <Menu.Trigger
      id={id}
      disabled={rootDisabled || disabled}
      render={
        <Button
          {...props}
          size={size}
          variant={variant}
          icon={<ChevronDownIcon />}
          className={cn(
            '-ms-px self-stretch rounded-s-none data-[icon-only]:h-auto focus-visible:z-10',
            'after:pointer-events-none after:absolute after:inset-y-1 after:-start-px after:w-px after:bg-DividerStrokeColorDefault',
            variant === 'accent' && 'enabled:after:bg-ControlStrokeColorOnAccentTertiary',
            className,
          )}
        />
      }
    />
  )
}

export function SplitButtonContent({ align = 'end', ...props }: MenuBarContentProps) {
  return <MenuBarContent {...props} align={align} />
}
