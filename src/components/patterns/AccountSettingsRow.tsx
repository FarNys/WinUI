import type { ReactNode } from 'react'

type AccountSettingsRowProps = {
  label: string
  description?: string
  labelId?: string
  descriptionId?: string
  icon?: ReactNode
  children?: ReactNode
}

export function AccountSettingsRow({ label, description, labelId, descriptionId, icon, children }: AccountSettingsRowProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-4 py-3 forced-colors:border-current">
      <div className="flex min-w-0 flex-auto items-center gap-3">
        {icon && <span aria-hidden="true" className="shrink-0">{icon}</span>}
        <div className="min-w-0 wrap-anywhere">
          <p id={labelId} className="typography-body-strong">{label}</p>
          {description && <p id={descriptionId} className="mt-1 typography-caption text-TextFillColorSecondary">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  )
}
