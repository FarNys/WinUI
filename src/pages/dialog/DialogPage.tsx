import { useId, useRef, useState, type FormEvent } from "react";
import { Dialog, DialogFooter } from "@/components/blocks/Dialog";
import { Button } from "@/components/primitives/Button";
import { TextBox } from "@/components/primitives/TextBox";
import { ButtonGalleryLayout } from "@/pages/button/ButtonGalleryLayout";
import { dialogExample, dialogSource } from "./dialogPageData";

export function DialogPage() {
  const [result, setResult] = useState("");
  const [renameOpen, setRenameOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState("Project notes");
  const saveButton = useRef<HTMLButtonElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const formId = useId();
  const inputId = useId();

  async function renameDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextName = nameInput.current?.value.trim();
    if (!nextName || renaming) return;

    setRenaming(true);
    await new Promise<void>((resolve) => window.setTimeout(resolve, 1000));
    setName(nextName);
    setRenameOpen(false);
    setRenaming(false);
  }

  return (
    <ButtonGalleryLayout
      title="Dialog"
      description="Open a ContentDialog-inspired modal to show information, offer actions, or collect input."
      source={dialogSource}
      example={dialogExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Actions</h2>
        <div className="space-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <Dialog.Root
            onOpenChange={(open) => {
              if (open) setResult("");
              else setResult((current) => current || "Dialog dismissed.");
            }}
          >
            <Dialog.Trigger render={<Button />}>Open dialog</Dialog.Trigger>
            <Dialog.Content initialFocus={saveButton}>
              <Dialog.Body
                title="Save changes?"
                description="Save your changes before closing this document."
              />
              <DialogFooter>
                <Dialog.Action
                  ref={saveButton}
                  variant="accent"
                  onClick={() => setResult("Changes saved.")}
                >
                  Save
                </Dialog.Action>
                <Dialog.Action onClick={() => setResult("Changes discarded.")}>
                  Don't save
                </Dialog.Action>
                <Dialog.Action onClick={() => setResult("Canceled.")}>
                  Cancel
                </Dialog.Action>
              </DialogFooter>
            </Dialog.Content>
          </Dialog.Root>
          <p
            role="status"
            className="typography-body text-TextFillColorSecondary"
          >
            {result}
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-4 typography-subtitle">Form</h2>
        <div className="space-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <Dialog.Root
            open={renameOpen}
            onOpenChange={(open, details) => {
              if (!open && renaming) details.cancel();
              else setRenameOpen(open);
            }}
          >
            <Dialog.Trigger render={<Button />}>Rename document</Dialog.Trigger>
            <Dialog.Content initialFocus={nameInput}>
              <Dialog.Body
                title="Rename document"
                description="Enter a new name for this document."
                closeDisabled={renaming}
              >
                <form
                  id={formId}
                  className="space-y-2"
                  onSubmit={renameDocument}
                  aria-busy={renaming}
                >
                  <label htmlFor={inputId} className="typography-body">
                    Document name
                  </label>
                  <TextBox
                    id={inputId}
                    ref={nameInput}
                    defaultValue={name}
                    readOnly={renaming}
                    required
                  />
                </form>
              </Dialog.Body>
              <Dialog.Footer>
                <Button
                  type="submit"
                  form={formId}
                  variant="accent"
                  disabled={renaming}
                >
                  {renaming ? "Renaming…" : "Rename"}
                </Button>
                <Dialog.Action disabled={renaming}>Cancel</Dialog.Action>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Root>
          <p
            role="status"
            className="typography-body text-TextFillColorSecondary"
          >
            Current name: {name}
          </p>
        </div>
      </section>
    </ButtonGalleryLayout>
  );
}
