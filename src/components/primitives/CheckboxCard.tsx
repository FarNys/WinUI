import { SelectionCard, type CheckboxCardProps } from '@/components/primitives/SelectionCard'

export type { CheckboxCardProps }

export function CheckboxCard(props: CheckboxCardProps) {
  return <SelectionCard {...props} control="checkbox" />
}
