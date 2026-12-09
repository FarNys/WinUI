import { motion, useReducedMotion } from 'motion/react'
import { useId, useRef, type ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { EmptyState } from '@/components/patterns/EmptyState'
import { Button } from '@/components/primitives/Button'

export type ShoppingCartItem = {
  id: string
  name: string
  detail?: string
  image?: { src: string; alt: string }
  unitPriceCents: number
  quantity: number
}

export type ShoppingCartProps = {
  items: readonly ShoppingCartItem[]
  formatPrice: (cents: number) => string
  onQuantityChange: (id: string, quantity: number) => void
  onRemove: (id: string) => void
  onCheckout: () => void
  headingAs?: 'h2' | 'h3'
  emptyAction?: ReactNode
}

export function ShoppingCart({
  items, formatPrice, onQuantityChange, onRemove, onCheckout, headingAs: Heading = 'h2', emptyAction,
}: ShoppingCartProps) {
  const ItemHeading = Heading === 'h2' ? 'h3' : 'h4'
  const itemsTitleId = useId()
  const summaryTitleId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const reduceMotion = useReducedMotion()
  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.unitPriceCents * item.quantity, 0)
  const itemCount = `${count} ${count === 1 ? 'item' : 'items'}`

  function removeItem(item: ShoppingCartItem, index: number) {
    const removeButtons = listRef.current?.querySelectorAll<HTMLButtonElement>('[data-cart-remove]')
    const nextFocus = removeButtons?.[index + 1] ?? removeButtons?.[index - 1] ?? headingRef.current
    nextFocus?.focus()
    onRemove(item.id)
  }

  return (
    <div className="@container min-w-0">
      <div className="grid items-start gap-4 @min-[40rem]:grid-cols-[minmax(0,1fr)_16rem] @min-[52rem]:grid-cols-[minmax(0,1fr)_18rem]">
        <Card role="region" aria-labelledby={itemsTitleId}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-4 py-4 @min-[28rem]:px-5">
            <Heading id={itemsTitleId} ref={headingRef} tabIndex={-1} className="typography-subtitle">Cart items</Heading>
            <span className="typography-body tabular-nums text-TextFillColorSecondary">{itemCount}</span>
          </div>
          {items.length > 0 ? (
            <ul ref={listRef} role="list" className="divide-y divide-DividerStrokeColorDefault border-t border-DividerStrokeColorDefault">
              {items.map((item, index) => {
                const atMinimum = item.quantity <= 1

                return (
                  <li key={item.id} className="flex items-start gap-3 p-4 @min-[28rem]:gap-4 @min-[28rem]:p-5">
                    {item.image && (
                      <img
                        src={item.image.src}
                        alt={item.image.alt}
                        className="size-14 shrink-0 rounded-sm border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase object-cover @min-[28rem]:size-20"
                      />
                    )}
                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3">
                        <div className="min-w-0 space-y-1 wrap-anywhere">
                          <ItemHeading className="typography-body-strong">{item.name}</ItemHeading>
                          <p className="typography-caption tabular-nums text-TextFillColorSecondary">
                            {item.detail && `${item.detail} · `}{formatPrice(item.unitPriceCents)} each
                          </p>
                        </div>
                        <span className="typography-body-strong tabular-nums">
                          <span className="sr-only">Item total </span>
                          {formatPrice(item.unitPriceCents * item.quantity)}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                        <div role="group" aria-label={`Quantity for ${item.name}`} className="inline-flex items-center gap-1">
                          <Button
                            size="small"
                            icon={<span className="text-base/4">−</span>}
                            aria-label={`Decrease quantity for ${item.name}`}
                            aria-disabled={atMinimum}
                            className="aria-disabled:pointer-events-none aria-disabled:[--button-fill:var(--color-ControlFillColorDisabled)] aria-disabled:[--button-text:var(--color-TextFillColorDisabled)]"
                            onClick={() => {
                              if (!atMinimum) onQuantityChange(item.id, item.quantity - 1)
                            }}
                          />
                          <span className="min-w-6 text-center typography-body tabular-nums">{item.quantity}</span>
                          <Button
                            size="small"
                            icon={<span className="text-base/4">+</span>}
                            aria-label={`Increase quantity for ${item.name}`}
                            onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                          />
                        </div>
                        <Button
                          size="small"
                          variant="subtle"
                          icon={<DismissIcon />}
                          aria-label={`Remove ${item.name}`}
                          title={`Remove ${item.name}`}
                          data-cart-remove
                          onClick={() => removeItem(item, index)}
                        />
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <EmptyState
              as={ItemHeading}
              title="Your cart is empty"
              description="Items you add will appear here."
              actions={emptyAction}
              className="border-t border-DividerStrokeColorDefault"
            />
          )}
        </Card>

        <Card role="region" aria-labelledby={summaryTitleId}>
          <Card.Title as={Heading} id={summaryTitleId} className="px-5 pt-4 pb-0 typography-subtitle">Order summary</Card.Title>
          <Card.Content className="space-y-4 px-5 pt-4 pb-5">
            <div className="space-y-2 border-t border-DividerStrokeColorDefault pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="typography-body-strong">Subtotal</span>
                <output aria-atomic="true" className="typography-body-large-strong tabular-nums">
                  <span className="sr-only">{itemCount}. Subtotal </span>
                  <motion.span
                    key={subtotal}
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.083, ease: 'linear' }}
                  >
                    {formatPrice(subtotal)}
                  </motion.span>
                </output>
              </div>
              <p className="typography-caption text-TextFillColorSecondary">Shipping and taxes are calculated at checkout.</p>
            </div>
            <Button size="large" variant="accent" className="w-full" disabled={items.length === 0} onClick={onCheckout}>
              Continue to checkout
            </Button>
          </Card.Content>
        </Card>
      </div>
    </div>
  )
}
