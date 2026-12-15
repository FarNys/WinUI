#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { constants, existsSync } from 'node:fs'
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('./components/', import.meta.url))
const lockfiles = {
  npm: ['package-lock.json', 'npm-shrinkwrap.json'],
  pnpm: ['pnpm-lock.yaml'],
  yarn: ['yarn.lock'],
  bun: ['bun.lock', 'bun.lockb'],
}

async function* listFiles(directory, base = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(base, entry.name)
    if (entry.isDirectory()) yield* listFiles(join(directory, entry.name), path)
    else if (entry.isFile()) yield path
  }
}

async function planCopy(destination) {
  const missing = []
  const conflicts = []

  for await (const path of listFiles(source)) {
    try {
      const current = await readFile(join(destination, path))
      const original = await readFile(join(source, path))
      if (!current.equals(original) &&
          (!/\.(?:tsx?|css)$/.test(path) || current.toString().replace(/\r\n/g, '\n') !== original.toString().replace(/\r\n/g, '\n'))) {
        conflicts.push(path)
      }
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
      missing.push(path)
    }
  }

  if (conflicts.length) {
    throw new Error('These files have local changes or use the same path. Move or merge them before running the installer again:\n' +
      conflicts.map((path) => '  ' + join(destination, path)).join('\n'))
  }
  return missing
}

function packageManager(root, manifest) {
  const declared = manifest.packageManager?.split('@')[0]
  if (Object.hasOwn(lockfiles, declared)) return declared

  return Object.keys(lockfiles).find((manager) => lockfiles[manager].some((file) => existsSync(join(root, file)))) ?? 'npm'
}

function installDependencies(manager, root, versions, existing, dev = false) {
  const missing = Object.entries(versions)
    .filter(([name]) => !existing[name])
    .map(([name, version]) => name + '@' + version)
  if (!missing.length) return

  const action = manager === 'npm' ? 'install' : 'add'
  const args = [action, ...(dev ? [manager === 'npm' ? '--save-dev' : '-D'] : []), ...missing]
  const options = { cwd: root, stdio: 'inherit' }
  // The Windows package managers expose .cmd shims. Quote the bundled specs
  // so cmd keeps version range characters such as ^ intact.
  const result = process.platform === 'win32'
    ? spawnSync(manager + ' ' + args.map((arg) => '"' + arg + '"').join(' '), { ...options, shell: true })
    : spawnSync(manager, args, options)

  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(manager + ' could not install WinUI dependencies.')
}

async function add(root) {
  const manifestPath = join(root, 'package.json')
  if (!existsSync(manifestPath)) throw new Error('Run winui add from your Next.js project directory.')
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
  const existing = { ...manifest.devDependencies, ...manifest.dependencies }
  const app = ['app', join('src', 'app')].find((candidate) =>
    ['tsx', 'ts', 'jsx', 'js'].some((ext) => existsSync(join(root, candidate, 'layout.' + ext))))

  if (!existing.next || !app || !existsSync(join(root, 'tsconfig.json'))) {
    throw new Error('WinUI requires a TypeScript Next.js project with an App Router root layout.')
  }

  for (const name of ['tailwindcss', '@tailwindcss/postcss']) {
    const major = existing[name]?.match(/^[~^=]?(\d+)/)?.[1]
    if (major && major !== '4') throw new Error('Upgrade ' + name + ' to v4 before installing WinUI.')
  }

  const destination = join(root, dirname(app), 'components')
  const files = await planCopy(destination)
  const manifestUrl = new URL('./install-dependencies.json', import.meta.url)
  const { runtime, development } = JSON.parse(await readFile(manifestUrl, 'utf8'))
  const manager = packageManager(root, manifest)
  installDependencies(manager, root, runtime, existing)
  installDependencies(manager, root, development, existing, true)

  for (const path of files) {
    const target = join(destination, path)
    await mkdir(dirname(target), { recursive: true })
    await copyFile(join(source, path), target, constants.COPYFILE_EXCL)
  }

  const rootFiles = await readdir(root)
  const existingPostcss = manifest.postcss || rootFiles.some((file) =>
    /^(\.postcssrc(?:\.|$)|postcss\.config\.)/.test(file))
  if (!existingPostcss) {
    await writeFile(join(root, 'postcss.config.mjs'), "export default {\n  plugins: { '@tailwindcss/postcss': {} },\n}\n", { flag: 'wx' })
  }

  console.log(files.length
    ? 'Copied ' + files.length + ' WinUI files to ' + relative(root, destination) + '.'
    : 'WinUI files are already installed in ' + relative(root, destination) + '.')
  console.log('Import "../components/winui.css" in the app stylesheet after Tailwind and wrap the root layout with WinUIProvider.')
  if (existingPostcss) console.log('In your existing PostCSS config, use the @tailwindcss/postcss plugin.')
}

const args = process.argv.slice(2)
if (!args.length || (args.length === 1 && ['--help', '-h'].includes(args[0]))) {
  console.log('Usage: winui add\nRun from the root of a TypeScript Next.js App Router project.')
} else if (args.length === 1 && args[0] === 'add') {
  try {
    await add(process.cwd())
  } catch (error) {
    console.error('WinUI: ' + error.message)
    process.exitCode = 1
  }
} else {
  console.error('Usage: winui add')
  process.exitCode = 1
}
