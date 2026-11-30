import { Drawer, type DrawerContentProps } from '@/components/blocks/Drawer'
import { Button } from '@/components/primitives/Button'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { drawerActivity, drawerExample, drawerSides, drawerSizes, drawerSource } from './drawerPageData'

function DrawerSample({ label, side, size }: Pick<DrawerContentProps, 'side' | 'size'> & { label: string }) {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button />} aria-label={`Open drawer (${label.toLowerCase()})`}>Open drawer</Drawer.Trigger>
      <Drawer.Content side={side} size={size}>
        <Drawer.Header title="Project activity" description="Recent changes to the project." />
        <Drawer.Body aria-label="Activity history">
          <ul className="divide-y divide-CardStrokeColorDefault">
            {drawerActivity.map(({ action, detail }) => (
              <li key={action} className="space-y-1 py-3 first:pt-0 last:pb-0">
                <p className="typography-body">{action}</p>
                <p className="typography-caption text-TextFillColorSecondary">{detail}</p>
              </li>
            ))}
          </ul>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close>Done</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  )
}

export function DrawerPage() {
  return (
    <ButtonGalleryLayout
      title="Drawer"
      description="Show supplemental information in a modal panel that slides in from the left, right, or bottom edge."
      source={drawerSource}
      sourceLabel="WinUI SplitView"
      example={drawerExample}
    >
      <ButtonGallerySamples
        title="Placement"
        samples={drawerSides}
        renderSample={({ label, side }) => <DrawerSample label={label} side={side} />}
      />
      <ButtonGallerySamples
        title="Sizes"
        samples={drawerSizes}
        renderSample={({ label, size }) => <DrawerSample label={label} size={size} />}
      />
    </ButtonGalleryLayout>
  )
}
