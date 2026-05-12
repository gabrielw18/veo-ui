import { VeoInquiryCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoInquiryCard> = {
  title:     'Patterns/InquiryCard',
  component: VeoInquiryCard,
  argTypes:  {
    status: { control: 'select', options: ['new', 'active', 'won', 'lost'] },
  },
  args:      {
    id:        '1',
    name:      'Alex Morgan',
    subtitle:  'Interested in Enterprise · 50 seats',
    source:    'email',
    time:      '5 min ago',
    status:    'new',
  },
  decorators: [
    () => ({ template: '<div style="width:420px;border:1px solid var(--veo-border-default);border-radius:var(--veo-radius-md);overflow:hidden"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoInquiryCard>

export const Playground: Story = {}

export const List: Story = {
  render: () => ({
    components: { VeoInquiryCard },
    template: `
      <div style="width:420px;border:1px solid var(--veo-border-default);border-radius:var(--veo-radius-md);overflow:hidden">
        <VeoInquiryCard id="1" name="Alex Morgan" subtitle="Requested pricing · EU region"
          source="chat" source-label="In-app chat" source-icon="ChatRoundDots" time="5 min ago" status="new" />
        <VeoInquiryCard id="2" name="Jordan Lee" subtitle="Follow-up on demo"
          source="calendar" source-label="Meeting" source-icon="Calendar" time="20 min ago" status="active" />
        <VeoInquiryCard id="3" name="Sam Rivera" subtitle="Procurement approved"
          source="web" source-label="Marketing site" source-icon="Monitor" time="1 h ago" status="won" />
        <VeoInquiryCard id="4" name="Taylor Kim" subtitle="No budget this quarter"
          source="email" source-label="Email" source-icon="Letter" time="2 h ago" status="lost" />
      </div>
    `,
  }),
}
