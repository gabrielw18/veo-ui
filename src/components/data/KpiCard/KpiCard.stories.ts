import { VeoKpiCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoKpiCard> = {
  title: 'Data/KpiCard',
  component: VeoKpiCard,
  argTypes: {
    label:        { control: 'text' },
    value:        { control: 'text' },
    icon:         { control: 'text' },
    iconVariant:  { control: 'select', options: ['brand', 'green', 'amber', 'red', 'cyan'] },
    change:       { control: 'number' },
    changePeriod: { control: 'text' },
    loading:      { control: 'boolean' },
  },
  args: {
    label:        'Active subscribers',
    value:        '2.4k',
    icon:         'Users',
    iconVariant:  'brand',
    change:       8,
    changePeriod: 'vs. mês anterior',
  },
  decorators: [
    () => ({ template: '<div style="max-width:280px;padding:1.5rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoKpiCard>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoKpiCard },
    template: `
      <div style="display:grid;grid-template-columns:repeat(3,240px);gap:1rem;padding:1.5rem">
        <VeoKpiCard label="Active subscribers" value="2.4k" icon="Users" icon-variant="brand" :change="8" change-period="vs. last month" />
        <VeoKpiCard label="New trials"       value="312"  icon="AddSquare" icon-variant="green" :change="12" change-period="vs. last week" />
        <VeoKpiCard label="Avg. activation"  value="18d"  icon="Clock" icon-variant="amber" :change="-3" change-period="vs. last month" />
        <VeoKpiCard label="Churn rate"        value="2.1%" icon="Chart" icon-variant="red" :change="-5" change-period="vs. last month" />
        <VeoKpiCard label="Live integrations" value="14"   icon="Plug" icon-variant="cyan" :change="2" change-period="vs. last month" />
      </div>
    `,
  }),
}

export const Loading: Story = {
  args: { loading: true },
}
