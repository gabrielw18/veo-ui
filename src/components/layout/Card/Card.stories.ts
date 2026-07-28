import { VeoButton } from '@/components/primitives/Button'

import { VeoCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoCard> = {
  title: 'Layout/Card',
  component: VeoCard,

  parameters: {
    docs: {
      description: {
        component: 'Surface container with optional header, body, and footer. Supports loading overlay and style modifiers.',
      },
    },
  },

  argTypes: {
    title:       { control: 'text' },
    caption:     { control: 'text' },
    loading:     { control: 'boolean' },
    noPadding:   { control: 'boolean' },
    transparent: { control: 'boolean' },
    flat:        { control: 'boolean' },
  },

  args: {
    title:   'Título do Card',
    caption: 'Subtítulo ou descrição do conteúdo',
  },

  decorators: [
    () => ({ template: '<div style="max-width: 480px; padding: 2rem;"><story /></div>' }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoCard>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoCard },
    setup: () => ({ args }),
    template: `
      <VeoCard v-bind="args">
        <p style="margin: 0; font-size: 14px; color: #5A6A8A;">Conteúdo do card vai aqui.</p>
      </VeoCard>
    `,
  }),
}

export const WithActions: Story = {
  render: () => ({
    components: { VeoCard, VeoButton },
    template: `
      <VeoCard title="Gestão de portais" caption="Configure seus portais de anúncio">
        <template #header-actions>
          <VeoButton label="Adicionar" leading-icon="AddCircle" size="sm" />
        </template>
        <p style="margin: 0; font-size: 14px; color: #5A6A8A;">Nenhum portal configurado.</p>
      </VeoCard>
    `,
  }),
}

export const WithFooter: Story = {
  render: () => ({
    components: { VeoCard, VeoButton },
    template: `
      <VeoCard title="Confirmar ação">
        <p style="margin: 0; font-size: 14px; color: #5A6A8A;">Tem certeza que deseja continuar?</p>
        <template #footer>
          <div style="display: flex; gap: 8px; justify-content: flex-end;">
            <VeoButton label="Cancelar" variant="secondary" size="sm" />
            <VeoButton label="Confirmar" variant="primary" size="sm" />
          </div>
        </template>
      </VeoCard>
    `,
  }),
}

export const Loading: Story = {
  args: { loading: true },
  render: (args) => ({
    components: { VeoCard },
    setup: () => ({ args }),
    template: `
      <VeoCard v-bind="args" title="Carregando dados">
        <p style="margin: 0; font-size: 14px; color: #5A6A8A;">Conteúdo oculto enquanto carrega.</p>
      </VeoCard>
    `,
  }),
}

export const Clicavel: Story = {
  args: {
    clickable: true,
    title:     'Aguardando você',
    caption:   'Card inteiro é alvo de clique — cursor pointer e Enter/Espaço.',
  },
  render: (args) => ({
    components: { VeoCard },
    setup: () => ({ args }),
    template: `
      <VeoCard v-bind="args">
        <p style="margin: 0; font-size: 14px; color: #5A6A8A;">Conteúdo do card vai aqui.</p>
      </VeoCard>
    `,
  }),
}
