import { ref } from 'vue'

import { VeoTextarea } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoTextarea> = {
  title: 'Forms/Textarea',
  component: VeoTextarea,
  argTypes: {
    label:           { control: 'text' },
    placeholder:     { control: 'text' },
    rows:            { control: 'number' },
    maxlength:       { control: 'number' },
    showCount:       { control: 'boolean' },
    state:           { control: 'select', options: ['default', 'error', 'success'] },
    disabled:        { control: 'boolean' },
    resize:          { control: 'select', options: ['none', 'vertical', 'horizontal', 'both'] },
    helperText:     { control: 'text' },
    showHelperText: { control: 'boolean' },
  },
  args: {
    label:       'Descrição',
    placeholder: 'Describe this item with goals, constraints, and reviewers.',
    rows:        4,
  },
  decorators: [
    () => ({ template: '<div style="max-width: 400px; padding: 1rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoTextarea>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoTextarea },
    setup() { const v = ref(''); return { args, v } },
    template: `<VeoTextarea v-bind="args" v-model="v" />`,
  }),
}

export const WithCharCount: Story = {
  args: { maxlength: 200, showCount: true },
  render: (args) => ({
    components: { VeoTextarea },
    setup() { const v = ref(''); return { args, v } },
    template: `<VeoTextarea v-bind="args" v-model="v" />`,
  }),
}

export const AllStates: Story = {
  render: () => ({
    components: { VeoTextarea },
    setup() { const v = ref(''); return { v } },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <VeoTextarea v-model="v" label="Default" placeholder="Digite..." />
        <VeoTextarea v-model="v" label="Error" state="error" helper-text="Campo obrigatório" />
        <VeoTextarea v-model="v" label="Disabled" disabled placeholder="Desabilitado" />
      </div>
    `,
  }),
}
