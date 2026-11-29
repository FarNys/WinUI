import type { AppNotificationOptions } from '../../components/winui/blocks/AppNotification'
import galleryLogo from './assets/gallery-logo.png'
import harbor from './assets/harbor.jpg'
import personPicture from './assets/person-picture.png'

export const appNotificationSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/AppNotification/AppNotificationPage.xaml'

export const galleryApp = { appName: 'WinUI Gallery', appIcon: { src: galleryLogo } }

export const notificationSamples = {
  basic: {
    title: 'Welcome to WinUI Gallery',
    message: 'Explore interactive samples and discover the power of modern Windows UI.',
  },
  informational: {
    title: 'Control highlight: PersonPicture',
    message: 'Display user avatars with initials or images.',
    logo: { src: personPicture, crop: 'circle' },
  },
  visual: {
    title: 'Harbor scene with boats',
    message: 'A quiet harbor with boats gently anchored in view.',
    hero: { src: harbor, alt: 'Boats anchored in a harbor' },
    attribution: 'WinUI Gallery assets',
  },
  survey: {
    title: 'Survey',
    message: 'Select your satisfaction level and leave a comment.',
  },
  progress: {
    title: 'Progress bar example',
    message: 'This sample shows progress in an app notification.',
    progress: { title: 'Demo progress', value: 60, valueText: '60%', status: 'In progress…' },
    timeout: 7000,
  },
} satisfies Record<string, Omit<AppNotificationOptions, 'appName'>>

export const soundEvents = [
  { label: 'Default', value: 'default', notes: [523, 659] },
  { label: 'IM', value: 'im', notes: [784, 988] },
  { label: 'Reminder', value: 'reminder', notes: [523, 659, 784] },
  { label: 'SMS', value: 'sms', notes: [988, 784] },
  { label: 'Alarm', value: 'alarm', notes: [880, 880, 880] },
  { label: 'Call', value: 'call', notes: [440, 587, 440, 587] },
]

export const satisfactionOptions = [
  { value: '1', label: 'Very bad' },
  { value: '2', label: 'Bad' },
  { value: '3', label: 'Neutral' },
  { value: '4', label: 'Good' },
  { value: '5', label: 'Excellent' },
]

export const appNotificationExample = `import { AppNotification } from './components/winui/blocks/AppNotification'

function ShowNotification() {
  const { show } = AppNotification.useManager()

  return (
    <button onClick={() => show({
      appName: 'Files',
      title: 'Download ready',
      message: 'Your report is ready to open.',
      actions: (dismiss) => <button onClick={dismiss}>Done</button>,
    })}>
      Show notification
    </button>
  )
}

<AppNotification.Provider>
  <ShowNotification />
  <AppNotification.Viewport />
</AppNotification.Provider>`
