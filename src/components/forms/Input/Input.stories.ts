import { ref } from 'vue'

import { VeoInput } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoInput> = {
  title: 'Forms/Input',
  component: VeoInput,

  parameters: {
    docs: {
      description: {
        component:
          'Text input with label, helper text, optional trailing icon, validation states (default, error, success, disabled). Optional IMask via `mask` (vue-imask); otherwise a native `<input>`.',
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
    maskModel: {
      control: 'select',
      options: ['masked', 'unmasked', 'typed'],
    },
    mask: { control: 'object' },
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
    maskModel: 'masked',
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

export const WithPatternMask: Story = {
  render: () => ({
    components: { VeoInput },
    setup() {
      const value = ref('')
      const mask = { mask: '0000 0000 0000 0000', lazy: true }
      return { value, mask }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <VeoInput
          v-model="value"
          label="Card number"
          :mask="mask"
          placeholder="0000 0000 0000 0000"
          mask-model="masked"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">modelValue: {{ value }}</p>
      </div>
    `,
  }),
}
