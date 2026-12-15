import { execFileSync } from 'node:child_process'
import { copyFile, mkdir, mkdtemp, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const components = join(root, 'src', 'components')
const packageFiles = join(root, 'packages', 'winui')
const outputPath = join(root, 'output')
const tailwindImport = '@import "tailwindcss";'

async function copyComponents(source, destination) {
  await mkdir(destination, { recursive: true })
  for (const entry of await readdir(source, { withFileTypes: true })) {
    if (entry.name === '.gitkeep') continue

    const from = join(source, entry.name)
    const to = join(destination, entry.name)

    if (entry.isDirectory()) {
      await copyComponents(from, to)
    } else if (entry.isFile() && from !== join(components, 'navigation.ts')) {
      if (!/\.tsx?$/.test(entry.name)) {
        await copyFile(from, to)
        continue
      }

      const original = await readFile(from, 'utf8')
      const portable = original.replace(/(['"])@\/components\/([\w./-]+)\1/g, (_, quote, module) => {
        const path = relative(source, join(components, module)).split(sep).join('/')
        return quote + (path.startsWith('../') ? path : './' + path) + quote
      })

      if (/['"]@\//.test(portable) || /['"]react-router(?:\/|['"])/.test(portable)) {
        throw new Error('Unsupported gallery import in ' + relative(root, from))
      }

      const isClientEntry = entry.name.endsWith('.tsx') || (entry.name === 'index.ts' && source !== components)
      const directive = isClientEntry && !/^\s*['"]use client['"]/.test(portable) ? "'use client'\n\n" : ''
      await writeFile(to, directive + portable)
    }
  }
}

await mkdir(outputPath, { recursive: true })
const output = await realpath(outputPath)
const staging = await mkdtemp(join(output, 'winui-pack-'))

try {
  const stagedComponents = join(staging, 'components')
  await copyComponents(components, stagedComponents)
  await copyFile(join(packageFiles, 'navigation.tsx'), join(stagedComponents, 'navigation.tsx'))
  await copyFile(join(root, 'src', 'winui-colors.css'), join(stagedComponents, 'winui-colors.css'))

  const css = await readFile(join(root, 'src', 'index.css'), 'utf8')
  if (!css.startsWith(tailwindImport)) throw new Error('Expected the gallery stylesheet to import Tailwind first.')
  await writeFile(join(stagedComponents, 'winui.css'), css.replace(tailwindImport, '').trimStart() + '\n@source "./";\n')

  const gallery = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
  const runtime = Object.fromEntries(
    ['@base-ui/react', 'class-variance-authority', 'cn', 'motion', 'recharts'].map((name) => [name, gallery.dependencies[name]]),
  )
  runtime['react-is'] = gallery.dependencies.react
  const tailwindVersion = gallery.devDependencies.tailwindcss
  const development = {
    tailwindcss: tailwindVersion,
    '@tailwindcss/postcss': tailwindVersion,
  }
  await writeFile(join(staging, 'install-dependencies.json'), JSON.stringify({ runtime, development }, null, 2) + '\n')

  for (const name of ['package.json', 'cli.mjs']) {
    await copyFile(join(packageFiles, name), join(staging, name))
  }
  await copyFile(join(root, 'README.md'), join(staging, 'README.md'))

  const npm = process.env.npm_execpath
  if (!npm) throw new Error('Run the pack script with npm run pack:winui.')
  execFileSync(process.execPath, [npm, 'pack', '--pack-destination', output, '--silent'], {
    cwd: staging,
    stdio: 'inherit',
  })
} finally {
  if (dirname(staging) === output) await rm(staging, { recursive: true, force: true })
}
