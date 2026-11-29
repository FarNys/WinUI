export const dropDownButtonActions = ['Duplicate', 'Rename', 'Move to folder'] as const

export const dropDownButtonSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/DropDownButton/DropDownButtonPage.xaml'

export const dropDownButtonExample = `import { DropDownButton } from './components/winui/blocks/DropDownButton'

<DropDownButton.Root>
  <DropDownButton.Trigger>Actions</DropDownButton.Trigger>
  <DropDownButton.Content>
    <DropDownButton.Item onClick={duplicate}>Duplicate</DropDownButton.Item>
    <DropDownButton.Item onClick={rename}>Rename</DropDownButton.Item>
    <DropDownButton.Item onClick={moveToFolder}>Move to folder</DropDownButton.Item>
  </DropDownButton.Content>
</DropDownButton.Root>`
