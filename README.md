# WinUI for Next.js

WinUI copies the gallery’s React components into a TypeScript Next.js App Router project. The installed files include all primitives, blocks, icons, patterns, and the styles and provider they share. You can edit the files in your app.

## Install

Build the npm tarball from this repository.

~~~sh
npm ci
npm run pack:winui
~~~

From the root of your Next.js app, run the installer with the path printed by the pack command.

~~~sh
npm exec --package="/path/to/winui-react-0.1.0.tgz" -- winui add
~~~

To install a published release from npm, run the following command.

~~~sh
npx winui-react add
~~~

The installer selects `components/` beside `app/`, or `src/components/` beside `src/app/`. It installs missing dependencies using the app’s package manager. It creates a Tailwind v4 PostCSS config when the app has none. For an existing config, make sure it uses `@tailwindcss/postcss`. The installer stops before copying if a file would overwrite your work.

## Set up the root layout

In `app/globals.css` or `src/app/globals.css`, keep a single Tailwind import and add the WinUI stylesheet after it. Keep both imports before your custom rules.

~~~css
@import "tailwindcss";
@import "../components/winui.css";
~~~

Import that global stylesheet and wrap the layout’s children. The provider handles the system theme, the saved theme preference, tooltips, notifications, and reduced motion.

~~~tsx
import type { ReactNode } from 'react'
import { WinUIProvider } from '../components'
import './globals.css'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WinUIProvider>{children}</WinUIProvider>
      </body>
    </html>
  )
}
~~~

Import individual components from the copied folders. Render compound APIs such as `Dialog.Root` and components that receive callbacks inside a Client Component. Link components with a `to` prop use Next.js navigation.

~~~tsx
'use client'

import { Dialog } from '../components/blocks/Dialog'
import { Button } from '../components/primitives/Button'

export function DeleteDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Delete</Button>} />
      <Dialog.Content>
        <Dialog.Body title="Delete this item?" />
        <Dialog.Footer>
          <Dialog.Action>Cancel</Dialog.Action>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  )
}
~~~
