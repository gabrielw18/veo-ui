import { ref } from 'vue'

import { VeoSelect } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const options = [
  { label: 'São Paulo', value: 'sp' },
  { label: 'Rio de Janeiro', value: 'rj' },
  { label: 'Minas Gerais', value: 'mg' },
  { label: 'Bahia', value: 'ba' },
]

const meta: Meta<typeof VeoSelect> = {
  title: 'Forms/Select',
  component: VeoSelect,
  argTypes: {
    label:          { control: 'text' },
    placeholder:    { control: 'text' },
    state:          { control: 'select', options: ['default', 'error', 'success'] },
    disabled:       { control: 'boolean' },
    helperText:     { control: 'text' },
    showHelperText: { control: 'boolean' },
  },
  args: {
    label:       'Estado',
    placeholder: 'Selecione um estado',
    options,
  },
}

export default meta
type Story = StoryObj<typeof VeoSelect>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoSelect },
    setup() { const v = ref(''); return { args, v } },
    template: `<VeoSelect v-bind="args" v-model="v" style="max-width: 320px;" />`,
  }),
}

export const AllStates: Story = {
  render: () => ({
    components: { VeoSelect },
    setup() { const v = ref('sp'); return { v, options } },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem; max-width: 320px;">
        <VeoSelect v-model="v" label="Default" placeholder="Selecione" :options="options" />
        <VeoSelect v-model="v" label="Error" state="error" helper-text="Campo obrigatório" :options="options" />
        <VeoSelect v-model="v" label="Success" state="success" helper-text="Valor válido" :options="options" />
        <VeoSelect v-model="v" label="Disabled" disabled :options="options" />
      </div>
    `,
  }),
}
