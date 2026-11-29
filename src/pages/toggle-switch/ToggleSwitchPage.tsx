import { ToggleSwitch } from '../../components/winui/ToggleSwitch'
import { InputControlComparisons } from '../input-control/InputControlComparisons'
import { TextFieldGalleryLayout } from '../text-field/TextFieldGalleryLayout'
import { toggleSwitchExample, toggleSwitchVariants } from './toggleSwitchPageData'

export function ToggleSwitchPage() {
  return (
    <TextFieldGalleryLayout
      {...toggleSwitchExample}
      sample={<ToggleSwitch name="notifications" defaultChecked>Notifications</ToggleSwitch>}
    >
      <InputControlComparisons
        variants={toggleSwitchVariants}
        defaultValue={false}
        renderControl={(props, checked) => <ToggleSwitch {...props} defaultChecked={checked} onLabel={null} offLabel={null} />}
      />
    </TextFieldGalleryLayout>
  )
}
