import { VeoBadge } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'


const meta: Meta<typeof VeoBadge> = {
  title: 'Primitives/Badge',
  component: VeoBadge,

  parameters: {
    docs: {
      description: {
        component: 'Small status indicator used to label items with a color-coded category or state. Supports color variants, semantic status variants, 3 sizes, and an optional bullet.',
      },
    },
  },

  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'green', 'yellow', 'red', 'purple', 'blue', 'success', 'warning', 'error', 'info', 'neutral'],
    },
    size: {
      control: 'radio',
      options: ['lg', 'md', 'sm'],
    },
    label: { control: 'text' },
    showBullet: { control: 'boolean' },
  },

  args: {
    variant: 'default',
    size: 'md',
    label: 'Badge',
    showBullet: true,
  },
}

export default meta

type Story = StoryObj<typeof VeoBadge>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoBadge },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div style="display: flex; gap: 0.5rem; align-items: center;">
          <VeoBadge variant="default" label="Default" size="lg" />
          <VeoBadge variant="green"   label="Green"   size="lg" />
          <VeoBadge variant="yellow"  label="Yellow"  size="lg" />
          <VeoBadge variant="red"     label="Red"     size="lg" />
          <VeoBadge variant="purple"  label="Purple"  size="lg" />
        </div>
        <div style="display: flex; gap: 0.5rem; align-items: center;">
          <VeoBadge variant="default" label="Default" />
          <VeoBadge variant="green"   label="Green" />
          <VeoBadge variant="yellow"  label="Yellow" />
          <VeoBadge variant="red"     label="Red" />
          <VeoBadge variant="purple"  label="Purple" />
        </div>
        <div style="display: flex; gap: 0.5rem; align-items: center;">
          <VeoBadge variant="default" label="Default" size="sm" />
          <VeoBadge variant="green"   label="Green"   size="sm" />
          <VeoBadge variant="yellow"  label="Yellow"  size="sm" />
          <VeoBadge variant="red"     label="Red"     size="sm" />
          <VeoBadge variant="purple"  label="Purple"  size="sm" />
        </div>
      </div>
    `,
  }),
}

export const SemanticVariants: Story = {
  render: () => ({
    components: { VeoBadge },
    parameters: {
      docs: {
        description: {
          story: 'Semantic variants map to theme status tokens (`--veo-status-*`) instead of fixed colors, so they follow the active theme.',
        },
      },
    },
    template: `
      <div style="display: flex; gap: 0.5rem; align-items: center;">
        <VeoBadge variant="success" label="Success" />
        <VeoBadge variant="warning" label="Warning" />
        <VeoBadge variant="error"   label="Error" />
        <VeoBadge variant="info"    label="Info" />
        <VeoBadge variant="neutral" label="Neutral" />
      </div>
    `,
  }),
}
