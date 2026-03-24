import { VeoDivider } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoDivider> = {
  title: 'Primitives/Divider',
  component: VeoDivider,

  parameters: {
    docs: {
      description: {
        component: 'Horizontal or vertical separator line. Supports an optional centered text label.',
      },
    },
  },

  argTypes: {
    label:    { control: 'text' },
    vertical: { control: 'boolean' },
  },

  args: {
    label:    '',
    vertical: false,
  },
}

export default meta

type Story = StoryObj<typeof VeoDivider>

export const Playground: Story = {}

export const WithLabel: Story = {
  args: { label: 'ou' },
}

export const Vertical: Story = {
  render: () => ({
    components: { VeoDivider },
    template: `
      <div style="display: flex; align-items: center; gap: 1rem; height: 40px;">
        <span>Item 1</span>
        <VeoDivider vertical />
        <span>Item 2</span>
        <VeoDivider vertical />
        <span>Item 3</span>
      </div>
    `,
  }),
}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoDivider },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem; max-width: 400px;">
        <VeoDivider />
        <VeoDivider label="ou continue com" />
        <div style="display: flex; align-items: center; gap: 1rem; height: 32px;">
          <span style="font-size: 13px;">Left</span>
          <VeoDivider vertical />
          <span style="font-size: 13px;">Right</span>
        </div>
      </div>
    `,
  }),
}
