import { VeoCard } from '../../layout/Card'
import { VeoBadge } from '../../primitives/Badge'
import { VeoButton } from '../../primitives/Button'

import { VeoPage } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoPage> = {
  title:      'Patterns/Page',
  component:  VeoPage,
  parameters: { layout: 'fullscreen' },
  args:       {
    title:   'Aprovar SEO',
    caption: 'Propostas de título, descrição e tags dos produtos novos.',
  },
}

export default meta
type Story = StoryObj<typeof VeoPage>

const SECOES = `
  <VeoCard>Primeira seção</VeoCard>
  <VeoCard>Segunda seção</VeoCard>
  <VeoCard>Terceira seção</VeoCard>
`

export const Playground: Story = {
  render: (args) => ({
    components: { VeoPage, VeoCard },
    setup:      () => ({ args }),
    template:   `<VeoPage v-bind="args">${SECOES}</VeoPage>`,
  }),
}

export const ComAcoes: Story = {
  render: (args) => ({
    components: { VeoPage, VeoCard, VeoButton },
    setup:      () => ({ args }),
    template:   `
      <VeoPage v-bind="args">
        <template #actions><VeoButton label="Novo produto" /></template>
        ${SECOES}
      </VeoPage>
    `,
  }),
}

export const ComMeta: Story = {
  render: (args) => ({
    components: { VeoPage, VeoCard, VeoBadge },
    setup:      () => ({ args }),
    template:   `
      <VeoPage v-bind="args">
        <template #meta><VeoBadge label="Bling conectado" /></template>
        ${SECOES}
      </VeoPage>
    `,
  }),
}

export const SemHeader: Story = {
  args:   { title: undefined, caption: undefined },
  render: (args) => ({
    components: { VeoPage, VeoCard },
    setup:      () => ({ args }),
    template:   `<VeoPage v-bind="args">${SECOES}</VeoPage>`,
  }),
}

export const Fluid: Story = {
  args:   { fluid: true },
  render: (args) => ({
    components: { VeoPage, VeoCard },
    setup:      () => ({ args }),
    template:   `<VeoPage v-bind="args">${SECOES}</VeoPage>`,
  }),
}

export const ComBarraInferior: Story = {
  args:   { reserveBottomBar: true },
  render: (args) => ({
    components: { VeoPage, VeoCard },
    setup:      () => ({ args }),
    template:   `<VeoPage v-bind="args">${SECOES}</VeoPage>`,
  }),
}

export const HeaderCustomizado: Story = {
  render: (args) => ({
    components: { VeoPage, VeoCard },
    setup:      () => ({ args }),
    template:   `
      <VeoPage v-bind="args">
        <template #header><h1>Header próprio, fora do padrão</h1></template>
        ${SECOES}
      </VeoPage>
    `,
  }),
}
