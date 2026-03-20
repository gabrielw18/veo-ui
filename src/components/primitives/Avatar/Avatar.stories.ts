import { VeoAvatar } from '.'

import type { AvatarSize } from './Avatar.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const SIZES: AvatarSize[] = [16, 20, 24, 32, 38, 48, 56, 64]

const meta: Meta<typeof VeoAvatar> = {
  title: 'Primitives/Avatar',
  component: VeoAvatar,

  parameters: {
    docs: {
      description: {
        component: 'Square avatar supporting photo or initials fallback, in 8 sizes with an optional online status indicator.',
      },
    },
  },

  argTypes: {
    size:       { control: 'select', options: SIZES },
    src:        { control: 'text' },
    initials:   { control: 'text' },
    showStatus: { control: 'boolean' },
  },

  args: {
    initials:   'GA',
    size:       48,
    showStatus: false,
  },
}

export default meta

type Story = StoryObj<typeof VeoAvatar>

export const Playground: Story = {}

export const AllSizes: Story = {
  render: () => ({
    components: { VeoAvatar },
    setup: () => ({ sizes: SIZES }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div style="display: flex; gap: 1rem; align-items: flex-end;">
          <VeoAvatar v-for="s in sizes" :key="s" :size="s" initials="GA" />
        </div>
        <div style="display: flex; gap: 1rem; align-items: flex-end;">
          <VeoAvatar v-for="s in sizes" :key="s" :size="s" initials="GA" :show-status="true" />
        </div>
      </div>
    `,
  }),
}
