import { CheckIcon } from '../../components/icons/CheckIcon'
import { SelectorBar } from '../../components/winui/blocks/SelectorBar'
import {
  selectorBarExample,
  selectorBarLayouts,
  selectorBarSizes,
  selectorBarSources,
  selectorBarStates,
  selectorBarViews,
} from './selectorBarPageData'

const linkStyle = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'
const cardStyle = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'

export function SelectorBarPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">SelectorBar</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Switch between related views using a horizontal tab bar or a vertical list.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 typography-body">
          {selectorBarSources.map(({ label, href }) => (
            <a key={href} className={linkStyle} href={href}>{label}</a>
          ))}
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-2">
        {selectorBarLayouts.map(({ orientation, title, description }) => (
          <section key={orientation} aria-labelledby={`selector-bar-${orientation}`} className="min-w-0">
            <h2 id={`selector-bar-${orientation}`} className="typography-subtitle">{title}</h2>
            <p className="mt-1 mb-4 typography-body text-TextFillColorSecondary">{description}</p>
            <div className={`${cardStyle} p-3 sm:p-4`}>
              <SelectorBar.Root orientation={orientation} defaultValue="recent">
                <SelectorBar.List aria-label={`${title} file views`}>
                  {selectorBarViews.map(({ value, title, disabled }) => (
                    <SelectorBar.Item
                      key={value}
                      value={value}
                      disabled={disabled}
                      className={orientation === 'horizontal' ? 'max-sm:px-2' : undefined}
                      startIcon={orientation === 'vertical' && value === 'favorites' ? <CheckIcon /> : undefined}
                    >
                      {title}
                    </SelectorBar.Item>
                  ))}
                </SelectorBar.List>
                {selectorBarViews.map(({ value, title, description }) => (
                  <SelectorBar.Panel key={value} value={value} className="min-h-24 rounded-sm bg-SolidBackgroundFillColorBase p-3">
                    <h3 className="typography-body-strong">{title}</h3>
                    <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
                  </SelectorBar.Panel>
                ))}
              </SelectorBar.Root>
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="selector-bar-states">
        <h2 id="selector-bar-states" className="mb-4 typography-subtitle">States</h2>
        <ul className={`${cardStyle} grid gap-2 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-3`}>
          {selectorBarStates.map(({ label, preview, selected, disabled }) => (
            <li key={label} className="min-w-0 space-y-2 rounded-sm bg-SolidBackgroundFillColorBase p-3">
              <p className="typography-caption text-TextFillColorSecondary">{label}</p>
              <div inert>
                <SelectorBar.Root value={selected ? 'recent' : null}>
                  <SelectorBar.List>
                    <SelectorBar.Item value="recent" disabled={disabled} data-preview-state={preview}>Recent</SelectorBar.Item>
                  </SelectorBar.List>
                </SelectorBar.Root>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="selector-bar-sizes">
        <h2 id="selector-bar-sizes" className="mb-4 typography-subtitle">Sizes</h2>
        <div className={`${cardStyle} p-3 sm:p-4`}>
          <ul className="flex flex-wrap items-center gap-1">
            {selectorBarSizes.map(({ size, label }) => (
              <li key={size}>
                <span className="sr-only">{label}</span>
                <div inert>
                  <SelectorBar.Root value={size === 'medium' ? size : null}>
                    <SelectorBar.List>
                      <SelectorBar.Item size={size} value={size}>{label}</SelectorBar.Item>
                    </SelectorBar.List>
                  </SelectorBar.Root>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <details className={`${cardStyle} typography-body`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 typography-body-strong focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          React example
        </summary>
        <pre className="mx-4 mb-4 overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5">
          <code>{selectorBarExample}</code>
        </pre>
      </details>
    </div>
  )
}
