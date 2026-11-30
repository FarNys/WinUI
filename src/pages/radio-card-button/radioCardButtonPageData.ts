import { radioButtonExample } from '@/pages/radio-button/radioButtonPageData'

export const appearanceCards = [
  { value: 'system', label: 'Use system setting', description: 'Match your device appearance.' },
  { value: 'light', label: 'Light', description: 'Use light surfaces throughout the app.' },
  { value: 'dark', label: 'Dark', description: 'Use dark surfaces throughout the app.' },
] as const

export const radioCardButtonExample = {
  description: 'Choose one card from a group. An accent border marks the selected card.',
  sampleTitle: 'Choose an appearance',
  source: radioButtonExample.source,
  example: `import { RadioCardButton } from '@/components/primitives/RadioCardButton'

<fieldset>
  <legend>Appearance</legend>
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <RadioCardButton name="appearance" value="system" description="Match your device appearance." defaultChecked>
      Use system setting
    </RadioCardButton>
    <RadioCardButton name="appearance" value="light" description="Use light surfaces throughout the app.">
      Light
    </RadioCardButton>
    <RadioCardButton name="appearance" value="dark" description="Use dark surfaces throughout the app.">
      Dark
    </RadioCardButton>
  </div>
</fieldset>`,
}
