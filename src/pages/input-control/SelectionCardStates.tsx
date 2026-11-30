import type { ReactNode } from 'react'
import type { InputControlStyleProps } from '@/components/primitives/inputControlStyles'
import type { InputComparisonVariant } from '@/pages/input-control/InputControlComparisons'

const states = [
  { label: 'Rest' },
  { label: 'Hover', preview: 'hover' },
  { label: 'Pressed', preview: 'pressed' },
  { label: 'Focus', preview: 'focus' },
  { label: 'Disabled', disabled: true },
] satisfies ReadonlyArray<{
  label: string
  preview?: InputControlStyleProps['data-preview-state']
  disabled?: boolean
}>

type SelectionCardStatesProps<Value> = {
  variants: readonly InputComparisonVariant<Value>[]
  renderCard: (props: Pick<InputControlStyleProps, 'data-preview-state'> & {
    children: string
    disabled?: boolean
  }, value: Value) => ReactNode
}

export function SelectionCardStates<Value>({ variants, renderCard }: SelectionCardStatesProps<Value>) {
  return (
    <section aria-labelledby="card-states-title">
      <h2 id="card-states-title" className="mb-3 typography-subtitle">States</h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-3">
        {states.map(({ label, preview, disabled }) => (
          <li key={label} className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-2">
            <h3 className="mb-2 px-1 typography-caption text-TextFillColorSecondary">{label}</h3>
            <div className="grid gap-2" inert>
              {variants.map(({ label: variant, value }) => (
                <div key={variant}>
                  {renderCard({ children: variant, 'data-preview-state': preview, disabled }, value)}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
