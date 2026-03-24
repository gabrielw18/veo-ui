import { ref } from 'vue'

import { VeoPagination } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoPagination> = {
  title: 'Data/Pagination',
  component: VeoPagination,
  argTypes: {
    total:        { control: 'number' },
    perPage:      { control: 'number' },
    siblingCount: { control: 'number' },
    showEdges:    { control: 'boolean' },
  },
  args: { total: 120, perPage: 10, siblingCount: 1 },
}

export default meta
type Story = StoryObj<typeof VeoPagination>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoPagination },
    setup() { const page = ref(1); return { args, page } },
    template: `
      <div style="padding: 2rem;">
        <VeoPagination v-bind="args" v-model="page" />
        <p style="margin-top:12px;font-size:13px;color:#5A6A8A">Página {{ page }}</p>
      </div>
    `,
  }),
}

export const ManyPages: Story = {
  args: { total: 500, perPage: 10 },
  render: (args) => ({
    components: { VeoPagination },
    setup() { const page = ref(5); return { args, page } },
    template: `<div style="padding:2rem"><VeoPagination v-bind="args" v-model="page" /></div>`,
  }),
}

export const FewPages: Story = {
  args: { total: 30, perPage: 10 },
  render: (args) => ({
    components: { VeoPagination },
    setup() { const page = ref(1); return { args, page } },
    template: `<div style="padding:2rem"><VeoPagination v-bind="args" v-model="page" /></div>`,
  }),
}
