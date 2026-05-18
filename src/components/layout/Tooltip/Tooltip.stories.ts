import { VeoButton } from '@/components/primitives/Button'

import { VeoTooltip } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoTooltip> = {
  title: 'Layout/Tooltip',
  component: VeoTooltip,

  parameters: {
    docs: {
      description: {
        component:
          'Hover/focus tooltip with 4 placements. Use `strategy="floating"` + `tone="subtle"` for collapsed sidebars and icon-only actions (Teleport + fixed, above overflow).',
      },
    },
  },

  argTypes: {
    content:   { control: 'text' },
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    strategy:  { control: 'select', options: ['inline', 'floating'] },
    tone:      { control: 'select', options: ['default', 'subtle'] },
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

export const FloatingSubtle: Story = {
  args: {
    content: 'Dashboard',
    placement: 'right',
    strategy: 'floating',
    tone: 'subtle',
  },
  render: (args) => ({
    components: { VeoTooltip, VeoButton },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; width: 3.5rem; padding: 0.5rem; background: var(--veo-bg-overlay); border: 1px solid var(--veo-border-default); border-radius: 8px;">
        <VeoTooltip v-bind="args">
          <VeoButton leading-icon="Home" variant="ghost" size="sm" aria-label="Dashboard" />
        </VeoTooltip>
      </div>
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
