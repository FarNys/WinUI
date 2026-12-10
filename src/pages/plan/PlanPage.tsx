import { useEffect, useState } from 'react'
import { Plan, type PlanStep } from '@/components/patterns/Plan'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { livePlan, planExample, planSamples, planSources } from './planPageData'

function LivePlanExample() {
  const [run, setRun] = useState<{ completed: number } | null>(null)
  const [open, setOpen] = useState(true)
  const total = livePlan.steps.length
  const isRunning = run !== null && run.completed < total

  useEffect(() => {
    if (!run || run.completed >= total) return

    const timer = window.setTimeout(() => {
      setRun((current) => current === run ? { completed: run.completed + 1 } : current)
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [run, total])

  const steps = livePlan.steps.map((step, index): PlanStep => {
    if (!run) return { ...step, status: 'pending' }
    if (index < run.completed) return { ...step, status: 'done' }
    return { ...step, status: index === run.completed ? 'running' : 'pending' }
  })

  return (
    <section aria-labelledby="plan-live" className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="plan-live" className="typography-subtitle">Live progress</h2>
        <Button size="small" variant="accent" onClick={() => {
          setOpen(true)
          setRun({ completed: 0 })
        }}>
          {isRunning ? 'Restart plan' : run === null ? 'Run plan' : 'Replay plan'}
        </Button>
      </div>
      <Plan title={livePlan.title} open={open} onOpenChange={setOpen} steps={steps} />
    </section>
  )
}

export function PlanPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Plan"
        description="Show the steps an assistant will take and track their progress. Expand the plan to see which steps are done, in progress, or pending."
        sources={planSources}
      />

      <div className="grid items-start gap-6 @min-[46rem]:grid-cols-2">
        <LivePlanExample />
        <div className="min-w-0 space-y-6">
          {planSamples.map(({ label, plan }, index) => (
            <section key={label} aria-labelledby={`plan-example-${index}`} className="space-y-3">
              <h2 id={`plan-example-${index}`} className="flex min-h-control-small items-center typography-subtitle">{label}</h2>
              <Plan {...plan} />
            </section>
          ))}
        </div>
      </div>

      <GalleryExample>{planExample}</GalleryExample>
    </div>
  )
}
