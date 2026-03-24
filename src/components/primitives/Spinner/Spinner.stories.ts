import { VeoSpinner } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoSpinner> = {
  title: 'Primitives/Spinner',
  component: VeoSpinner,

  parameters: {
    docs: {
      description: {
        component: 'Animated loading indicator. Use inside buttons, cards, or page-level loading states.',
      },
    },
  },

  argTypes: {
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: 'select',
      options: ['default', 'white', 'muted', 'brand'],
    },
  },

  args: {
    size:    'md',
    variant: 'default',
  },
}

export default meta

type Story = StoryObj<typeof VeoSpinner>

export const Playground: Story = {}

export const AllSizes: Story = {
  render: () => ({
    components: { VeoSpinner },
    template: `
      <div style="display: flex; gap: 1.5rem; align-items: center;">
        <VeoSpinner size="sm" />
        <VeoSpinner size="md" />
        <VeoSpinner size="lg" />
      </div>
    `,
  }),
}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoSpinner },
    template: `
      <div style="display: flex; gap: 1.5rem; align-items: center;">
        <VeoSpinner variant="default" />
        <VeoSpinner variant="muted" />
        <div style="background: #2F6FED; padding: 8px; border-radius: 6px;">
          <VeoSpinner variant="white" />
        </div>
      </div>
    `,
  }),
}
