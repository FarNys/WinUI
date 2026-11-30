import { useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  AppNotification,
  type AppNotificationOptions,
} from "@/components/blocks/AppNotification";
import { Button } from "@/components/primitives/Button";
import { Select } from "@/components/blocks/Select";
import { TextBox } from "@/components/primitives/TextBox";
import { ButtonGalleryLayout } from "@/pages/button/ButtonGalleryLayout";
import {
  appNotificationExample,
  appNotificationSource,
  galleryApp,
  notificationSamples,
  satisfactionOptions,
  soundEvents,
} from "./appNotificationPageData";

function NotificationSample({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
      <h2 className="typography-subtitle">{title}</h2>
      {children}
    </section>
  );
}

function Survey({
  onSubmit,
}: {
  onSubmit: (rating: string, comment: string) => void;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const rating = form.get("satisfaction");
    const comment = String(form.get("comment") ?? "").trim();
    const selected = satisfactionOptions.find(({ value }) => value === rating);
    if (selected) onSubmit(selected.label, comment);
  }

  return (
    <form className="space-y-2" onSubmit={submit}>
      <Select.Root
        items={satisfactionOptions}
        defaultValue="3"
        name="satisfaction"
      >
        <Select.Trigger aria-label="Satisfaction" />
        <Select.Content>
          {satisfactionOptions.map(({ label, value }) => (
            <Select.Item key={value} value={value}>
              {label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
      <TextBox
        name="comment"
        aria-label="Comment"
        placeholder="Leave a comment…"
      />
      <Button type="submit" className="w-full">
        Submit
      </Button>
    </form>
  );
}

async function playSound(notes: readonly number[]) {
  if (!notes.length || typeof AudioContext === "undefined") return;
  const context = new AudioContext();

  try {
    await context.resume();
    const start = context.currentTime;
    await Promise.all(
      notes.map(
        (frequency, index) =>
          new Promise<void>((resolve) => {
            const tone = context.createOscillator();
            const gain = context.createGain();
            const time = start + index * 0.13;
            tone.frequency.value = frequency;
            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(0.1, time + 0.015);
            gain.gain.linearRampToValueAtTime(0, time + 0.12);
            tone.connect(gain).connect(context.destination);
            tone.onended = () => resolve();
            tone.start(time);
            tone.stop(time + 0.12);
          }),
      ),
    );
  } finally {
    await context.close();
  }
}

function AppNotificationExamples() {
  const { show } = AppNotification.useManager();
  const [sound, setSound] = useState("default");
  const [surveyResult, setSurveyResult] = useState("");
  const soundTrigger = useRef<HTMLButtonElement>(null);

  function showExample(
    sample: Omit<AppNotificationOptions, "appName" | "appIcon">,
  ) {
    show({
      ...galleryApp,
      ...sample,
      id: "gallery-notification",
      menuItems: [
        {
          label: "Notification sound settings",
          onSelect: (dismiss) => {
            dismiss();
            requestAnimationFrame(() => soundTrigger.current?.focus());
          },
        },
      ],
    });
  }

  function showInformational() {
    showExample({
      ...notificationSamples.informational,
      timestamp: new Date(),
    });
    const selectedSound = soundEvents.find(({ value }) => value === sound);
    if (selectedSound)
      void playSound(selectedSound.notes).catch(() => {
        // Playback can be unavailable when browser audio is blocked.
      });
  }

  return (
    <ButtonGalleryLayout
      title="AppNotification"
      description="Show a Windows-style app notification in the web gallery. Press F6 to move focus to a visible notification."
      source={appNotificationSource}
      example={appNotificationExample}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <NotificationSample title="Basic notification">
          <Button onClick={() => showExample(notificationSamples.basic)}>
            Show notification
          </Button>
        </NotificationSample>
        <NotificationSample title="Logo and sound">
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-40">
              <Select.Root
                items={soundEvents}
                value={sound}
                onValueChange={(value) => {
                  if (value !== null) setSound(value);
                }}
              >
                <Select.Label>Notification sound</Select.Label>
                <Select.Trigger ref={soundTrigger} />
                <Select.Content>
                  {soundEvents.map(({ label, value }) => (
                    <Select.Item key={value} value={value}>
                      {label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </div>
            <Button onClick={showInformational}>Show with sound</Button>
          </div>
        </NotificationSample>
        <NotificationSample title="Hero image and attribution">
          <Button onClick={() => showExample(notificationSamples.visual)}>
            Show visual notification
          </Button>
        </NotificationSample>
        <NotificationSample title="Notification with controls">
          <Button
            onClick={() => {
              setSurveyResult("");
              showExample({
                ...notificationSamples.survey,
                actions: (dismiss) => (
                  <Survey
                    onSubmit={(rating, comment) => {
                      setSurveyResult(
                        `Response submitted. Satisfaction: ${rating}.${comment ? ` Comment: ${comment}` : ""}`,
                      );
                      dismiss();
                    }}
                  />
                ),
              });
            }}
          >
            Show survey
          </Button>
          <p
            role="status"
            className="typography-body wrap-anywhere text-TextFillColorSecondary empty:hidden"
          >
            {surveyResult}
          </p>
        </NotificationSample>
        <NotificationSample title="Progress bar">
          <Button onClick={() => showExample(notificationSamples.progress)}>
            Show progress notification
          </Button>
        </NotificationSample>
      </div>
    </ButtonGalleryLayout>
  );
}

export function AppNotificationPage() {
  return (
    <AppNotification.Provider>
      <AppNotificationExamples />
      <AppNotification.Viewport />
    </AppNotification.Provider>
  );
}
