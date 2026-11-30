import { CodeExample } from '@/pages/CodeExample'
import { typographyExample, typographyStyles } from './typographyPageData'

export function TypographyPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">Typography</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Apply a WinUI text style to any heading, label, or paragraph.
        </p>
        <a className="mt-4 inline-block rounded-sm typography-body text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary" href="https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography#type-ramp">
          Windows typography guidance
        </a>
      </header>

      <section aria-labelledby="typography-scale">
        <h2 id="typography-scale" className="mb-4 typography-subtitle">Type scale</h2>
        <dl className="divide-y divide-DividerStrokeColorDefault rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
          {typographyStyles.map(({ label, className, size, lineHeight, weight, sample }) => (
            <div key={className} className="grid min-w-0 items-center gap-3 p-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
              <dt>
                <p className="typography-body-strong">{label}</p>
                <p className="typography-caption text-TextFillColorSecondary">{size} px / {lineHeight} px · {weight}</p>
                <code className="mt-1 block text-xs/4 wrap-anywhere text-TextFillColorSecondary">{className}</code>
              </dt>
              <dd className={`${className} wrap-anywhere`}>{sample}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="spacing-utilities">
        <h2 id="spacing-utilities" className="typography-subtitle">Spacing utilities</h2>
        <p className="mt-1 mb-4 typography-body text-TextFillColorSecondary">
          Tailwind’s spacing scale uses a 0.25 rem step. At the default root size, <code>gap-2</code> adds an 8 px gap, <code>mt-3</code> adds 12 px of top margin, and <code>p-4</code> adds 16 px of padding.
        </p>
        <CodeExample className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault" preClassName="p-4" label="Typography example">{typographyExample}</CodeExample>
      </section>
    </div>
  )
}
