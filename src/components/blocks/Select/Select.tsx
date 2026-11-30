import { Select as BaseSelect } from '@base-ui/react/select'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { createContext, useContext, type ComponentPropsWithRef, type ReactNode } from 'react'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { Button, type ButtonProps } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { inputControlSizes } from '@/components/primitives/inputControlStyles'

type SelectSize = keyof typeof inputControlSizes

const SelectSizeContext = createContext<SelectSize>('medium')

const itemStyles = cva([
  'relative flex min-w-0 cursor-default items-center rounded-sm px-3 py-0.5 text-start text-TextFillColorPrimary outline-none',
  'data-selected:bg-SubtleFillColorSecondary data-highlighted:bg-SubtleFillColorSecondary',
  '[&:not([data-disabled]):active]:bg-SubtleFillColorTertiary [&:not([data-disabled]):active]:text-TextFillColorSecondary',
  'data-disabled:text-TextFillColorDisabled forced-colors:data-disabled:text-SystemColorGrayTextColor',
  'before:pointer-events-none before:absolute before:start-0 before:h-1/2 before:w-[3px] before:rounded-full',
  'data-selected:before:bg-AccentFillColorDefault data-selected:data-disabled:before:bg-AccentFillColorDisabled',
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
  'forced-colors:focus-visible:outline-SystemColorHighlightColor forced-colors:data-selected:before:forced-color-adjust-none',
  'forced-colors:data-selected:before:bg-SystemColorHighlightColor forced-colors:data-selected:data-disabled:before:bg-SystemColorGrayTextColor',
], { variants: { size: inputControlSizes } })

const popupTransition = {
  scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
} satisfies HTMLMotionProps<'div'>['transition']

export type SelectRootProps<Value> = Omit<BaseSelect.Root.Props<Value>, 'multiple'> & {
  size?: SelectSize
}

export function SelectRoot<Value>({ size = 'medium', modal = false, children, ...props }: SelectRootProps<Value>) {
  return (
    <SelectSizeContext.Provider value={size}>
      <BaseSelect.Root {...props} modal={modal}>
        {children}
      </BaseSelect.Root>
    </SelectSizeContext.Provider>
  )
}

export function SelectLabel({ className, ...props }: Omit<ComponentPropsWithRef<typeof BaseSelect.Label>, 'className'> & {
  className?: string
}) {
  return <BaseSelect.Label {...props} className={cn('mb-2 typography-body', className)} />
}

export type SelectTriggerProps = Omit<ComponentPropsWithRef<typeof BaseSelect.Trigger>,
  'children' | 'className' | 'nativeButton' | 'placeholder' | 'render' | 'type'
> & Pick<ButtonProps, 'data-preview-state'> & {
  className?: string
  placeholder?: ReactNode
}

export function SelectTrigger({ className, placeholder, ...props }: SelectTriggerProps) {
  const size = useContext(SelectSizeContext)

  return (
    <BaseSelect.Trigger
      {...props}
      render={
        <Button
          size={size}
          className={cn('w-full justify-between text-start enabled:data-placeholder:text-TextFillColorSecondary', className)}
          endIcon={<ChevronDownIcon />}
        />
      }
    >
      <BaseSelect.Value placeholder={placeholder} className="min-w-0 truncate" />
    </BaseSelect.Trigger>
  )
}

export type SelectContentProps = Omit<ComponentPropsWithRef<typeof BaseSelect.Popup>, 'className' | 'render'> &
  Pick<BaseSelect.Positioner.Props, 'align' | 'side' | 'sideOffset'> & {
    className?: string
    container?: BaseSelect.Portal.Props['container']
  }

export function SelectContent({ align = 'start', side, sideOffset = 4, className, container, children, onScroll, ...props }: SelectContentProps) {
  const reduceMotion = useReducedMotion()

  return (
    <BaseSelect.Portal container={container}>
      <BaseSelect.Positioner
        align={align}
        side={side}
        sideOffset={sideOffset}
        alignItemWithTrigger={false}
        className="z-50 w-max min-w-[min(var(--anchor-width),var(--available-width))] max-w-(--available-width) data-closed:pointer-events-none"
      >
        <BaseSelect.Popup
          {...props}
          className={cn(
            'flex max-h-[min(16rem,var(--available-height))] origin-(--transform-origin) flex-col',
            'rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault p-1 shadow-lg outline-none',
            'forced-colors:border-SystemColorButtonTextColor',
            className,
          )}
          render={(popupProps, { open }) => (
            <motion.div
              {...popupProps as HTMLMotionProps<'div'>}
              initial={!reduceMotion && open ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: open ? 1 : 0, scale: open || reduceMotion ? 1 : 0.96 }}
              transition={reduceMotion ? { duration: 0 } : popupTransition}
            />
          )}
        >
          <BaseSelect.List onScroll={onScroll} render={<ScrollView tabIndex={-1} viewportClassName="overscroll-contain" />}>
            {children}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}

export type SelectItemProps<Value> = Omit<ComponentPropsWithRef<typeof BaseSelect.Item>, 'className' | 'render' | 'value'> & {
  className?: string
  value: Value
}

export function SelectItem<Value>({ children, className, ...props }: SelectItemProps<Value>) {
  const size = useContext(SelectSizeContext)

  return (
    <BaseSelect.Item {...props} className={cn(itemStyles({ size }), className)}>
      <BaseSelect.ItemText className="min-w-0 truncate">{children}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}
