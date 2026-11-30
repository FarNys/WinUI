import { useRef, useState } from "react";
import { AlertDialog } from "@/components/blocks/AlertDialog";
import { StatusIcon } from "@/components/icons/StatusIcon";
import { Button } from "@/components/primitives/Button";
import { ButtonGalleryLayout } from "@/pages/button/ButtonGalleryLayout";
import { alertDialogExample, alertDialogSource } from "./alertDialogPageData";

export function AlertDialogPage() {
  const [result, setResult] = useState("");
  const cancelButton = useRef<HTMLButtonElement>(null);

  return (
    <ButtonGalleryLayout
      title="AlertDialog"
      description="Ask for a response to an important message in a centered modal. Clicking outside keeps the alert open."
      source={alertDialogSource}
      sourceLabel="WAI-ARIA alert dialog pattern"
      example={alertDialogExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Confirmation</h2>
        <div className="space-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <AlertDialog.Root
            onOpenChange={(open, { reason }) => {
              if (!open && reason === "escape-key") setResult("Draft kept.");
            }}
          >
            <AlertDialog.Trigger render={<Button />}>
              Discard draft
            </AlertDialog.Trigger>
            <AlertDialog.Content initialFocus={cancelButton}>
              <AlertDialog.Body>
                <AlertDialog.Icon className="rounded-full bg-SystemFillColorCautionBackground text-SystemFillColorCaution forced-colors:border forced-colors:border-current">
                  <StatusIcon symbol="warning" />
                </AlertDialog.Icon>
                <AlertDialog.Title>Discard draft?</AlertDialog.Title>
                <AlertDialog.Description>
                  Your unsaved changes will be permanently removed.
                </AlertDialog.Description>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <AlertDialog.Action
                  ref={cancelButton}
                  onClick={() => setResult("Draft kept.")}
                >
                  Keep editing
                </AlertDialog.Action>
                <AlertDialog.Action
                  variant="accent"
                  onClick={() => setResult("Draft discarded.")}
                >
                  Discard draft
                </AlertDialog.Action>
              </AlertDialog.Footer>
            </AlertDialog.Content>
          </AlertDialog.Root>
          <p
            role="status"
            className="typography-body text-TextFillColorSecondary"
          >
            {result}
          </p>
        </div>
      </section>
    </ButtonGalleryLayout>
  );
}
