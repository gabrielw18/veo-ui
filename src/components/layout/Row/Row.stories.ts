import { VeoCol } from '@/components/layout/Col'

import { VeoRow } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoRow> = {
  title: 'Layout/Row',
  component: VeoRow,

  parameters: {
    docs: {
      description: {
        component: 'Linha em grade de 12 colunas. Filhos devem ser VeoCol.',
      },
    },
  },

  argTypes: {
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch'],
    },
    gap: {
      control: 'select',
      options: ['none', 'xs', 'sm', 'md', 'lg'],
    },
  },

  args: {
    align: 'stretch',
    gap:   'md',
  },

  decorators: [
    () => ({
      template: '<div style="padding: 1rem; max-width: 960px;"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoRow>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoRow, VeoCol },
    setup: () => ({ args }),
    template: `
      <VeoRow v-bind="args">
        <VeoCol :span="6">
          <div style="padding: var(--veo-space-4); background: var(--veo-bg-surface-2); border-radius: var(--veo-radius-md); border: 1px solid var(--veo-border-default);">6 colunas</div>
        </VeoCol>
        <VeoCol :span="6">
          <div style="padding: var(--veo-space-4); background: var(--veo-bg-surface-2); border-radius: var(--veo-radius-md); border: 1px solid var(--veo-border-default);">6 colunas</div>
        </VeoCol>
      </VeoRow>
    `,
  }),
}
