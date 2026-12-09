import { Tabs } from '@base-ui/react/tabs'
import { motion, useReducedMotion } from 'motion/react'
import { Fragment, useState } from 'react'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { Dock } from '@/components/patterns/Dock'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { dockExample, dockSources, fileViews, launcherSamples, workspaceFiles, workspaceTabs, type LauncherSample } from './dockPageData'

const previewSurface = 'rounded-xl border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'

function FloatingLauncher({ id, title, apps }: LauncherSample) {
  const [app, setApp] = useState(apps[0])
  const [readApps, setReadApps] = useState<string[]>([])
  const reduceMotion = useReducedMotion()
  const AppIcon = app.icon

  return (
    <div className="min-w-0 space-y-2">
      <h3 id={id} className="typography-body-strong">{title}</h3>
      <div className="flex flex-col items-center gap-5 rounded-xl border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase bg-radial-[ellipse_at_bottom] from-AccentFillColorDefault/16 to-transparent p-3 sm:p-4">
        <div className="w-full max-w-sm rounded-lg border border-CardStrokeColorDefault bg-AcrylicBackgroundFillColorDefault shadow-sm">
          <motion.div
            key={app.id}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.083, ease: 'linear' }}
          >
            <div className="flex items-center gap-3 border-b border-DividerStrokeColorDefault px-4 py-3">
              <AppIcon className="size-5 text-AccentTextFillColorPrimary" />
              <h4 className="typography-body-strong">{app.label}</h4>
            </div>
            <ul className="space-y-2 px-4 py-3 typography-body text-TextFillColorSecondary">
              {app.entries.map(entry => <li key={entry}>{entry}</li>)}
            </ul>
          </motion.div>
        </div>
        <Dock role="group" aria-labelledby={id}>
          {apps.map(item => {
            const unread = readApps.includes(item.id) ? undefined : item.unread
            return (
              <Fragment key={item.id}>
                {item.separatorBefore && <span role="separator" aria-orientation="vertical" className="mb-2 h-7 shrink-0 border-s border-DividerStrokeColorDefault" />}
                <Dock.Item
                  label={item.label}
                  icon={<item.icon />}
                  badge={unread ? { value: unread, label: `${unread} unread` } : undefined}
                  aria-pressed={app.id === item.id}
                  onClick={() => {
                    setApp(item)
                    if (unread) setReadApps(read => [...read, item.id])
                  }}
                />
              </Fragment>
            )
          })}
        </Dock>
      </div>
    </div>
  )
}

function BottomNavigation() {
  return (
    <Tabs.Root defaultValue="today" className={`w-full max-w-sm ${previewSurface}`}>
      {workspaceTabs.map(tab => (
        <Tabs.Panel key={tab.id} value={tab.id} className="min-h-36 rounded-t-xl p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          <h3 className="typography-subtitle">{tab.title}</h3>
          <ul className="mt-2 divide-y divide-DividerStrokeColorDefault typography-body text-TextFillColorSecondary">
            {tab.entries.map(entry => <li key={entry} className="py-2">{entry}</li>)}
          </ul>
        </Tabs.Panel>
      ))}
      <Tabs.List activateOnFocus aria-label="Workspace sections" render={<Dock variant="bar" />}>
        {workspaceTabs.map(tab => (
          <Tabs.Tab
            key={tab.id}
            value={tab.id}
            render={<Dock.Item label={tab.label} icon={<tab.icon />} badge={'badge' in tab ? tab.badge : undefined} />}
          />
        ))}
      </Tabs.List>
    </Tabs.Root>
  )
}

function VerticalToolDock() {
  const [view, setView] = useState<(typeof fileViews)[number]['id']>('grid')

  return (
    <div className={`flex min-w-0 items-start gap-3 p-3 sm:gap-4 sm:p-4 ${previewSurface}`}>
      <Dock variant="rail" role="group" aria-label="File views" className="shrink-0">
        {fileViews.map(tool => (
          <Dock.Item
            key={tool.id}
            label={tool.label}
            icon={<tool.icon />}
            aria-pressed={view === tool.id}
            onClick={() => setView(tool.id)}
          />
        ))}
      </Dock>
      <div className="min-w-0 flex-1">
        <h3 className="typography-body-strong">Workspace files</h3>
        {view === 'preview' ? (
          <div className="mt-2 rounded-md border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase p-3">
            <p className="typography-body-strong">Project brief</p>
            <p className="mt-1 typography-body text-TextFillColorSecondary">Prepare the design review and share the first workspace prototype.</p>
          </div>
        ) : (
          <ul className={view === 'grid' ? 'mt-2 grid grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))] gap-2' : 'mt-2 divide-y divide-DividerStrokeColorDefault'}>
            {workspaceFiles.map(file => (
              <li key={file.name} className={view === 'grid' ? 'rounded-md border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase p-2' : 'flex flex-wrap justify-between gap-x-2 py-2'}>
                <span className="flex items-center gap-2 typography-body">
                  <FolderIcon className="size-4 shrink-0 text-AccentTextFillColorPrimary" />
                  {file.name}
                </span>
                <span className="typography-caption text-TextFillColorSecondary">{file.type}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export function DockPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Dock"
        description="Keep frequently used apps, destinations, and view controls within reach."
        sources={dockSources}
      />
      <div className="max-w-3xl space-y-6">
        <section aria-labelledby="dock-launcher" className="space-y-3">
          <h2 id="dock-launcher" className="typography-subtitle">Floating launcher</h2>
          <FloatingLauncher {...launcherSamples[0]} />
          <div className="grid gap-4 lg:grid-cols-2">
            {launcherSamples.slice(1).map(sample => <FloatingLauncher key={sample.id} {...sample} />)}
          </div>
        </section>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]">
          <section aria-labelledby="dock-navigation" className="min-w-0 space-y-3">
            <h2 id="dock-navigation" className="typography-subtitle">Bottom navigation</h2>
            <BottomNavigation />
          </section>
          <section aria-labelledby="dock-tools" className="min-w-0 space-y-3">
            <h2 id="dock-tools" className="typography-subtitle">Vertical tool dock</h2>
            <VerticalToolDock />
          </section>
        </div>
        <GalleryExample>{dockExample}</GalleryExample>
      </div>
    </div>
  )
}
