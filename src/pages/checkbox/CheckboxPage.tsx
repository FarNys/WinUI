import { Checkbox } from "@/components/primitives/Checkbox";
import { InputControlComparisons } from "@/pages/input-control/InputControlComparisons";
import { TextFieldGalleryLayout } from "@/pages/text-field/TextFieldGalleryLayout";
import { checkboxExample, checkboxVariants } from "./checkboxPageData";

export function CheckboxPage() {
  return (
    <TextFieldGalleryLayout
      {...checkboxExample}
      sample={
        <div className="flex flex-col items-start gap-2">
          <Checkbox name="remember">Remember this device</Checkbox>
          <Checkbox isThreeState defaultChecked="indeterminate">
            Three-state selection
          </Checkbox>
        </div>
      }
    >
      <InputControlComparisons
        variants={checkboxVariants}
        defaultValue={false}
        renderControl={(props, checked) => (
          <Checkbox {...props} defaultChecked={checked} />
        )}
      />
    </TextFieldGalleryLayout>
  );
}
