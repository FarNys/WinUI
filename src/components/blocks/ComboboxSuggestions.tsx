import { Combobox } from '@base-ui/react/combobox'
import { cn } from 'cn'
import type { ReactNode, Ref } from 'react'
import { PopupMotion, optionPopupStyles } from '@/components/blocks/PopupMotion'
import { ScrollView } from '@/components/primitives/ScrollView'

export const suggestionItemStyles = 'flex min-h-control-medium min-w-0 cursor-default items-center rounded-sm px-3 py-1 typography-body text-TextFillColorPrimary outline-none data-highlighted:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-SystemColorHighlightColor'

export function ComboboxSuggestions({ children, className, positionerRef, onExitComplete }: {
  children: ReactNode
  className?: string
  positionerRef?: Ref<HTMLDivElement>
  onExitComplete?: () => void
}) {
  return (
    <Combobox.Portal>
      <Combobox.Positioner ref={positionerRef} sideOffset={4} align="start" className="z-50 w-[min(var(--anchor-width),var(--available-width))] data-closed:pointer-events-none">
        <Combobox.Popup
          className={cn(optionPopupStyles, className)}
          render={(elementProps, { open }) => (
            <PopupMotion elementProps={{ ...elementProps, inert: !open }} open={open} onExitComplete={onExitComplete} />
          )}
        >
          <ScrollView
            orientation="vertical"
            tabIndex={-1}
            viewportClassName="overscroll-contain"
            onMouseDown={(event) => {
              // Keep focus on the combobox input if the pointer lands between options.
              const { currentTarget, target } = event
              if (target === currentTarget || target === currentTarget.firstElementChild) event.preventDefault()
            }}
          >
            {children}
          </ScrollView>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  )
}
