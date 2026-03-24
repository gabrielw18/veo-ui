import { VeoMenuSection } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'


const meta: Meta<typeof VeoMenuSection> = {
  title: 'UI/MenuSection',
  component: VeoMenuSection,

  decorators: [
    () => ({ template: '<div style="width: 220px;"><story /></div>' }),
  ],

  args: {
    label: 'Menu',
  },
}

export default meta

type Story = StoryObj<typeof VeoMenuSection>

export const Playground: Story = {}

export const InContext: Story = {
  render: () => ({
    components: { VeoMenuSection },
    template: `
      <div style="display: flex; flex-direction: column;">
        <VeoMenuSection label="Navigation" />
        <VeoMenuSection label="Settings" />
      </div>
    `,
  }),
}
