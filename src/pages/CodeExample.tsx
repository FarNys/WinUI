import { cn } from 'cn'
import { ScrollView } from '@/components/primitives/ScrollView'

export function CodeExample({ children, className, preClassName, label = 'React example' }: {
  children: string
  className?: string
  preClassName?: string
  label?: string
}) {
  return (
    <ScrollView orientation="horizontal" aria-label={label} className={cn('rounded-sm bg-SolidBackgroundFillColorBase', className)}>
      <pre className={cn('p-3 text-xs/5', preClassName)}><code>{children}</code></pre>
    </ScrollView>
  )
}
