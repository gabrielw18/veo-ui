import { VeoIconBox } from '.'

import type { IconBoxVariant, IconWeight } from './IconBox.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const VARIANTS: IconBoxVariant[] = ['blue', 'green', 'amber', 'red', 'purple', 'ghost']
const WEIGHTS: IconWeight[]      = ['Linear', 'Bold', 'BoldDuotone', 'Outline', 'LineDuotone', 'Broken']

const meta: Meta<typeof VeoIconBox> = {
  title: 'Primitives/IconBox',
  component: VeoIconBox,

  parameters: {
    docs: {
      description: {
        component: 'Icon container with semitransparent colored background in 5 color variants, or ghost (no background).',
      },
    },
  },

  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    weight:  { control: 'select', options: WEIGHTS },
    icon:    { control: 'text' },
  },

  args: {
    variant: 'blue',
    icon:    'AddSquare',
    weight:  'Linear',
  },
}

export default meta

type Story = StoryObj<typeof VeoIconBox>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoIconBox },
    setup: () => ({ variants: VARIANTS }),
    template: `
      <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
        <VeoIconBox v-for="v in variants" :key="v" :variant="v" icon="AddSquare" />
      </div>
    `,
  }),
}
