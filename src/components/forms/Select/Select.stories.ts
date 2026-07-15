import { ref } from 'vue'

import { VeoSelect } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const options = [
  { label: 'São Paulo', value: 'sp' },
  { label: 'Rio de Janeiro', value: 'rj' },
  { label: 'Minas Gerais', value: 'mg' },
  { label: 'Bahia', value: 'ba' },
  { label: 'Safetti', value: 'safetti' },
]

const meta: Meta<typeof VeoSelect> = {
  title: 'Forms/Select',
  component: VeoSelect,
  argTypes: {
    label:          { control: 'text' },
    placeholder:    { control: 'text' },
    state:          { control: 'select', options: ['default', 'error', 'success'] },
    size:           { control: 'select', options: ['sm', 'md'] },
    disabled:       { control: 'boolean' },
    helperText:     { control: 'text' },
    showHelperText: { control: 'boolean' },
    teleport:       { control: 'boolean' },
  },
  args: {
    label:       'Estado',
    placeholder: 'Selecione um estado',
    options,
    size:        'md',
    teleport:    true,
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
        <VeoSelect v-model="v" label="Compacto" size="sm" :options="options" />
      </div>
    `,
  }),
}

/** Reproduz o caso Configurações: max-width no root + lista custom (sem UI nativa). */
export const InsideCard: Story = {
  render: () => ({
    components: { VeoSelect },
    setup() { const v = ref('safetti'); return { v, options } },
    template: `
      <div style="border:1px solid var(--veo-border-default);border-radius:12px;padding:1.25rem;max-width:560px;background:var(--veo-bg-surface)">
        <h3 style="margin:0 0 1rem;font-size:1rem">Integração Bling → Shopify</h3>
        <VeoSelect v-model="v" label="Loja" :options="options" style="max-width: 320px" />
        <p style="margin:1.5rem 0 0;text-align:center;color:var(--veo-text-muted);font-size:0.875rem">
          Integração não configurada
        </p>
      </div>
    `,
  }),
}
