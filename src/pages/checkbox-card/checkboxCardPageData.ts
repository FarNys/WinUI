import { checkboxExample } from '@/pages/checkbox/checkboxPageData'

export const notificationCards = [
  { value: 'mentions', label: 'Mentions', description: 'When someone mentions you.', defaultChecked: true },
  { value: 'replies', label: 'Replies', description: 'When someone replies to your posts.', defaultChecked: false },
  { value: 'digest', label: 'Weekly digest', description: 'A summary of your recent activity.', defaultChecked: false },
] as const

export const checkboxCardExample = {
  name: 'CheckboxCard',
  description: 'Select cards independently. An accent border marks checked and partially selected cards.',
  sampleTitle: 'Choose notification preferences',
  source: checkboxExample.source,
  example: `import { CheckboxCard } from '@/components/primitives/CheckboxCard'

<fieldset>
  <legend>Notifications</legend>
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <CheckboxCard name="notifications" value="mentions" description="When someone mentions you." defaultChecked>
      Mentions
    </CheckboxCard>
    <CheckboxCard name="notifications" value="replies" description="When someone replies to your posts.">
      Replies
    </CheckboxCard>
    <CheckboxCard name="notifications" value="digest" description="A summary of your recent activity.">
      Weekly digest
    </CheckboxCard>
  </div>
</fieldset>`,
}
