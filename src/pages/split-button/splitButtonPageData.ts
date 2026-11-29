export const defaultExportFormat = 'PDF'
export const alternativeExportFormats = ['PNG', 'SVG', 'CSV'] as const

export const splitButtonSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/SplitButton/SplitButtonPage.xaml'

export const splitButtonExample = `import { SplitButton } from './components/winui/blocks/SplitButton'

<SplitButton.Root variant="accent">
  <SplitButton.Primary onClick={exportPdf}>Export PDF</SplitButton.Primary>
  <SplitButton.Trigger aria-label="More export formats" />
  <SplitButton.Content>
    <SplitButton.Item onClick={exportPng}>Export PNG</SplitButton.Item>
    <SplitButton.Item onClick={exportSvg}>Export SVG</SplitButton.Item>
    <SplitButton.Item onClick={exportCsv}>Export CSV</SplitButton.Item>
  </SplitButton.Content>
</SplitButton.Root>`
