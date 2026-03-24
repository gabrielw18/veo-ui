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
    label:      'Veículos no estoque',
    value:      '47',
    icon:       'Car',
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
        <VeoStatsCard label="Leads novos"    value="23"   icon="Users"  trend="up"      trend-value="+12%" trend-label="vs. semana" />
        <VeoStatsCard label="Taxa de perda"  value="8%"   icon="Chart"  trend="down"    trend-value="-3%"  trend-label="vs. mês" />
        <VeoStatsCard label="Preço médio"    value="R$ 95k" icon="Wallet" trend="neutral" trend-value="0%"  trend-label="estável" />
      </div>
    `,
  }),
}

export const Loading: Story = {
  args: { loading: true },
}
