import type { SurfaceProps } from '@/components/primitives/Surface'

export const surfaceMaterials = [
  { material: 'solid', label: 'Solid' },
  { material: 'acrylic', label: 'Acrylic' },
  { material: 'mica', label: 'Mica' },
] as const satisfies readonly { material: NonNullable<SurfaceProps['material']>; label: string }[]

export const sampleParagraphs = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae neque at lorem pharetra posuere.',
  'Integer feugiat, erat ut pretium dictum, ligula velit facilisis erat, vitae tempus neque nisi sit amet sapien.',
] as const

export const surfaceSources = [
  { label: 'Acrylic guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic' },
  { label: 'Mica guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/style/mica' },
] as const

export const surfaceExample = `import { Surface } from '@/components/primitives/Surface'

export function MaterialExamples() {
  return (
    <>
      <Surface className="rounded-lg p-4">Lorem ipsum</Surface>
      <Surface material="acrylic" className="rounded-lg p-4">Lorem ipsum</Surface>
      <Surface material="mica" className="rounded-lg p-4">Lorem ipsum</Surface>
    </>
  )
}`
