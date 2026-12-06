export const typographySource = "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography#type-ramp"

export const typographyStyles = [
  { label: 'Caption', className: 'typography-caption', size: 12, lineHeight: 16, weight: 400, sample: 'Updated 5 minutes ago' },
  { label: 'Body', className: 'typography-body', size: 14, lineHeight: 20, weight: 400, sample: 'Choose where to save your files.' },
  { label: 'Body Strong', className: 'typography-body-strong', size: 14, lineHeight: 20, weight: 600, sample: 'Default location' },
  { label: 'Body Large', className: 'typography-body-large', size: 18, lineHeight: 24, weight: 400, sample: 'Find and organize your files.' },
  { label: 'Body Large Strong', className: 'typography-body-large-strong', size: 18, lineHeight: 24, weight: 600, sample: 'Recently opened files' },
  { label: 'Subtitle', className: 'typography-subtitle', size: 20, lineHeight: 28, weight: 600, sample: 'File details' },
  { label: 'Title', className: 'typography-title', size: 28, lineHeight: 36, weight: 600, sample: 'Your library' },
  { label: 'Title Large', className: 'typography-title-large', size: 40, lineHeight: 52, weight: 600, sample: 'Documents' },
  { label: 'Display', className: 'typography-display', size: 68, lineHeight: 92, weight: 600, sample: 'Hello' },
] as const

export const typographyExample = `<section className="grid gap-2 p-4">
  <h2 className="typography-title">Your library</h2>
  <p className="typography-body">Choose where to save your files.</p>
</section>`
