import type { CheckboxState } from "@/components/primitives/Checkbox";
import type { InputComparisonVariant } from "@/pages/input-control/InputControlComparisons";

export const checkboxExample = {
  name: "Checkbox",
  description: "Select independent options or indicate a partial selection.",
  sampleTitle: "Two-state and three-state checkboxes",
  source:
    "https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/CheckBox/CheckBoxPage.xaml",
  example: `import { Checkbox } from '@/components/primitives/Checkbox'

<Checkbox name="remember">Remember this device</Checkbox>
<Checkbox isThreeState defaultChecked="indeterminate">
  Three-state selection
</Checkbox>`,
};

export const checkboxVariants: readonly InputComparisonVariant<CheckboxState>[] =
  [
    { label: "Unchecked", value: false },
    { label: "Checked", value: true },
    { label: "Indeterminate", value: "indeterminate" },
  ];
