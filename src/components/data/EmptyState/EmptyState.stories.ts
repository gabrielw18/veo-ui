import { VeoButton } from '@/components/primitives/Button'

import { VeoEmptyState } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoEmptyState> = {
  title: 'Data/EmptyState',
  component: VeoEmptyState,
  argTypes: {
    icon:         { control: 'text' },
    title:        { control: 'text' },
    description:  { control: 'text' },
    actionLabel:  { control: 'text' },
  },
  args: {
    icon:        'Document',
    title:       'Nenhum resultado encontrado',
    description: 'Tente ajustar os filtros ou adicione novos itens.',
    actionLabel: 'Adicionar item',
  },
  decorators: [
    () => ({ template: '<div style="border:1px solid #E2E8F4;border-radius:8px;max-width:480px;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoEmptyState>

export const Playground: Story = {}

export const WithCustomAction: Story = {
  render: () => ({
    components: { VeoEmptyState, VeoButton },
    template: `
      <VeoEmptyState icon="Car" title="Sem veículos no estoque" description="Cadastre seu primeiro veículo para começar.">
        <template #actions>
          <VeoButton label="Cadastrar veículo" leading-icon="AddCircle" />
        </template>
      </VeoEmptyState>
    `,
  }),
}

export const WithoutIcon: Story = {
  args: { icon: undefined, title: 'Sem resultados', description: 'Nenhum item corresponde à sua busca.' },
}
