import { useState } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { PricingCard, type PricingCardProps } from '@/components/patterns/PricingCard'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { lifetimePlan, pricingExample, pricingSources, storagePlans, subscriptionPlans } from './pricingCardsPageData'

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0 })

type PreviewPlan = Omit<PricingCardProps, 'actions' | 'headingAs' | 'variant' | 'className'>

function PricingPreview({ plans, variant = 'standard' }: {
  plans: readonly PreviewPlan[]
  variant?: PricingCardProps['variant']
}) {
  const [selected, setSelected] = useState<string>()

  return (
    <>
      <ul className={variant === 'standard' ? 'grid gap-4 @2xl:grid-cols-3' : 'grid gap-3'}>
        {plans.map((plan) => {
          const isSelected = selected === plan.name

          return (
            <li key={plan.name} className="min-w-0">
              <PricingCard
                {...plan}
                headingAs="h3"
                variant={variant}
                actions={(
                  <Button
                    className="w-full"
                    variant={plan.highlight || variant === 'horizontal' ? 'accent' : 'standard'}
                    size={variant === 'compact' ? 'medium' : 'large'}
                    startIcon={isSelected ? <CheckIcon /> : undefined}
                    aria-label={isSelected ? `Selected ${plan.name}` : undefined}
                    onClick={() => setSelected(plan.name)}
                  >
                    {isSelected ? 'Selected' : `Choose ${plan.name}`}
                  </Button>
                )}
              />
            </li>
          )
        })}
      </ul>
      <p className="sr-only" role="status">{selected && `${selected} selected in this example.`}</p>
    </>
  )
}

function PlanComparison() {
  const [annual, setAnnual] = useState(false)
  const plans = subscriptionPlans.map(({ monthlyPrice, annualPrice, ...plan }) => ({
    ...plan,
    price: dollars.format(annual ? annualPrice / 12 : monthlyPrice),
    period: monthlyPrice ? 'month' : undefined,
    billingNote: monthlyPrice === 0 ? 'Free forever' : annual ? `${dollars.format(annualPrice)} billed yearly` : 'Billed monthly',
  }))

  return (
    <section aria-labelledby="plan-comparison" className="@container space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="plan-comparison" className="typography-subtitle">Compare subscription plans</h2>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <ToggleSwitch checked={annual} onCheckedChange={setAnnual} offLabel={null} onLabel={null}>
            Annual billing
          </ToggleSwitch>
          <Badge color="success" variant="tint" size="xsmall">Save 20%</Badge>
        </div>
      </div>
      <PricingPreview key={annual ? 'annual' : 'monthly'} plans={plans} />
    </section>
  )
}

export function PricingCardsPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Pricing Cards"
        description="Compare subscription tiers, present a one-time purchase, or list plans in a compact space."
        sources={pricingSources}
      />
      <PlanComparison />
      <section aria-labelledby="one-time-purchase" className="space-y-4">
        <h2 id="one-time-purchase" className="typography-subtitle">One-time purchase</h2>
        <PricingPreview plans={[lifetimePlan]} variant="horizontal" />
      </section>
      <section aria-labelledby="compact-plan-list" className="space-y-4">
        <h2 id="compact-plan-list" className="typography-subtitle">Compact plan list</h2>
        <PricingPreview plans={storagePlans} variant="compact" />
      </section>
      <GalleryExample>{pricingExample}</GalleryExample>
    </div>
  )
}
