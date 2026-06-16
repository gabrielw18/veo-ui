import { VeoGrid } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoGrid> = {
  title:     'Layout/Grid',
  component:  VeoGrid,

  parameters: {
    docs: {
      description: {
        component: 'Grade responsiva com gap por token. `min` gera colunas auto-ajustáveis (auto-fill, ou auto-fit com `fit`); senão usa `cols` fixas.',
      },
    },
  },

  argTypes: {
    gap:  { control: 'select', options: ['none', '2xs', 'xs', 'sm', 'md', 'lg'] },
    cols: { control: { type: 'number', min: 1, max: 6, step: 1 } },
    min:  { control: 'text' },
    fit:  { control: 'boolean' },
  },

  args: {
    gap: 'md',
    min: '180px',
    fit: false,
  },

  decorators: [
    () => ({
      template: '<div style="padding: 1rem; max-width: 720px;"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoGrid>

const box = 'padding: var(--veo-space-4); background: var(--veo-bg-surface-2); border-radius: var(--veo-radius-md); border: 1px solid var(--veo-border-default); text-align: center;'

export const Playground: Story = {
  render: (args) => ({
    components: { VeoGrid },
    setup: () => ({ args, box }),
    template: `
      <VeoGrid v-bind="args">
        <div :style="box">1</div>
        <div :style="box">2</div>
        <div :style="box">3</div>
        <div :style="box">4</div>
        <div :style="box">5</div>
      </VeoGrid>
    `,
  }),
}
