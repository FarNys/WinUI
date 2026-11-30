import { RadioButton } from "@/components/primitives/RadioButton";
import { InputControlComparisons } from "@/pages/input-control/InputControlComparisons";
import { TextFieldGalleryLayout } from "@/pages/text-field/TextFieldGalleryLayout";
import {
  appearanceOptions,
  radioButtonExample,
  radioButtonVariants,
} from "./radioButtonPageData";

export function RadioButtonPage() {
  return (
    <TextFieldGalleryLayout
      {...radioButtonExample}
      sample={
        <fieldset>
          <legend className="mb-2 typography-body-strong">Appearance</legend>
          <div className="flex flex-col items-start gap-1">
            {appearanceOptions.map(({ value, label }) => (
              <RadioButton
                key={value}
                name="appearance"
                value={value}
                defaultChecked={value === "system"}
              >
                {label}
              </RadioButton>
            ))}
          </div>
        </fieldset>
      }
    >
      <InputControlComparisons
        variants={radioButtonVariants}
        defaultValue={false}
        renderControl={(props, checked) => (
          <RadioButton {...props} defaultChecked={checked} />
        )}
      />
    </TextFieldGalleryLayout>
  );
}
