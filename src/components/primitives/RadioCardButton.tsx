import { SelectionCard, type RadioCardButtonProps } from '@/components/primitives/SelectionCard'

export type { RadioCardButtonProps }

export function RadioCardButton(props: RadioCardButtonProps) {
  return <SelectionCard {...props} control="radio" />
}
