import { VeoCluster } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoCluster> = {
  title:     'Layout/Cluster',
  component:  VeoCluster,

  parameters: {
    docs: {
      description: {
        component: 'Linha horizontal (flex) que quebra, com gap por token, alinhamento e distribuição. Cobre justify/wrap/baseline — o que o VeoRow (grid 12-col) não faz.',
      },
    },
  },

  argTypes: {
    gap:     { control: 'select', options: ['none', '2xs', 'xs', 'sm', 'md', 'lg'] },
    align:   { control: 'select', options: ['start', 'center', 'end', 'stretch', 'baseline'] },
    justify: { control: 'select', options: ['start', 'center', 'end', 'between'] },
    nowrap:  { control: 'boolean' },
  },

  args: {
    gap:     'md',
    align:   'center',
    justify: 'start',
    nowrap:  false,
  },

  decorators: [
    () => ({
      template: '<div style="padding: 1rem; max-width: 640px;"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoCluster>

const chip = 'padding: var(--veo-space-2) var(--veo-space-3); background: var(--veo-bg-surface-2); border-radius: var(--veo-radius-full); border: 1px solid var(--veo-border-default);'

export const Playground: Story = {
  render: (args) => ({
    components: { VeoCluster },
    setup: () => ({ args, chip }),
    template: `
      <VeoCluster v-bind="args">
        <span :style="chip">2018/2019</span>
        <span :style="chip">76.000 km</span>
        <span :style="chip">Manual</span>
        <span :style="chip">Aceita troca</span>
      </VeoCluster>
    `,
  }),
}
