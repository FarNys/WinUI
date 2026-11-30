import { ToggleSwitch } from "@/components/primitives/ToggleSwitch";
import { InputControlComparisons } from "@/pages/input-control/InputControlComparisons";
import { TextFieldGalleryLayout } from "@/pages/text-field/TextFieldGalleryLayout";
import {
  toggleSwitchExample,
  toggleSwitchVariants,
} from "./toggleSwitchPageData";

export function ToggleSwitchPage() {
  return (
    <TextFieldGalleryLayout
      {...toggleSwitchExample}
      sample={
        <ToggleSwitch name="notifications" defaultChecked>
          Notifications
        </ToggleSwitch>
      }
    >
      <InputControlComparisons
        variants={toggleSwitchVariants}
        defaultValue={false}
        renderControl={(props, checked) => (
          <ToggleSwitch
            {...props}
            defaultChecked={checked}
            onLabel={null}
            offLabel={null}
          />
        )}
      />
    </TextFieldGalleryLayout>
  );
}
