import { useState } from 'react'
import { DropDownButton, type DropDownButtonTriggerProps } from '../../components/winui/blocks/DropDownButton'
import { ButtonGalleryLayout, ButtonGallerySamples } from '../button/ButtonGalleryLayout'
import { buttonMenuVariants, buttonSizes } from '../button/buttonPageData'
import { dropDownButtonActions, dropDownButtonExample, dropDownButtonSource } from './dropDownButtonPageData'

type Action = typeof dropDownButtonActions[number]

function ActionMenu({ onAction, ...props }: Pick<DropDownButtonTriggerProps, 'disabled' | 'size' | 'variant'> & {
  onAction: (action: Action) => void
}) {
  return (
    <DropDownButton.Root>
      <DropDownButton.Trigger {...props}>Actions</DropDownButton.Trigger>
      <DropDownButton.Content>
        {dropDownButtonActions.map((action) => (
          <DropDownButton.Item key={action} onClick={() => onAction(action)}>{action}</DropDownButton.Item>
        ))}
      </DropDownButton.Content>
    </DropDownButton.Root>
  )
}

export function DropDownButtonPage() {
  const [action, setAction] = useState<Action>()

  return (
    <ButtonGalleryLayout
      title="DropDownButton"
      description="Open a single command menu from a button. A MenuBar groups several top-level menus, such as File, Edit, and View."
      source={dropDownButtonSource}
      example={dropDownButtonExample}
    >
      <div className="space-y-3">
        <ButtonGallerySamples
          title="Variants"
          samples={buttonMenuVariants}
          renderSample={({ variant, disabled }) => <ActionMenu variant={variant} disabled={disabled} onAction={setAction} />}
        />
        <p role="status" className="min-h-5 typography-body text-TextFillColorSecondary">
          {action ? `Last action: ${action}` : 'Choose an action from any menu.'}
        </p>
      </div>
      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ value }) => <ActionMenu size={value} onAction={setAction} />}
      />
    </ButtonGalleryLayout>
  )
}
