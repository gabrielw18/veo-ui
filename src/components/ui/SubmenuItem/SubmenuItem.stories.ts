import { VeoSubmenuItem } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'


const meta: Meta<typeof VeoSubmenuItem> = {
  title: 'UI/SubmenuItem',
  component: VeoSubmenuItem,

  decorators: [
    () => ({ template: '<div style="width: 220px;"><story /></div>' }),
  ],

  argTypes: {
    active:   { control: 'boolean' },
    disabled: { control: 'boolean' },
  },

  args: {
    label:    'Submenu',
    active:   false,
    disabled: false,
  },
}

export default meta

type Story = StoryObj<typeof VeoSubmenuItem>

export const Playground: Story = {}

export const AllStates: Story = {
  render: () => ({
    components: { VeoSubmenuItem },
    template: `
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <VeoSubmenuItem label="Default"  />
        <VeoSubmenuItem label="Active"   :active="true" />
        <VeoSubmenuItem label="Disabled" :disabled="true" />
      </div>
    `,
  }),
}
