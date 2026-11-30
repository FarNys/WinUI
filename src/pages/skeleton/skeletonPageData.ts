import type { SkeletonAnimation, SkeletonVariant } from '@/components/primitives/Skeleton'

export const skeletonShapes: readonly { label: string; variant: SkeletonVariant; className?: string }[] = [
  { label: 'Text', variant: 'text', className: 'max-w-24' },
  { label: 'Rectangle', variant: 'rectangle', className: 'h-control-large max-w-24' },
  { label: 'Circle', variant: 'circle' },
]

export const skeletonAnimations = [
  { label: 'Wave', value: 'wave' },
  { label: 'Pulse', value: 'pulse' },
  { label: 'None', value: 'none' },
] as const satisfies readonly { label: string; value: SkeletonAnimation }[]

export const skeletonSource = 'https://fluent2.microsoft.design/components/web/react/core/skeleton/usage'

export const skeletonExample = `import { Skeleton } from '@/components/primitives/Skeleton'

function ProfilePreview({ loading }: { loading: boolean }) {
  return (
    <>
      <p role="status" className="sr-only">
        {loading ? 'Loading profile…' : 'Profile loaded.'}
      </p>
      <div aria-busy={loading} className="flex items-center gap-3">
        {loading ? (
          <>
            <Skeleton variant="circle" />
            <div className="min-w-0 flex-1 space-y-1">
              <Skeleton className="max-w-32" />
              <Skeleton className="max-w-24" />
            </div>
          </>
        ) : (
          <>
            <span aria-hidden="true" className="grid size-control-large shrink-0 place-items-center rounded-full bg-ControlAltFillColorQuarternary">MC</span>
            <div className="min-w-0 wrap-anywhere">
              <p className="typography-body-strong">Maya Chen</p>
              <p className="typography-body">Product designer</p>
            </div>
          </>
        )}
      </div>
    </>
  )
}`
