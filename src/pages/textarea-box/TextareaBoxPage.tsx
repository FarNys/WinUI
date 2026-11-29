import { TextareaBox } from '../../components/winui/TextareaBox'
import { TextFieldComparisons, TextFieldGalleryLayout } from '../text-field/TextFieldGalleryLayout'
import { textareaBoxExample } from './textareaBoxPageData'

export function TextareaBoxPage() {
  return (
    <TextFieldGalleryLayout
      {...textareaBoxExample}
      sample={(
        <div className="space-y-2">
          <label htmlFor="notes" className="block text-sm">Notes</label>
          <TextareaBox id="notes" name="notes" placeholder="Enter your notes" className="w-100" />
        </div>
      )}
    >
      <TextFieldComparisons renderField={(props) => <TextareaBox {...props} placeholder="Text" />} />
    </TextFieldGalleryLayout>
  )
}
