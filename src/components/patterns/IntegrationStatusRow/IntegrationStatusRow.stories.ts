import { getCurrentInstance } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'
import { VeoUI, mergeMessages, ptBR } from '@/locale'

import { VeoIntegrationStatusRow } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoIntegrationStatusRow> = {
  title:     'Patterns/IntegrationStatusRow',
  component: VeoIntegrationStatusRow,
  argTypes:  {
    status: { control: 'select', options: ['active', 'error', 'inactive', 'syncing'] },
  },
  args:      {
    name:          'Slack',
    slug:          'slack',
    status:        'active',
    primaryStat:   { value: 12, label: 'Connected workspaces' },
    lastSyncLabel: 'Last sync · 5 min ago',
  },
  decorators: [
    () => ({ template: '<div style="max-width:640px;padding:1rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoIntegrationStatusRow>

export const Playground: Story = {}

export const WithToggleAndChips: Story = {
  render: (args) => ({
    components: { VeoIntegrationStatusRow, VeoBadge },
    setup:      () => ({ args }),
    template:   `
      <VeoIntegrationStatusRow v-bind="args">
        <template #chips>
          <VeoBadge label="Modo teste" variant="yellow" size="sm" />
          <VeoBadge label="ERP → Loja" variant="default" size="sm" />
        </template>
      </VeoIntegrationStatusRow>
    `,
  }),
  args: {
    showToggle:  true,
    enabled:     true,
    description: 'Títulos, descrições e tags',
    primaryStat: { value: 'Semanal', label: 'Agendamento' },
  },
}

export const AllStatuses: Story = {
  render: () => ({
    components: { VeoIntegrationStatusRow },
    template: `
      <div style="display:flex;flex-direction:column;gap:0.75rem;max-width:640px;padding:1rem">
        <VeoIntegrationStatusRow name="Slack" slug="slack" status="active"
          :primary-stat="{ value: 12, label: 'Workspaces' }" last-sync-label="Last sync · 5 min ago" />
        <VeoIntegrationStatusRow name="GitHub" slug="github" status="syncing"
          :primary-stat="{ value: 8, label: 'Repos' }" last-sync-label="Sync in progress…" />
        <VeoIntegrationStatusRow name="Stripe" slug="stripe" status="error"
          :primary-stat="{ value: 0, label: 'Accounts' }"
          error-message="Token expired. Reconnect your account." />
        <VeoIntegrationStatusRow name="HubSpot" slug="hubspot" status="inactive"
          :primary-stat="{ value: 0, label: 'Pipelines' }" />
      </div>
    `,
  }),
}

export const WithLocalizedStatus: Story = {
  args: {
    status:      'inactive',
    statusLabel: 'Indisponível',
  },
}
export const ConfigureOnly: Story = {
  args: {
    status:      'active',
    statusLabel: 'Ativo',
    showToggle:  true,
    enabled:     true,
    hideSync:    true,
  },
}

export const ToggleDisabled: Story = {
  args: {
    status:         'active',
    showToggle:     true,
    enabled:        true,
    toggleDisabled: true,
    description:    'Persistência em andamento — toggle bloqueado até concluir.',
  },
}

export const WithLocaleOverride: Story = {
  args: {
    status: 'active',
    // statusLabel de propósito omitido: o rótulo abaixo ("Ligado") vem do
    // locale injetado via VeoUI, não de override por-instância.
  },
  decorators: [
    () => ({
      setup() {
        const app = getCurrentInstance()?.appContext.app
        app?.use(VeoUI, { locale: mergeMessages(ptBR, { integrationStatus: { active: 'Ligado' } }) })
        return {}
      },
      template: '<story />',
    }),
  ],
}
