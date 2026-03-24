import { ref } from 'vue'

import { VeoCheckbox } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoCheckbox> = {
  title: 'Forms/Checkbox',
  component: VeoCheckbox,
  argTypes: {
    label:         { control: 'text' },
    disabled:      { control: 'boolean' },
    indeterminate: { control: 'boolean' },
  },
  args: { label: 'Aceitar termos de uso', disabled: false },
}

export default meta
type Story = StoryObj<typeof VeoCheckbox>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoCheckbox },
    setup() { const v = ref(false); return { args, v } },
    template: `<VeoCheckbox v-bind="args" v-model="v" />`,
  }),
}

export const AllStates: Story = {
  render: () => ({
    components: { VeoCheckbox },
    setup() {
      const a = ref(false), b = ref(true)
      return { a, b }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <VeoCheckbox v-model="a" label="Desmarcado" />
        <VeoCheckbox v-model="b" label="Marcado" />
        <VeoCheckbox :model-value="false" label="Indeterminado" :indeterminate="true" />
        <VeoCheckbox :model-value="false" label="Desabilitado" disabled />
        <VeoCheckbox :model-value="true"  label="Marcado + Desabilitado" disabled />
      </div>
    `,
  }),
}
