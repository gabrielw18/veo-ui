import { VeoStatsCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoStatsCard> = {
  title: 'Data/StatsCard',
  component: VeoStatsCard,
  argTypes: {
    label:      { control: 'text' },
    value:      { control: 'text' },
    icon:       { control: 'text' },
    trend:      { control: 'select', options: ['up', 'down', 'neutral'] },
    trendValue: { control: 'text' },
    trendLabel: { control: 'text' },
    loading:    { control: 'boolean' },
  },
  args: {
    label:      'Paying workspaces',
    value:      '47',
    icon:       'Widget5',
    trend:      'up',
    trendValue: '+8%',
    trendLabel: 'vs. mês anterior',
  },
  decorators: [
    () => ({ template: '<div style="max-width:280px;padding:1.5rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoStatsCard>

export const Playground: Story = {}

export const AllTrends: Story = {
  render: () => ({
    components: { VeoStatsCard },
    template: `
      <div style="display:grid;grid-template-columns:repeat(3,240px);gap:1rem;padding:1.5rem">
        <VeoStatsCard label="New signups"       value="23"    icon="Users"  trend="up"      trend-value="+12%" trend-label="vs. last week" />
        <VeoStatsCard label="Churn (rolling)"   value="2.1%"  icon="Chart"  trend="down"    trend-value="-0.4pp" trend-label="vs. last month" />
        <VeoStatsCard label="Avg. contract ARR" value="US$95k" icon="Wallet" trend="neutral" trend-value="+0%" trend-label="flat QoQ" />
      </div>
    `,
  }),
}

export const Loading: Story = {
  args: { loading: true },
}
