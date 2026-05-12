import { VeoIntegrationCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoIntegrationCard> = {
  title:     'Patterns/IntegrationCard',
  component: VeoIntegrationCard,
  argTypes:  {
    status: { control: 'select', options: ['active', 'error', 'inactive', 'syncing'] },
  },
  args:      {
    name:         'Stripe',
    slug:         'stripe',
    status:       'active',
    primaryStat:  { value: 12, label: 'Connected accounts' },
    lastSyncLabel: 'Synced 5 min ago',
  },
  decorators: [
    () => ({ template: '<div style="max-width:360px;padding:1rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoIntegrationCard>

export const Playground: Story = {}

export const AllStatuses: Story = {
  render: () => ({
    components: { VeoIntegrationCard },
    template: `
      <div style="display:flex;flex-direction:column;gap:1rem;max-width:360px;padding:1rem">
        <VeoIntegrationCard name="Slack" slug="slack" status="active"
          :primary-stat="{ value: 6, label: 'Channels' }" last-sync-label="Synced 5 min ago" />
        <VeoIntegrationCard name="GitHub" slug="github" status="error"
          :primary-stat="{ value: 0, label: 'Repositories' }"
          error-message="OAuth token expired. Reconnect to resume sync." />
        <VeoIntegrationCard name="HubSpot" slug="hubspot" status="inactive"
          :primary-stat="{ value: 0, label: 'Pipelines' }" />
        <VeoIntegrationCard name="Zapier" slug="zapier" status="syncing"
          :primary-stat="{ value: 3, label: 'Zaps' }" last-sync-label="Sync in progress…" />
      </div>
    `,
  }),
}
