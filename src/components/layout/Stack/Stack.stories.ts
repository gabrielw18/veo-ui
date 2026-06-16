import { VeoStack } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoStack> = {
  title:     'Layout/Stack',
  component:  VeoStack,

  parameters: {
    docs: {
      description: {
        component: 'Coluna vertical (flex) com gap por token. `as` preserva a tag semântica (ex.: as="ul").',
      },
    },
  },

  argTypes: {
    gap:   { control: 'select', options: ['none', '2xs', 'xs', 'sm', 'md', 'lg'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
  },

  args: {
    gap:   'md',
    align: 'stretch',
  },

  decorators: [
    () => ({
      template: '<div style="padding: 1rem; max-width: 480px;"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoStack>

const box = 'padding: var(--veo-space-3); background: var(--veo-bg-surface-2); border-radius: var(--veo-radius-md); border: 1px solid var(--veo-border-default);'

export const Playground: Story = {
  render: (args) => ({
    components: { VeoStack },
    setup: () => ({ args, box }),
    template: `
      <VeoStack v-bind="args">
        <div :style="box">Item 1</div>
        <div :style="box">Item 2</div>
        <div :style="box">Item 3</div>
      </VeoStack>
    `,
  }),
}
