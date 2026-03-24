import { VeoInput } from '@/components/forms/Input'
import { VeoAvatar } from '@/components/primitives/Avatar'
import { VeoButton } from '@/components/primitives/Button'

import { VeoTopbar } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoTopbar> = {
  title: 'Layout/Topbar',
  component: VeoTopbar,
  argTypes: {
    title:      { control: 'text' },
    showBorder: { control: 'boolean' },
  },
  args: {
    title:      'Estoque de Veículos',
    showBorder: true,
  },
  decorators: [
    () => ({ template: '<div style="background:var(--veo-bg-base)"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoTopbar>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoTopbar, VeoButton, VeoAvatar },
    setup: () => ({ args }),
    template: `
      <VeoTopbar v-bind="args">
        <template #trailing>
          <VeoButton variant="ghost" leading-icon="Bell" size="md" />
          <VeoAvatar initials="JS" :size="32" />
        </template>
      </VeoTopbar>
    `,
  }),
}

export const WithSearch: Story = {
  render: () => ({
    components: { VeoTopbar, VeoButton, VeoInput },
    template: `
      <VeoTopbar>
        <template #leading>
          <VeoButton variant="ghost" leading-icon="AltArrowLeft" size="md" />
          <span style="font-weight:600;font-size:0.875rem;color:var(--veo-text-primary)">Voltar</span>
        </template>
        <VeoInput placeholder="Buscar veículos..." leading-icon="MagnifyingGlass" style="max-width:360px;width:100%" />
        <template #trailing>
          <VeoButton variant="secondary" leading-icon="FilterLinear" label="Filtros" size="md" />
        </template>
      </VeoTopbar>
    `,
  }),
}
