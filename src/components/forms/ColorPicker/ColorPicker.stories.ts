import { ref } from 'vue'

import { VeoColorPicker } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const brandPresets = [
  '#2F6FED',
  '#2350C8',
  '#0096AA',
  '#16A34A',
  '#D97706',
  '#DC2626',
  '#7C3AED',
  '#0D1A36',
]

const meta: Meta<typeof VeoColorPicker> = {
  title: 'Forms/ColorPicker',
  component: VeoColorPicker,

  decorators: [
    () => ({ template: '<div style="width: 320px;"><story /></div>' }),
  ],

  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'error', 'success'],
    },
    disabled: { control: 'boolean' },
    showHelperText: { control: 'boolean' },
  },

  args: {
    label: 'Brand color',
    helperText: 'Hex value used for theme customization',
    state: 'default',
    disabled: false,
    showHelperText: true,
  },
}

export default meta

type Story = StoryObj<typeof VeoColorPicker>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoColorPicker },
    setup() {
      const color = ref('#2F6FED')
      return { args, color }
    },
    template: `
      <VeoColorPicker v-bind="args" v-model="color" />
    `,
  }),
}

export const AllStates: Story = {
  render: () => ({
    components: { VeoColorPicker },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <VeoColorPicker label="Default" helper-text="Default state" state="default" />
        <VeoColorPicker label="Error" helper-text="Invalid color" state="error" />
        <VeoColorPicker label="Success" helper-text="Color saved" state="success" />
        <VeoColorPicker label="Disabled" helper-text="Not editable" :disabled="true" />
      </div>
    `,
  }),
}

export const WithPresets: Story = {
  render: () => ({
    components: { VeoColorPicker },
    setup() {
      const color = ref('#2F6FED')
      return { color, brandPresets }
    },
    template: `
      <VeoColorPicker
        v-model="color"
        label="Primary color"
        :presets="brandPresets"
        helper-text="Pick from presets or enter a hex value"
      />
    `,
  }),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    helperText: 'Color editing is disabled',
  },
}
