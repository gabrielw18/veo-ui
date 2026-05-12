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
    label:   'Billing cadence',
    options: [
      { value: 'monthly',  label: 'Monthly', description: 'Invoiced each billing cycle' },
      { value: 'annual',   label: 'Annual', description: 'Discounted yearly commitment' },
      { value: 'contract', label: 'Multi-year', disabled: true },
    ],
    modelValue: 'annual',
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
      { value: 'published', label: 'Published' },
      { value: 'draft',     label: 'Draft' },
      { value: 'archived',  label: 'Archived' },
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
  args: { helperText: 'Choose how billing renewals should behave for new workspaces.' },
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
