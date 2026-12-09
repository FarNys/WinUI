import { Dialog } from '@/components/blocks/Dialog'
import { CommandPaletteContent } from './CommandPalette'

export { CommandPaletteKey, type CommandPaletteGroup, type CommandPaletteItem } from './CommandPalette'

export const CommandPalette = {
  Root: Dialog.Root,
  Trigger: Dialog.Trigger,
  Content: CommandPaletteContent,
}
