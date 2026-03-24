import { VeoButton } from '@/components/primitives/Button'

import { VeoTooltip } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoTooltip> = {
  title: 'Layout/Tooltip',
  component: VeoTooltip,

  parameters: {
    docs: {
      description: {
        component: 'Hover/focus tooltip with 4 placements. Wraps any element — trigger via hover or keyboard focus.',
      },
    },
  },

  argTypes: {
    content:   { control: 'text' },
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    disabled:  { control: 'boolean' },
  },

  args: {
    content:   'Texto do tooltip',
    placement: 'top',
  },

  decorators: [
    () => ({ template: '<div style="padding: 4rem; display: flex; justify-content: center;"><story /></div>' }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoTooltip>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoTooltip, VeoButton },
    setup: () => ({ args }),
    template: `
      <VeoTooltip v-bind="args">
        <VeoButton label="Passe o mouse" variant="secondary" />
      </VeoTooltip>
    `,
  }),
}

export const AllPlacements: Story = {
  render: () => ({
    components: { VeoTooltip, VeoButton },
    template: `
      <div style="display: flex; gap: 3rem; align-items: center; flex-wrap: wrap;">
        <VeoTooltip content="Tooltip acima"   placement="top">
          <VeoButton label="Top" variant="secondary" size="sm" />
        </VeoTooltip>
        <VeoTooltip content="Tooltip abaixo"  placement="bottom">
          <VeoButton label="Bottom" variant="secondary" size="sm" />
        </VeoTooltip>
        <VeoTooltip content="Tooltip à esquerda" placement="left">
          <VeoButton label="Left" variant="secondary" size="sm" />
        </VeoTooltip>
        <VeoTooltip content="Tooltip à direita" placement="right">
          <VeoButton label="Right" variant="secondary" size="sm" />
        </VeoTooltip>
      </div>
    `,
  }),
}
