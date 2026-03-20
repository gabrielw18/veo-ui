import { VeoAvatarStack } from '.'

import type { AvatarStackItem } from './AvatarStack.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const AVATARS: AvatarStackItem[] = [
  { initials: 'GA' },
  { initials: 'JD' },
  { initials: 'MK' },
  { initials: 'SR' },
]

const meta: Meta<typeof VeoAvatarStack> = {
  title: 'Primitives/AvatarStack',
  component: VeoAvatarStack,

  parameters: {
    docs: {
      description: {
        component: 'Overlapping stack of circular avatars in 3 sizes.',
      },
    },
  },

  argTypes: {
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },

  args: {
    avatars: AVATARS,
    size:    'lg',
  },
}

export default meta

type Story = StoryObj<typeof VeoAvatarStack>

export const Playground: Story = {}

export const AllSizes: Story = {
  render: () => ({
    components: { VeoAvatarStack },
    setup: () => ({ avatars: AVATARS }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <VeoAvatarStack :avatars="avatars" size="lg" />
        <VeoAvatarStack :avatars="avatars" size="md" />
        <VeoAvatarStack :avatars="avatars" size="sm" />
      </div>
    `,
  }),
}
