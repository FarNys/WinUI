import { useRef, useState } from "react";
import { Button } from "@/components/primitives/Button";
import { InfoBar } from "@/components/primitives/InfoBar";
import { ButtonGalleryLayout } from "@/pages/button/ButtonGalleryLayout";
import {
  infoBarExample,
  infoBarSeverities,
  infoBarSource,
} from "./infoBarPageData";

export function InfoBarPage() {
  const [open, setOpen] = useState(true);
  const [synced, setSynced] = useState(false);
  const showButton = useRef<HTMLButtonElement>(null);

  function showNotification() {
    setSynced(false);
    setOpen(true);
  }

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) showButton.current?.focus();
  }

  return (
    <ButtonGalleryLayout
      title="InfoBar"
      description="Display an inline status message with an optional action and dismiss button."
      source={infoBarSource}
      example={infoBarExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Severity</h2>
        <ul className="grid gap-3 lg:grid-cols-2">
          {infoBarSeverities.map(({ label, severity, title, message }) => (
            <li key={severity} className="min-w-0 space-y-2">
              <p className="typography-caption text-TextFillColorSecondary">
                {label}
              </p>
              <InfoBar
                defaultOpen
                severity={severity}
                title={title}
                message={message}
                closable={false}
              />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 typography-subtitle">Action and dismissal</h2>
        <div className="space-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <Button ref={showButton} onClick={showNotification}>
            Show notification
          </Button>
          <InfoBar
            open={open}
            onOpenChange={changeOpen}
            severity={synced ? "success" : "warning"}
            title={synced ? "Sync complete" : "Sync paused"}
            message={
              synced
                ? "Your files are up to date."
                : "Resume sync to upload your latest changes."
            }
            action={
              synced ? undefined : (
                <Button
                  onClick={() => {
                    setSynced(true);
                    showButton.current?.focus();
                  }}
                >
                  Resume sync
                </Button>
              )
            }
          />
        </div>
      </section>

      <section>
        <h2 className="mb-4 typography-subtitle">Without an icon</h2>
        <InfoBar
          defaultOpen
          showIcon={false}
          closable={false}
          title="Maintenance scheduled"
          message="The app will be unavailable on Saturday from 8 to 9 AM."
        />
      </section>
    </ButtonGalleryLayout>
  );
}
