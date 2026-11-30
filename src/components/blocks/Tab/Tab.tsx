import { Tabs } from '@base-ui/react/tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { MotionConfigContext } from 'motion/react'
import { createContext, useContext, useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { ScrollView } from '@/components/primitives/ScrollView'

type TabValue = string | number
const TabPanelAnimationContext = createContext<'none' | 'enter' | 'slide'>('none')

export type TabRootProps<Value extends TabValue = TabValue> = Omit<
  Tabs.Root.Props,
  'className' | 'render' | 'value' | 'defaultValue' | 'onValueChange'
> & {
  className?: string
  /** Slide between panels. Wrap them in Tab.Panels to animate both panels together. */
  animatePanels?: boolean
  value?: NoInfer<Value> | null
  defaultValue?: NoInfer<Value> | null
  onValueChange?: (value: Value | null, details: Tabs.Root.ChangeEventDetails) => void
}

export type TabListProps = Omit<Tabs.List.Props, 'className' | 'render'> & {
  className?: string
}

const itemStyles = cva(
  [
    'group/item flex min-w-0 shrink-0 items-center justify-center gap-2 rounded-sm px-3 py-1 text-TextFillColorPrimary',
    'data-[orientation=vertical]:justify-start data-[orientation=vertical]:ps-4 data-[orientation=vertical]:text-start',
    'bg-(--tab-item-fill) [--tab-item-fill:var(--color-SubtleFillColorTransparent)]',
    'data-[orientation=vertical]:data-active:[--tab-item-fill:var(--color-SubtleFillColorSecondary)]',
    '[&:not([data-disabled]):is(:hover,[data-preview-state=hover])]:[--tab-item-fill:var(--color-SubtleFillColorSecondary)]',
    '[&:not([data-disabled]):is(:active,[data-preview-state=pressed])]:[--tab-item-fill:var(--color-SubtleFillColorTertiary)]',
    '[&[data-orientation=vertical][data-active]:not([data-disabled]):is(:hover,[data-preview-state=hover])]:[--tab-item-fill:var(--color-SubtleFillColorTertiary)]',
    'data-disabled:text-TextFillColorDisabled',
    '[&:is(:focus-visible,[data-preview-state=focus])]:outline-2 outline-offset-[-2px] outline-FocusStrokeColorOuter',
  ],
  {
    variants: {
      size: {
        xsmall: 'min-h-control-xsmall typography-caption',
        small: 'min-h-control-small typography-body',
        medium: 'min-h-control-medium typography-body',
        large: 'min-h-control-large typography-body',
      },
    },
    defaultVariants: { size: 'medium' },
  },
)

export type TabItemProps = Omit<Tabs.Tab.Props, 'className' | 'render' | 'nativeButton' | 'value'> &
  VariantProps<typeof itemStyles> & {
    className?: string
    value: TabValue
    startIcon?: ReactNode
    'data-preview-state'?: 'hover' | 'pressed' | 'focus'
  }

export type TabPanelProps = Omit<Tabs.Panel.Props, 'className' | 'render' | 'value'> & {
  className?: string
  value: TabValue
}

export type TabPanelsProps = ComponentPropsWithRef<'div'>

const slideOffsets = {
  left: '[--tab-panel-enter:calc(-1*var(--tab-slide-distance))_0] [--tab-panel-exit:var(--tab-slide-distance)_0]',
  right: '[--tab-panel-enter:var(--tab-slide-distance)_0] [--tab-panel-exit:calc(-1*var(--tab-slide-distance))_0]',
  up: '[--tab-panel-enter:0_calc(-1*var(--tab-slide-distance))] [--tab-panel-exit:0_var(--tab-slide-distance)]',
  down: '[--tab-panel-enter:0_var(--tab-slide-distance)] [--tab-panel-exit:0_calc(-1*var(--tab-slide-distance))]',
}

export function TabRoot<Value extends TabValue = TabValue>({ className, animatePanels = false, ...props }: TabRootProps<Value>) {
  const { reducedMotion } = useContext(MotionConfigContext)

  return (
    <TabPanelAnimationContext.Provider value={animatePanels && reducedMotion !== 'always' ? 'enter' : 'none'}>
      <Tabs.Root
        {...props}
        className={cn('flex min-w-0 flex-col gap-3 data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start', className)}
      />
    </TabPanelAnimationContext.Provider>
  )
}

export function TabList({ className, children, activateOnFocus = true, ...props }: TabListProps) {
  return (
    <Tabs.List
      {...props}
      activateOnFocus={activateOnFocus}
      render={(listProps, { orientation }) => orientation === 'horizontal' ? (
        <ScrollView orientation="horizontal" tabIndex={-1} className="max-w-full">
          <div {...listProps} />
        </ScrollView>
      ) : <div {...listProps} />}
      className={cn(
        'group relative flex max-w-full gap-1',
        'data-[orientation=horizontal]:items-center',
        'data-[orientation=vertical]:max-w-1/2 data-[orientation=vertical]:flex-col',
        className,
      )}
    >
      {children}
      <Tabs.Indicator
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute rounded-full bg-AccentFillColorDefault group-has-[[data-active][data-disabled]]:bg-AccentFillColorDisabled',
          'motion-safe:transition-[left,top] motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]',
          'data-[orientation=horizontal]:left-[calc(var(--active-tab-left)+var(--active-tab-width)/2)] data-[orientation=horizontal]:top-[calc(var(--active-tab-top)+var(--active-tab-height)-3px)] data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-4 data-[orientation=horizontal]:-translate-x-1/2',
          'data-[orientation=vertical]:start-0 data-[orientation=vertical]:top-[calc(var(--active-tab-top)+var(--active-tab-height)/2)] data-[orientation=vertical]:h-4 data-[orientation=vertical]:w-[3px] data-[orientation=vertical]:-translate-y-1/2',
          'forced-colors:[forced-color-adjust:none] forced-colors:bg-SystemColorHighlightColor forced-colors:group-has-[[data-active][data-disabled]]:bg-SystemColorGrayTextColor',
        )}
      />
    </Tabs.List>
  )
}

export function TabItem({ children, className, size, startIcon, ...props }: TabItemProps) {
  return (
    <Tabs.Tab {...props} className={cn(itemStyles({ size: size ?? undefined }), className)}>
      {startIcon != null && <span aria-hidden="true" className="inline-flex size-4 shrink-0 [&>*]:size-full">{startIcon}</span>}
      {children != null && <span className="min-w-0 wrap-anywhere group-data-[orientation=horizontal]/item:whitespace-nowrap">{children}</span>}
    </Tabs.Tab>
  )
}

export function TabPanels({ className, ...props }: TabPanelsProps) {
  const animated = useContext(TabPanelAnimationContext) !== 'none'

  return (
    <TabPanelAnimationContext.Provider value={animated ? 'slide' : 'none'}>
      <div {...props} className={cn('min-w-0 flex-1', animated && 'relative overflow-clip', className)} />
    </TabPanelAnimationContext.Provider>
  )
}

function TabPanelSurface({ panelState, className, inert, ...props }: TabPanelsProps & { panelState: Tabs.Panel.State }) {
  const animation = useContext(TabPanelAnimationContext)
  const { tabActivationDirection, transitionStatus } = panelState
  const exiting = Boolean(inert && transitionStatus === 'ending')
  const [exitDirection, setExitDirection] = useState<typeof tabActivationDirection | null>(null)
  // Later selections can change Base UI's direction while this panel is still exiting.
  const nextExitDirection = exiting ? exitDirection ?? tabActivationDirection : null
  if (nextExitDirection !== exitDirection) {
    setExitDirection(nextExitDirection)
  }
  const direction = nextExitDirection ?? tabActivationDirection
  const canSlide = animation !== 'none' && direction !== 'none'

  return (
    <div
      {...props}
      inert={inert}
      data-exiting={exiting ? '' : undefined}
      className={cn(
        'min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-FocusStrokeColorOuter',
        animation === 'slide' && 'focus-visible:-outline-offset-2',
        canSlide && [
          slideOffsets[direction],
          '[--tab-slide-distance:1.5rem]',
          'motion-safe:transition-[translate,opacity] motion-safe:duration-[250ms] motion-safe:ease-[cubic-bezier(0,0,0,1)]',
          'motion-safe:data-starting-style:[translate:var(--tab-panel-enter)] motion-safe:data-starting-style:opacity-0',
        ],
        exiting && (canSlide && animation === 'slide'
          ? 'data-exiting:absolute data-exiting:inset-0 motion-reduce:data-exiting:hidden motion-safe:data-exiting:[translate:var(--tab-panel-exit)] motion-safe:data-exiting:opacity-0'
          : 'data-exiting:hidden'),
        className,
      )}
    />
  )
}

export function TabPanel(props: TabPanelProps) {
  return (
    <Tabs.Panel
      {...props}
      render={(panelProps, panelState) => <TabPanelSurface {...panelProps} panelState={panelState} />}
    />
  )
}

