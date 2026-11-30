import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/primitives/Button";
import { HyperlinkButton } from "@/components/primitives/HyperlinkButton";
import { ProgressRing } from "@/components/primitives/ProgressRing";
import { Toast } from "@/components/blocks/Toast";
import { ButtonGalleryLayout } from "@/pages/button/ButtonGalleryLayout";
import {
  toastAppearances,
  toastExample,
  toastFigmaSource,
  toastIntents,
  toastSource,
} from "./toastPageData";

function ToastExamples() {
  const { show } = Toast.useManager();
  const [fileRemoved, setFileRemoved] = useState(false);
  const progressTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(progressTimer.current), []);

  function removeFile() {
    setFileRemoved(true);
    show({
      id: "remove-file",
      title: "File removed",
      subtitle: "Project files",
      body: "You can restore the file from the recycle bin.",
      intent: "info",
      dismissible: true,
      footerActions: [
        {
          label: "Undo",
          onClick: (dismiss) => {
            setFileRemoved(false);
            dismiss();
          },
        },
      ],
    });
  }

  function showProgress(determinate: boolean) {
    window.clearInterval(progressTimer.current);
    let percent = 0;

    function showStep() {
      show({
        id: "download",
        title: "Downloading file…",
        subtitle: "Project files",
        body: "You’ll be notified when it’s ready.",
        progress: determinate
          ? { value: percent, label: `${percent}% complete` }
          : undefined,
        media: determinate ? undefined : (
          <ProgressRing size="xsmall" className="size-4" />
        ),
        dismissible: true,
        onClose: () => window.clearInterval(progressTimer.current),
      });
    }

    showStep();
    progressTimer.current = window.setInterval(() => {
      percent += 20;
      if (percent === 100) {
        window.clearInterval(progressTimer.current);
        show({ id: "download", title: "Download complete", intent: "success" });
      } else if (determinate) {
        showStep();
      }
    }, 800);
  }

  return (
    <ButtonGalleryLayout
      title="Toast"
      description="Show temporary feedback about an action or a change in the app. Press F6 to move focus to visible toasts."
      source={toastSource}
      sourceLabel="Fluent 2 guidance"
      example={toastExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Intent</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {toastIntents.map(({ label, ...sample }) => (
            <li key={sample.intent} className="min-w-0 space-y-2">
              <p className="typography-caption text-TextFillColorSecondary">
                {label}
              </p>
              <Toast.Preview {...sample} />
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-4 typography-subtitle">Appearance</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {toastAppearances.map(({ label, appearance }) => (
            <li key={appearance} className="min-w-0 space-y-2">
              <p className="typography-caption text-TextFillColorSecondary">
                {label}
              </p>
              <Toast.Preview
                appearance={appearance}
                intent="info"
                title="Update available"
                body="Restart to install the update."
              />
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-4 typography-subtitle">Interactive examples</h2>
        <div className="space-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() =>
                show({ title: "Changes saved", intent: "success" })
              }
            >
              Show confirmation
            </Button>
            <Button onClick={removeFile}>Remove file</Button>
            <Button onClick={() => showProgress(true)}>
              Show download progress
            </Button>
            <Button onClick={() => showProgress(false)}>
              Show indeterminate progress
            </Button>
          </div>
          <p
            role="status"
            className="typography-body text-TextFillColorSecondary"
          >
            {fileRemoved
              ? "The file is in the recycle bin."
              : "The file is in Project files."}
          </p>
          {fileRemoved && (
            <Button
              onClick={() => {
                setFileRemoved(false);
                show({
                  id: "remove-file",
                  title: "File restored",
                  intent: "success",
                });
              }}
            >
              Restore from recycle bin
            </Button>
          )}
        </div>
      </section>
      <HyperlinkButton href={toastFigmaSource}>
        Fluent 2 Web Figma reference
      </HyperlinkButton>
    </ButtonGalleryLayout>
  );
}

export function ToastPage() {
  return (
    <Toast.Provider>
      <ToastExamples />
      <Toast.Viewport />
    </Toast.Provider>
  );
}
