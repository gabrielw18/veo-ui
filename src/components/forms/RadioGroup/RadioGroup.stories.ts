import { ref } from 'vue'

import { VeoRadioGroup } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoRadioGroup> = {
  title: 'Forms/RadioGroup',
  component: VeoRadioGroup,
  argTypes: {
    orientation:    { control: 'radio', options: ['vertical', 'horizontal'] },
    disabled:       { control: 'boolean' },
    state:          { control: 'select', options: ['default', 'error', 'success'] },
    helperText:     { control: 'text' },
    showHelperText: { control: 'boolean' },
  },
  args: {
    label:   'Câmbio',
    options: [
      { value: 'manual',     label: 'Manual' },
      { value: 'automatico', label: 'Automático', description: 'CVT ou torque converter' },
      { value: 'cvt',        label: 'CVT', disabled: true },
    ],
    modelValue: 'automatico',
  },
  decorators: [
    () => ({ template: '<div style="max-width: 360px; padding: 1.5rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoRadioGroup>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoRadioGroup },
    setup() {
      const value = ref(args.modelValue)
      return { args, value }
    },
    template: `<VeoRadioGroup v-bind="args" v-model="value" />`,
  }),
}

export const Horizontal: Story = {
  args: {
    label:       'Status',
    orientation: 'horizontal',
    options: [
      { value: 'published', label: 'Publicado' },
      { value: 'draft',     label: 'Rascunho' },
      { value: 'sold',      label: 'Vendido' },
    ],
    modelValue: 'published',
  },
  render: (args) => ({
    components: { VeoRadioGroup },
    setup() {
      const value = ref(args.modelValue)
      return { args, value }
    },
    template: `<VeoRadioGroup v-bind="args" v-model="value" />`,
  }),
}

export const WithHelper: Story = {
  args: { helperText: 'Selecione o tipo de câmbio do veículo' },
}

export const WithError: Story = {
  args: {
    state:      'error',
    helperText: 'Selecione uma opção',
    modelValue: undefined,
  },
}

export const Disabled: Story = {
  args: { disabled: true },
}
