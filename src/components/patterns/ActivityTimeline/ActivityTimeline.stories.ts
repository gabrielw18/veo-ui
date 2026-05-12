import { VeoActivityTimeline } from '.'

import type { ActivityTimelineEvent } from './ActivityTimeline.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const events: ActivityTimelineEvent[] = [
  {
    id:    '1',
    type:  'created',
    title: 'Record created from marketing site',
    description: 'New enterprise trial signup completed self-serve checkout.',
    time:  'Today · 09:14',
  },
  {
    id:     '2',
    type:   'message',
    title:  'Follow-up sent',
    description: 'Shared onboarding checklist and calendar link.',
    author: 'Jordan Lee',
    time:   'Today · 09:30',
  },
  {
    id:     '3',
    type:   'call',
    title:  'Discovery call · 24 min',
    description: 'Discussed security review timeline and data residency.',
    author: 'Jordan Lee',
    time:   'Today · 11:05',
  },
  {
    id:     '4',
    type:   'visit',
    title:  'Workshop scheduled',
    description: 'Technical deep-dive booked for next Tuesday.',
    author: 'Jordan Lee',
    time:   'Today · 11:20',
  },
  {
    id:     '5',
    type:   'qualified',
    title:  'Opportunity marked qualified',
    description: 'Budget confirmed for current quarter.',
    author: 'Taylor Kim',
    time:   'Yesterday · 15:45',
  },
]

const meta: Meta<typeof VeoActivityTimeline> = {
  title:     'Patterns/ActivityTimeline',
  component: VeoActivityTimeline,
  args:      {
    events,
    authorPrefix: 'By',
  },
  decorators: [
    () => ({ template: '<div style="max-width:480px;padding:1rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoActivityTimeline>

export const Playground: Story = {}

export const Loading: Story = {
  args: { loading: true },
}
