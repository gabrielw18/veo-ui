import { ref } from 'vue'

import { VeoToggle } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoToggle> = {
  title: 'Forms/Toggle',
  component: VeoToggle,
  argTypes: {
    label:       { control: 'text' },
    disabled:    { control: 'boolean' },
    helperText:     { control: 'text' },
    showHelperText: { control: 'boolean' },
    state:          { control: 'select', options: ['default', 'error', 'success'] },
  },
  args: { label: 'Ativar notificações', disabled: false },
}

export default meta
type Story = StoryObj<typeof VeoToggle>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoToggle },
    setup() { const v = ref(false); return { args, v } },
    template: `<VeoToggle v-bind="args" v-model="v" />`,
  }),
}

export const AllStates: Story = {
  render: () => ({
    components: { VeoToggle },
    setup() {
      const a = ref(false), b = ref(true), c = ref(false)
      return { a, b, c }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <VeoToggle v-model="a" label="Desligado" />
        <VeoToggle v-model="b" label="Ligado" />
        <VeoToggle v-model="c" label="Desabilitado" disabled />
      </div>
    `,
  }),
}
