import { TextBox } from "@/components/primitives/TextBox";
import {
  TextFieldComparisons,
  TextFieldGalleryLayout,
} from "@/pages/text-field/TextFieldGalleryLayout";
import { textBoxExample } from "./textBoxPageData";

export function TextBoxPage() {
  return (
    <TextFieldGalleryLayout
      {...textBoxExample}
      sample={
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm">
            Name
          </label>
          <TextBox id="name" name="name" placeholder="Enter your name" />
        </div>
      }
    >
      <TextFieldComparisons
        renderField={(props) => <TextBox {...props} placeholder="Text" />}
      />
    </TextFieldGalleryLayout>
  );
}
