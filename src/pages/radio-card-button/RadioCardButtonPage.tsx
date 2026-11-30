import { RadioCardButton } from '@/components/primitives/RadioCardButton'
import { SelectionCardStates } from '@/pages/input-control/SelectionCardStates'
import { radioButtonVariants } from '@/pages/radio-button/radioButtonPageData'
import { TextFieldGalleryLayout } from '@/pages/text-field/TextFieldGalleryLayout'
import { appearanceCards, radioCardButtonExample } from './radioCardButtonPageData'

export function RadioCardButtonPage() {
  return (
    <TextFieldGalleryLayout
      {...radioCardButtonExample}
      name={<>RadioCard<wbr />Button</>}
      sample={
        <fieldset className="min-w-0">
          <legend className="sr-only">Appearance</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {appearanceCards.map(({ value, label, description }) => (
              <RadioCardButton
                key={value}
                name="appearance"
                value={value}
                description={description}
                defaultChecked={value === 'system'}
              >
                {label}
              </RadioCardButton>
            ))}
          </div>
        </fieldset>
      }
    >
      <SelectionCardStates
        variants={radioButtonVariants}
        renderCard={(props, checked) => <RadioCardButton {...props} defaultChecked={checked} />}
      />
    </TextFieldGalleryLayout>
  )
}
