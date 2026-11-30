export const textareaBoxExample = {
  name: 'TextareaBox',
  description: 'Enter multiple lines of plain text in a field that grows with its content.',
  sampleTitle: 'A multi-line TextBox',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/TextBox/MultiLineTextboxSpell.txt',
  example: `import { TextareaBox } from '@/components/primitives/TextareaBox'

<label htmlFor="notes">Notes</label>
<TextareaBox id="notes" name="notes" placeholder="Enter your notes" className="w-100" />`,
}
