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
          'Text input with label, helper text, optional leading/trailing icons and validation states. '
          + 'Supports pattern masks via **maska** (`mask` prop, tokens: `#` digit · `@` letter · `*` any) '
          + 'and an ATM-style BRL currency input (`currency` prop).',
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
    mask: { control: 'text' },
    unmasked: { control: 'boolean' },
    currency: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    leadingIcon: { control: 'text' },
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
    currency: false,
    unmasked: false,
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
          leading-icon="User"
          trailing-icon="Eye"
          state="default"
        />
        <VeoInput
          label="Label"
          placeholder="Placeholder"
          helper-text="Helper text"
          leading-icon="User"
          trailing-icon="Eye"
          state="error"
        />
        <VeoInput
          label="Label"
          placeholder="Placeholder"
          helper-text="Helper text"
          leading-icon="User"
          trailing-icon="Eye"
          state="success"
        />
        <VeoInput
          label="Label"
          placeholder="Placeholder"
          helper-text="Helper text"
          leading-icon="User"
          trailing-icon="Eye"
          :disabled="true"
        />
      </div>
    `,
  }),
}

export const WithoutIcon: Story = {
  args: {
    leadingIcon: undefined,
    trailingIcon: undefined,
  },
}

export const WithLeadingIcon: Story = {
  args: {
    leadingIcon: 'User',
    trailingIcon: undefined,
    placeholder: 'Placeholder',
  },
}

export const WithBothIcons: Story = {
  render: () => ({
    components: { VeoInput },
    setup() {
      const password = ref('')
      return { password }
    },
    template: `
      <VeoInput
        v-model="password"
        label="Password"
        placeholder="Enter your password"
        type="password"
        leading-icon="Key"
        trailing-icon="Eye"
        helper-text="Leading + trailing icons (e.g. key + visibility toggle in app)"
      />
    `,
  }),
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
      const cpf = ref('')
      const phone = ref('')
      const cardNumber = ref('')
      return { cpf, phone, cardNumber }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <VeoInput
          v-model="cpf"
          label="CPF (unmasked model)"
          mask="###.###.###-##"
          placeholder="000.000.000-00"
          unmasked
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue (digits only): {{ cpf }}
        </p>

        <VeoInput
          v-model="phone"
          label="Telefone (unmasked model)"
          :mask="['(##) ####-####', '(##) #####-####']"
          placeholder="(00) 00000-0000"
          unmasked
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue (digits only): {{ phone }}
        </p>

        <VeoInput
          v-model="cardNumber"
          label="Card number (masked model)"
          mask="#### #### #### ####"
          placeholder="0000 0000 0000 0000"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue (masked): {{ cardNumber }}
        </p>
      </div>
    `,
  }),
}

export const WithCurrencyMask: Story = {
  render: () => ({
    components: { VeoInput },
    setup() {
      const price = ref(0)
      return { price }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <VeoInput
          v-model="price"
          label="Preço (R$)"
          currency
          placeholder="0,00"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue (centavos): {{ price }}
        </p>
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          Em reais: R$ {{ (price / 100).toFixed(2) }}
        </p>
      </div>
    `,
  }),
}
