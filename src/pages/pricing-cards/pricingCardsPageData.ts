import type { PricingCardProps } from '@/components/patterns/PricingCard'

export type PricingPlan = Pick<PricingCardProps, 'name' | 'description' | 'features' | 'highlight'> & {
  monthlyPrice: number
  annualPrice: number
}

export const subscriptionPlans: readonly PricingPlan[] = [
  {
    name: 'Starter',
    description: 'For personal projects.',
    monthlyPrice: 0,
    annualPrice: 0,
    features: ['3 active projects', '1 GB of storage', 'Community support'],
  },
  {
    name: 'Pro',
    description: 'For freelancers and small teams.',
    monthlyPrice: 15,
    annualPrice: 144,
    features: ['Unlimited projects', '100 GB of storage', 'Priority support'],
    highlight: 'Recommended',
  },
  {
    name: 'Business',
    description: 'For teams that need more control.',
    monthlyPrice: 30,
    annualPrice: 288,
    features: ['Everything in Pro', '1 TB of shared storage', 'Admin roles and audit logs'],
  },
]

export const lifetimePlan = {
  name: 'Lifetime',
  description: 'A perpetual license for one person on up to three devices.',
  price: '$49',
  billingNote: 'One-time payment',
  features: ['All desktop features', 'Offline access', 'One year of updates'],
} satisfies PricingCardProps

export const storagePlans = [
  { name: '100 GB', description: 'Extra space for files and photos.', price: '$2', period: 'month' },
  { name: '1 TB', description: 'Room for device backups and shared files.', price: '$8', period: 'month' },
] satisfies readonly PricingCardProps[]

export const pricingSources = [
  { label: 'Fluent layout guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/layout/responsive-design' },
]

export const pricingExample = `import { PricingCard } from '@/components/patterns/PricingCard'
import { Button } from '@/components/primitives/Button'

export function ProPlan({ onChoose }: { onChoose: () => void }) {
  return (
    <PricingCard
      name="Pro"
      description="For freelancers and small teams."
      price="$12"
      period="month"
      billingNote="$144 billed yearly"
      features={['Unlimited projects', '100 GB of storage', 'Priority support']}
      highlight="Recommended"
      actions={
        <Button className="w-full" variant="accent" onClick={onChoose}>
          Choose Pro
        </Button>
      }
    />
  )
}`
