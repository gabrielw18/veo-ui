import { VeoMenuItem } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoMenuItem> = {
  title: 'UI/MenuItem',
  component: VeoMenuItem,

  parameters: {
    docs: {
      description: {
        component: 'Navigation menu item with icon, label, optional badge and arrow. Hover state is CSS-driven; `active` marks the current route.',
      },
    },
  },

  decorators: [
    () => ({ template: '<div style="width: 220px;"><story /></div>' }),
  ],

  argTypes: {
    icon:            { control: 'text' },
    iconWeight:      { control: 'select', options: ['Linear', 'Bold', 'BoldDuotone', 'Outline', 'LineDuotone', 'Broken'] },
    badge:           { control: 'text' },
    showBadgeBullet: { control: 'boolean' },
  },

  args: {
    label:      'Menu',
    icon:       'Widget5',
    iconWeight: 'Bold',
    active:     false,
    disabled:   false,
    showArrow:  false,
    badge:           '',
    showBadgeBullet: true,
  },
}

export default meta

type Story = StoryObj<typeof VeoMenuItem>

export const Playground: Story = {}

export const AllStates: Story = {
  render: () => ({
    components: { VeoMenuItem },
    template: `
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <VeoMenuItem label="Default"  icon="Widget5" />
        <VeoMenuItem label="Active"   icon="Widget5" :active="true" />
        <VeoMenuItem label="Disabled" icon="Widget5" :disabled="true" />
      </div>
    `,
  }),
}

export const WithArrow: Story = {
  render: () => ({
    components: { VeoMenuItem },
    template: `
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <VeoMenuItem label="Collapsed" icon="FolderOpen" :show-arrow="true" />
        <VeoMenuItem label="Expanded"  icon="FolderOpen" :show-arrow="true" :active="true" />
      </div>
    `,
  }),
}

export const WithBadge: Story = {
  render: () => ({
    components: { VeoMenuItem },
    template: `
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <VeoMenuItem label="Notificações" icon="Bell"      badge="3" />
        <VeoMenuItem label="Mensagens"    icon="ChatRound" badge="New" :active="true" />
      </div>
    `,
  }),
}
