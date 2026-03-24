import { LeadCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof LeadCard> = {
  title: 'Product/LeadCard',
  component: LeadCard,
  argTypes: {
    status:  { control: 'select', options: ['new', 'contacted', 'qualified', 'lost'] },
    channel: { control: 'select', options: ['whatsapp', 'olx', 'webmotors', 'site', 'icarros'] },
  },
  args: {
    id:      '1',
    name:    'Carlos Silva',
    vehicle: 'Toyota Corolla XEi 2022',
    channel: 'whatsapp',
    time:    '5 min atrás',
    status:  'new',
  },
  decorators: [
    () => ({ template: '<div style="max-width: 480px; border: 1px solid #E2E8F4; border-radius: 8px; overflow: hidden;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof LeadCard>

export const Playground: Story = {}

export const AllStatuses: Story = {
  render: () => ({
    components: { LeadCard },
    template: `
      <div style="max-width: 480px; border: 1px solid #E2E8F4; border-radius: 8px; overflow: hidden;">
        <LeadCard id="1" name="Carlos Silva"   vehicle="Corolla XEi 2022"  channel="whatsapp"  time="5 min"    status="new" />
        <LeadCard id="2" name="Ana Ferreira"   vehicle="Civic Touring 2021" channel="olx"       time="20 min"   status="contacted" />
        <LeadCard id="3" name="Pedro Oliveira" vehicle="HB20 Comfort 2023" channel="webmotors"  time="1h atrás" status="qualified" />
        <LeadCard id="4" name="Maria Santos"   vehicle="Onix Plus 2020"     channel="site"       time="2h atrás" status="lost" />
      </div>
    `,
  }),
}
