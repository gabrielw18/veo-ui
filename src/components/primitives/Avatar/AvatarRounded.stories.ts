import { VeoAvatarRounded } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoAvatarRounded> = {
  title: 'Primitives/AvatarRounded',
  component: VeoAvatarRounded,

  parameters: {
    docs: {
      description: {
        component: 'Circular avatar in 3 sizes supporting photo or initials fallback, with an optional online status indicator.',
      },
    },
  },

  argTypes: {
    size:       { control: 'radio', options: ['sm', 'md', 'lg'] },
    src:        { control: 'text' },
    initials:   { control: 'text' },
    showStatus: { control: 'boolean' },
  },

  args: {
    initials:   'GA',
    size:       'lg',
    showStatus: false,
  },
}

export default meta

type Story = StoryObj<typeof VeoAvatarRounded>

export const Playground: Story = {}

export const AllSizes: Story = {
  render: () => ({
    components: { VeoAvatarRounded },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div style="display: flex; gap: 1rem; align-items: center;">
          <VeoAvatarRounded size="sm" initials="GA" />
          <VeoAvatarRounded size="md" initials="GA" />
          <VeoAvatarRounded size="lg" initials="GA" />
        </div>
        <div style="display: flex; gap: 1rem; align-items: center;">
          <VeoAvatarRounded size="sm" initials="GA" :show-status="true" />
          <VeoAvatarRounded size="md" initials="GA" :show-status="true" />
          <VeoAvatarRounded size="lg" initials="GA" :show-status="true" />
        </div>
      </div>
    `,
  }),
}
