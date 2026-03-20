import { VeoIcon } from '.'

import type { IconVariant, IconWeight } from './Icon.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const VARIANTS: IconVariant[] = ['default', 'muted', 'blue', 'green', 'amber', 'red', 'purple']
const WEIGHTS: IconWeight[]   = ['Linear', 'Bold', 'BoldDuotone', 'Outline', 'LineDuotone', 'Broken']

const meta: Meta<typeof VeoIcon> = {
  title: 'Primitives/Icon',
  component: VeoIcon,

  parameters: {
    docs: {
      description: {
        component: 'Semantic color wrapper for icons from `@solar-icons/vue`. Pass the icon name via `icon` and optionally `weight` and `size`.',
      },
    },
  },

  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    weight:  { control: 'select', options: WEIGHTS },
    icon:    { control: 'text' },
    size:    { control: 'number' },
  },

  args: {
    variant: 'blue',
    icon:    'AddSquare',
    weight:  'Bold',
    size:    20,
  },
}

export default meta

type Story = StoryObj<typeof VeoIcon>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoIcon },
    setup: () => ({ variants: VARIANTS }),
    template: `
      <div style="display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap;">
        <div v-for="v in variants" :key="v" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
          <VeoIcon :variant="v" icon="AddSquare" />
          <span style="font-size: 11px; color: #888;">{{ v }}</span>
        </div>
      </div>
    `,
  }),
}

export const AllWeights: Story = {
  render: () => ({
    components: { VeoIcon },
    setup: () => ({ weights: WEIGHTS }),
    template: `
      <div style="display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap;">
        <div v-for="w in weights" :key="w" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
          <VeoIcon variant="blue" icon="Home" :weight="w" />
          <span style="font-size: 11px; color: #888;">{{ w }}</span>
        </div>
      </div>
    `,
  }),
}
