import { VeoInput } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'


const meta: Meta<typeof VeoInput> = {
  title: 'Primitives/Input',
  component: VeoInput,

  parameters: {
    docs: {
      description: {
        component: 'Text input field with label, helper text, optional trailing icon, and validation states (default, error, success, disabled).',
      },
    },
  },

  decorators: [
    () => ({ template: '<div style="width: 280px;"><story /></div>' }),
  ],

  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'error', 'success'],
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
    },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    trailingIcon: { control: 'text' },
    disabled: { control: 'boolean' },
    showHelperText: { control: 'boolean' },
  },

  args: {
    state: 'default',
    type: 'text',
    label: 'Label',
    placeholder: 'Placeholder',
    helperText: 'Helper text',
    trailingIcon: 'Eye',
    disabled: false,
    showHelperText: true,
  },
}

export default meta

type Story = StoryObj<typeof VeoInput>

export const Playground: Story = {}

export const AllStates: Story = {
  render: () => ({
    components: { VeoInput },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem; width: 280px;">
        <VeoInput
          label="Label"
          placeholder="Placeholder"
          helper-text="Helper text"
          trailing-icon="Eye"
          state="default"
        />
        <VeoInput
          label="Label"
          placeholder="Placeholder"
          helper-text="Helper text"
          trailing-icon="Eye"
          state="error"
        />
        <VeoInput
          label="Label"
          placeholder="Placeholder"
          helper-text="Helper text"
          trailing-icon="Eye"
          state="success"
        />
        <VeoInput
          label="Label"
          placeholder="Placeholder"
          helper-text="Helper text"
          trailing-icon="Eye"
          :disabled="true"
        />
      </div>
    `,
  }),
}

export const WithoutIcon: Story = {
  args: {
    trailingIcon: undefined,
  },
}

export const WithoutHelperText: Story = {
  args: {
    showHelperText: false,
    helperText: undefined,
  },
}

export const ErrorState: Story = {
  args: {
    state: 'error',
    helperText: 'Este campo é obrigatório.',
  },
}

export const SuccessState: Story = {
  args: {
    state: 'success',
    helperText: 'Valor válido!',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
