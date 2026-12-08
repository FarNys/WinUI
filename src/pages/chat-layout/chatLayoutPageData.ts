import type { ComponentProps } from 'react'
import type { ChatLayout } from '@/components/patterns/ChatLayout'

export const chatLayoutSamples = [
  {
    variant: 'inbox',
    title: 'Conversation inbox',
    description: 'Receive a sample message to see its conversation move to the top of the list.',
    previewReplies: {
      release: [
        { author: 'Mina Park', text: 'I’ve added a link to the draft release notes.' },
        { author: 'Mina Park', text: 'The demo is ready for our walkthrough.' },
      ],
      jordan: [
        { author: 'Jordan Lee', text: 'I’ve finished checking the layout at 400 px.' },
        { author: 'Jordan Lee', text: 'The keyboard shortcuts worked in the compact view too.' },
      ],
      research: [
        { author: 'Sam Rivera', text: 'Two participants mentioned searching by name.' },
        { author: 'Sam Rivera', text: 'I’ve added the session summary to the notes.' },
      ],
      ari: [
        { author: 'Ari Bennett', text: 'I’ve sent a calendar invite for Thursday.' },
        { author: 'Ari Bennett', text: 'The meeting room is available at 2 PM.' },
      ],
    },
    conversations: [
      {
        id: 'release',
        title: 'Release planning',
        subtitle: 'Project group · 4 members',
        initials: 'RP',
        messages: [
          { id: '1', author: 'Mina Park', text: 'Can we review the release notes before the demo?', time: '10:24 AM' },
          { id: '2', author: 'You', text: 'Yes. I’ll add the keyboard shortcuts and send a draft.', time: '10:26 AM', own: true },
          { id: '3', author: 'Mina Park', text: 'Perfect. I’ll hold 11:30 for a walkthrough.', time: '10:27 AM' },
        ],
      },
      {
        id: 'jordan',
        title: 'Jordan Lee',
        subtitle: 'Direct message',
        unread: 2,
        messages: [
          { id: '1', author: 'Jordan Lee', text: 'I tried the compact view this morning.', time: '9:44 AM' },
          { id: '2', author: 'Jordan Lee', text: 'The new spacing works well on a smaller screen.', time: '10:12 AM' },
        ],
      },
      {
        id: 'research',
        title: 'Research sync',
        subtitle: 'Project group · 3 members',
        initials: 'RS',
        unread: 1,
        messages: [
          { id: '1', author: 'Sam Rivera', text: 'The interview notes are ready to review.', time: '9:38 AM' },
        ],
      },
      {
        id: 'ari',
        title: 'Ari Bennett',
        subtitle: 'Direct message',
        messages: [
          { id: '1', author: 'Ari Bennett', text: 'Thursday afternoon works for me.', time: '9:16 AM' },
        ],
      },
    ],
  },
  {
    variant: 'direct',
    title: 'Direct message',
    description: 'Incoming bubbles slide in from the side. Outgoing bubbles rise into place.',
    previewReplies: {
      sofia: [
        { author: 'Sofia Nguyen', text: 'I’ve also uploaded a dark theme preview.' },
        { author: 'Sofia Nguyen', text: 'Let me know if any icons need more contrast.' },
      ],
    },
    conversations: [
      {
        id: 'sofia',
        title: 'Sofia Nguyen',
        subtitle: 'Direct message',
        messages: [
          { id: '1', author: 'Sofia Nguyen', text: 'Do you have a minute to look at the new icons?', time: '2:14 PM' },
          { id: '2', author: 'You', text: 'Sure. Which sizes should I check?', time: '2:15 PM', own: true },
          { id: '3', author: 'Sofia Nguyen', text: 'Start with the 16 px toolbar icons.', time: '2:17 PM' },
        ],
      },
    ],
  },
  {
    variant: 'channel',
    title: 'Team channel',
    description: 'New posts fade in with the author and timestamp.',
    previewReplies: {
      design: [
        { author: 'Leah Morgan', text: 'The revised screens are ready for a second pass.' },
        { author: 'Dev Patel', text: 'I’ve checked the contrast and updated the review notes.' },
      ],
    },
    conversations: [
      {
        id: 'design',
        title: 'Design studio',
        subtitle: 'Team channel · 6 members',
        initials: '#',
        messages: [
          { id: '1', author: 'Leah Morgan', text: 'I’ve added the dark theme screens to the review.', time: '10:02 AM' },
          { id: '2', author: 'Dev Patel', text: 'I’ll check the contrast and focus states.', time: '10:08 AM' },
          { id: '3', author: 'You', text: 'I’ll take the narrow layout and post notes here.', time: '10:12 AM', own: true },
        ],
      },
    ],
  },
] as const satisfies readonly (ComponentProps<typeof ChatLayout> & { title: string; description: string })[]

export const chatLayoutSources = [
  { label: 'Windows list/details pattern', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details' },
]

export const chatLayoutExample = `import { ChatLayout } from '@/components/patterns/ChatLayout'

<ChatLayout
  variant="direct"
  previewReplies={{
    sofia: [{ author: 'Sofia Nguyen', text: 'I’ve uploaded a dark theme preview.' }],
  }}
  conversations={[
    {
      id: 'sofia',
      title: 'Sofia Nguyen',
      subtitle: 'Direct message',
      messages: [
        { id: '1', author: 'Sofia Nguyen', text: 'Ready to review the icons?', time: '2:14 PM' },
        { id: '2', author: 'You', text: 'Yes, let’s take a look.', time: '2:15 PM', own: true },
      ],
    },
  ]}
/>
`
