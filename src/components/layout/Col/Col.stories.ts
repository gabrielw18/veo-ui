import { VeoRow } from '@/components/layout/Row'

import { VeoCol } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoCol> = {
  title: 'Layout/Col',
  component: VeoCol,

  parameters: {
    docs: {
      description: {
        component: 'Coluna dentro de VeoRow. Ocupa 1–12 colunas da grade; props span* opcionais por breakpoint.',
      },
    },
  },

  argTypes: {
    span:    { control: { type: 'number', min: 1, max: 12, step: 1 } },
    spanSm:  { control: { type: 'number', min: 1, max: 12, step: 1 } },
    spanMd:  { control: { type: 'number', min: 1, max: 12, step: 1 } },
    spanLg:  { control: { type: 'number', min: 1, max: 12, step: 1 } },
    spanXl:  { control: { type: 'number', min: 1, max: 12, step: 1 } },
    span2xl: { control: { type: 'number', min: 1, max: 12, step: 1 } },
  },

  args: {
    span: 12,
  },

  decorators: [
    () => ({
      template: '<div style="padding: 1rem; max-width: 960px;"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoCol>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoCol, VeoRow },
    setup: () => ({ args }),
    template: `
      <VeoRow>
        <VeoCol v-bind="args">
          <div style="padding: var(--veo-space-4); background: var(--veo-bg-surface-2); border-radius: var(--veo-radius-md); border: 1px solid var(--veo-border-default);">Conteúdo da coluna</div>
        </VeoCol>
      </VeoRow>
    `,
  }),
}
