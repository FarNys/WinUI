import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { createContext, useContext, useId, type ComponentPropsWithRef, type RefAttributes } from 'react'

const TooltipDescriptionContext = createContext<string | undefined>(undefined)

export function TooltipRoot<Payload>({ children, disabled, ...props }: BaseTooltip.Root.Props<Payload>) {
  const id = useId()

  return (
    <TooltipDescriptionContext.Provider value={disabled ? undefined : id}>
      <BaseTooltip.Root {...props} disabled={disabled}>{children}</BaseTooltip.Root>
    </TooltipDescriptionContext.Provider>
  )
}

export function TooltipTrigger<Payload>({
  disabled, 'aria-describedby': describedBy, ...props
}: BaseTooltip.Trigger.Props<Payload> & RefAttributes<HTMLElement>) {
  const id = useContext(TooltipDescriptionContext)
  const description = disabled || !id ? describedBy : [describedBy, id].filter(Boolean).join(' ')

  return <BaseTooltip.Trigger {...props} disabled={disabled} aria-describedby={description} />
}

const contentStyles = cva([
  'w-max max-w-[min(16rem,var(--available-width))] rounded-sm border border-SurfaceStrokeColorFlyout',
  'bg-AcrylicBackgroundFillColorDefault px-2 py-1 typography-caption wrap-anywhere text-TextFillColorPrimary shadow-md',
  'outline-none data-closed:pointer-events-none forced-colors:border-SystemColorWindowTextColor',
])

export type TooltipContentProps = Omit<ComponentPropsWithRef<typeof BaseTooltip.Popup>, 'className' | 'render' | 'id' | 'role'> &
  Pick<BaseTooltip.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'> & {
    className?: string
    container?: BaseTooltip.Portal.Props['container']
  }

export function TooltipContent({
  align = 'center', alignOffset, side = 'top', sideOffset = 4, container, className, ...props
}: TooltipContentProps) {
  const id = useContext(TooltipDescriptionContext)
  const reduceMotion = useReducedMotion()

  // Keep the description available to assistive technology while the tooltip is closed.
  return (
    <BaseTooltip.Portal container={container} keepMounted>
      <BaseTooltip.Positioner align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset} className="z-50">
        <BaseTooltip.Popup
          {...props}
          id={id}
          role="tooltip"
          className={cn(contentStyles(), className)}
          render={(popupProps, { open, instant }) => (
            <motion.div
              {...popupProps as HTMLMotionProps<'div'>}
              initial={open && !reduceMotion && !instant ? { opacity: 0 } : false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ type: 'tween', duration: reduceMotion || instant ? 0 : 0.083, ease: 'linear' }}
            />
          )}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
}
