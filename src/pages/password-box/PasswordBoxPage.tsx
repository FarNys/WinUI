import { PasswordBox } from "@/components/primitives/PasswordBox";
import { TextFieldGalleryLayout } from "@/pages/text-field/TextFieldGalleryLayout";
import { passwordBoxExample } from "./passwordBoxPageData";

export function PasswordBoxPage() {
  return (
    <TextFieldGalleryLayout
      {...passwordBoxExample}
      sample={
        <>
          <PasswordBox
            aria-label="Password"
            aria-describedby="password-peek-hint"
            autoComplete="off"
            className="w-75"
          />
          <p
            id="password-peek-hint"
            className="text-sm text-TextFillColorSecondary"
          >
            While typing, hold the eye button to see the password. With the
            button focused, hold Space or Enter.
          </p>
        </>
      }
    />
  );
}
