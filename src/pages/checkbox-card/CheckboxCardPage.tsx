import { CheckboxCard } from '@/components/primitives/CheckboxCard'
import { checkboxVariants } from '@/pages/checkbox/checkboxPageData'
import { SelectionCardStates } from '@/pages/input-control/SelectionCardStates'
import { TextFieldGalleryLayout } from '@/pages/text-field/TextFieldGalleryLayout'
import { checkboxCardExample, notificationCards } from './checkboxCardPageData'

export function CheckboxCardPage() {
  return (
    <TextFieldGalleryLayout
      {...checkboxCardExample}
      sample={
        <fieldset className="min-w-0">
          <legend className="sr-only">Notifications</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {notificationCards.map(({ value, label, description, defaultChecked }) => (
              <CheckboxCard
                key={value}
                name="notifications"
                value={value}
                description={description}
                defaultChecked={defaultChecked}
              >
                {label}
              </CheckboxCard>
            ))}
          </div>
        </fieldset>
      }
    >
      <SelectionCardStates
        variants={checkboxVariants}
        renderCard={(props, checked) => <CheckboxCard {...props} defaultChecked={checked} />}
      />
    </TextFieldGalleryLayout>
  )
}
