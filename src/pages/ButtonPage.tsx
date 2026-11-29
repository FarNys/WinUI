import { useState } from 'react'
import { Button, type ButtonProps } from '../components/winui/Button'

const variants = [
  { value: 'standard', label: 'Standard', description: 'Use for actions such as Cancel or Open.' },
  { value: 'accent', label: 'Accent', description: 'Give the primary action, such as Save, more emphasis.' },
  { value: 'subtle', label: 'Subtle', description: 'Use for supporting actions where a border would add visual weight.' },
] as const satisfies ReadonlyArray<{
  value: NonNullable<ButtonProps['variant']>
  label: string
  description: string
}>

const sizes = [
  { value: 'SMALL', label: 'Small' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'LARGE', label: 'Large' },
] as const satisfies ReadonlyArray<{ value: NonNullable<ButtonProps['size']>; label: string }>

const selectStyle = 'min-h-control-medium w-full rounded-sm border border-ControlStrokeColorDefault bg-SolidBackgroundFillColorQuarternary px-2 text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-FocusStrokeColorOuter'
const linkStyle = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'

export function ButtonPage() {
  const [variant, setVariant] = useState<NonNullable<ButtonProps['variant']>>('standard')
  const [size, setSize] = useState<NonNullable<ButtonProps['size']>>('MEDIUM')
  const [disabled, setDisabled] = useState(false)
  const [activations, setActivations] = useState(0)
  const exampleCode = `import { Button } from './components/winui/Button'\n\n<Button variant="${variant}" size="${size}"${disabled ? ' disabled' : ''}>\n  Save changes\n</Button>`

  function recordActivation() {
    setActivations((count) => count + 1)
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-[40px]/[52px] font-semibold">Button</h1>
        <p className="mt-2 max-w-2xl text-lg/6 text-TextFillColorSecondary">
          A button runs an action immediately, such as saving changes or opening a file.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className={linkStyle} href="https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Button/ButtonPage.xaml">WinUI Gallery</a>
          <a className={linkStyle} href="https://www.figma.com/design/L4IYV5LANKg3xjBby239O5/Windows-UI-kit--Community-?node-id=72491-280391">Figma UI kit</a>
        </div>
      </header>

      <section aria-labelledby="button-preview-title">
        <h2 id="button-preview-title" className="mb-3 text-xl font-semibold">Interactive example</h2>
        <div className="overflow-hidden rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
          <div className="grid sm:grid-cols-[minmax(0,1fr)_14rem]">
            <div className="grid min-h-48 place-items-center bg-SolidBackgroundFillColorBase p-6">
              <Button variant={variant} size={size} disabled={disabled} onClick={recordActivation} className="min-w-30">
                Save changes
              </Button>
            </div>

            <fieldset className="flex min-w-0 flex-col gap-4 border-t border-DividerStrokeColorDefault p-5 sm:border-t-0 sm:border-l">
              <legend className="sr-only">Button options</legend>
              <label className="grid gap-1 text-sm font-semibold">
                Style
                <select className={selectStyle} value={variant} onChange={(event) => setVariant(variants[event.currentTarget.selectedIndex].value)}>
                  {variants.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label className="grid gap-1 text-sm font-semibold">
                Size
                <select className={selectStyle} value={size} onChange={(event) => setSize(sizes[event.currentTarget.selectedIndex].value)}>
                  {sizes.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label className="flex min-h-8 items-center gap-2 text-sm">
                <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.currentTarget.checked)} className="size-4 accent-AccentFillColorDefault focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter" />
                Disable button
              </label>
            </fieldset>
          </div>

          <div role="status" className="border-t border-DividerStrokeColorDefault px-5 py-3 text-sm text-TextFillColorSecondary">
            {activations === 0 ? 'No activations yet.' : `Activated ${activations} ${activations === 1 ? 'time' : 'times'}.`}
          </div>
          <details className="border-t border-DividerStrokeColorDefault text-sm">
            <summary className="cursor-pointer px-5 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">React example</summary>
            <pre className="overflow-x-auto px-5 pb-4 text-xs/5"><code>{exampleCode}</code></pre>
          </details>
        </div>
      </section>

      <section aria-labelledby="button-styles-title">
        <h2 id="button-styles-title" className="mb-3 text-xl font-semibold">Styles</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {variants.map(({ value, label, description }) => (
            <li key={value} className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
              <h3 className="text-sm font-semibold">{label}</h3>
              <p className="mt-1 text-sm text-TextFillColorSecondary">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="button-usage-title" className="space-y-2">
        <h2 id="button-usage-title" className="text-xl font-semibold">Usage</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-TextFillColorSecondary">
          <li>Start the label with a verb that describes the action.</li>
          <li>Press Tab to focus the button, then Enter or Space to activate it.</li>
          <li>Use <code className="text-TextFillColorPrimary">disabled</code> when the action is unavailable and <code className="text-TextFillColorPrimary">type="submit"</code> to submit a form.</li>
          <li>Give a button with only an icon an accessible name using <code className="text-TextFillColorPrimary">aria-label</code>.</li>
        </ul>
      </section>
    </div>
  )
}
