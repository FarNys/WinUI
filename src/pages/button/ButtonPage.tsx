import { useState } from 'react'
import { CheckIcon } from '../../components/icons/CheckIcon'
import { Button } from '../../components/winui/Button'
import { buttonExample, buttonIconPlacements, buttonSizes, buttonSources, buttonStates, buttonVariants } from './buttonPageData'

const linkStyle = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'
const panelStyle = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'
const sampleStyle = 'grid min-w-0 justify-items-center gap-3 rounded-sm bg-SolidBackgroundFillColorBase px-2 py-3'
const captionStyle = 'text-center text-xs text-TextFillColorSecondary'

export function ButtonPage() {
  const [variantActivations, setVariantActivations] = useState(0)
  const [sizeActivations, setSizeActivations] = useState(0)
  const [iconActivations, setIconActivations] = useState(0)

  function activateVariant() {
    setVariantActivations((count) => count + 1)
  }

  function activateSize() {
    setSizeActivations((count) => count + 1)
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-[40px]/[52px] font-semibold">Button</h1>
        <p className="mt-2 max-w-2xl text-lg/6 text-TextFillColorSecondary">
          A button runs an action immediately, such as saving changes or opening a file.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {buttonSources.map(({ label, href }) => <a key={href} className={linkStyle} href={href}>{label}</a>)}
        </div>
      </header>

      <section aria-labelledby="button-variants-title">
        <h2 id="button-variants-title" className="text-xl font-semibold">Variants</h2>
        <p className="mt-1 mb-4 text-sm text-TextFillColorSecondary">
          Compare the states side by side. Try each Rest button with the mouse or keyboard.
        </p>
        <div className="space-y-3">
          {buttonVariants.map((variant) => (
            <article key={variant.value} aria-labelledby={`button-variant-${variant.value}`} className={`${panelStyle} p-3 sm:p-4`}>
              <h3 id={`button-variant-${variant.value}`} className="text-sm font-semibold">{variant.label}</h3>
              <p className="mt-1 mb-3 text-sm text-TextFillColorSecondary">{variant.description}</p>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {buttonStates.map((state) => {
                  const isPreview = Boolean(state.preview || state.disabled)

                  return (
                    <li key={state.label} className={sampleStyle}>
                      <span className={captionStyle}>{state.label}</span>
                      <div inert={isPreview} className="grid w-full min-w-0 place-items-center">
                        <Button
                          variant={variant.value}
                          data-preview-state={state.preview}
                          disabled={state.disabled}
                          onClick={isPreview ? undefined : activateVariant}
                          aria-label={`Button, ${variant.label} variant`}
                          className="w-30"
                        >
                          Button
                        </Button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
          <article aria-labelledby="button-icon-placement" className={`${panelStyle} p-3 sm:p-4`}>
            <h3 id="button-icon-placement" className="mb-3 text-sm font-semibold">Icon placement</h3>
            <ul className="grid grid-cols-2 gap-2">
              {buttonIconPlacements.map(({ prop, label }) => (
                <li key={prop} className={sampleStyle}>
                  <span className={captionStyle}>{label}</span>
                  <Button
                    {...{ [prop]: <CheckIcon /> }}
                    onClick={activateVariant}
                    aria-label={`Confirm, ${label.toLowerCase()}`}
                    className="w-30"
                  >
                    Confirm
                  </Button>
                </li>
              ))}
            </ul>
          </article>
        </div>
        <p role="status" className="mt-2 text-xs text-TextFillColorSecondary">
          {variantActivations > 0 ? `Activations: ${variantActivations}` : ''}
        </p>
      </section>

      <section aria-labelledby="button-sizes-title">
        <h2 id="button-sizes-title" className="text-xl font-semibold">Sizes</h2>
        <p className="mt-1 mb-4 text-sm text-TextFillColorSecondary">
          All sizes use the Standard variant so you can compare their height and padding.
        </p>
        <div className={`${panelStyle} p-3 sm:p-4`}>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {buttonSizes.map(({ value, label, height }) => (
              <li key={value} className={sampleStyle}>
                <span className={captionStyle}>{label} · {height} px</span>
                <div className="grid min-h-control-large w-full min-w-0 place-items-center">
                  <Button size={value} startIcon={<CheckIcon />} onClick={activateSize} aria-label={`Button, ${label} size`} className="w-30">
                    Button
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 text-xs text-TextFillColorSecondary">
            {sizeActivations > 0 ? `Activations: ${sizeActivations}` : ''}
          </p>
        </div>
      </section>

      <section aria-labelledby="button-icon-only-title">
        <h2 id="button-icon-only-title" className="text-xl font-semibold">Icon-only buttons</h2>
        <p className="mt-1 mb-4 text-sm text-TextFillColorSecondary">
          Pass an icon and give the button an accessible name that describes its action.
        </p>
        <div className={`${panelStyle} p-3 sm:p-4`}>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {buttonSizes.map(({ value, label, height }) => (
              <li key={value} className={sampleStyle}>
                <span className={captionStyle}>{label} · {height} × {height} px</span>
                <div className="grid min-h-control-large place-items-center">
                  <Button
                    size={value}
                    icon={<CheckIcon />}
                    aria-label={`Confirm, ${label.toLowerCase()} size`}
                    onClick={() => setIconActivations((count) => count + 1)}
                  />
                </div>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 text-xs text-TextFillColorSecondary">
            {iconActivations > 0 ? `Activations: ${iconActivations}` : ''}
          </p>
        </div>
      </section>

      <details className={`${panelStyle} text-sm`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          Usage and React example
        </summary>
        <div className="space-y-3 px-4 pb-4">
          <ul className="list-disc space-y-2 pl-5 text-TextFillColorSecondary">
            <li>Start the label with a verb that describes the action.</li>
            <li>Press Tab to focus the button, then Enter or Space to activate it.</li>
            <li>Use <code className="text-TextFillColorPrimary">disabled</code> when the action is unavailable and <code className="text-TextFillColorPrimary">type="submit"</code> to submit a form.</li>
            <li>Give a button with only an icon an accessible name using <code className="text-TextFillColorPrimary">aria-label</code>.</li>
          </ul>
          <pre className="overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5"><code>{buttonExample}</code></pre>
        </div>
      </details>
    </div>
  )
}
