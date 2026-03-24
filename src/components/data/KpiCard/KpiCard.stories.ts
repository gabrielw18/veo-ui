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
    label:        'Veículos no estoque',
    value:        '47',
    icon:         'Car',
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
        <VeoKpiCard label="Veículos no estoque" value="47"   icon="Car"      icon-variant="brand" :change="8"   change-period="vs. mês anterior" />
        <VeoKpiCard label="Leads ativos"        value="124"  icon="Users"    icon-variant="green" :change="12"  change-period="vs. semana" />
        <VeoKpiCard label="Tempo médio"         value="18d"  icon="Clock"    icon-variant="amber" :change="-3"  change-period="vs. mês anterior" />
        <VeoKpiCard label="Taxa de perda"       value="8%"   icon="Chart"    icon-variant="red"   :change="-5"  change-period="vs. mês anterior" />
        <VeoKpiCard label="Canais ativos"       value="6"    icon="Wifi"     icon-variant="cyan"  :change="2"   change-period="vs. mês anterior" />
      </div>
    `,
  }),
}

export const Loading: Story = {
  args: { loading: true },
}
