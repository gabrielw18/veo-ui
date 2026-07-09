import { computed, ref } from 'vue'

import { VeoPagination } from '@/components/data/Pagination'
import { VeoTable } from '@/components/data/Table'
import { VeoSelect } from '@/components/forms/Select'
import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'

import { VeoTableSection } from '.'

import type { TableColumn } from '@/components/data/Table/Table.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const columns: TableColumn[] = [
  { key: 'name',   label: 'Plano',  sortable: true },
  { key: 'date',   label: 'Data',   width: '120px', align: 'center' },
  { key: 'amount', label: 'Valor',  width: '140px', align: 'right'  },
  { key: 'status', label: 'Status', width: '140px' },
]

const rows: Record<string, unknown>[] = [
  { id: '1', name: 'Enterprise plan',   date: '2024-03-15', amount: 'R$ 1.489', status: 'active'   },
  { id: '2', name: 'Professional plan', date: '2024-02-20', amount: 'R$ 1.299', status: 'pending'  },
  { id: '3', name: 'Starter plan',      date: '2024-04-01', amount: 'R$ 799',   status: 'draft'    },
  { id: '4', name: 'Annual renewal',    date: '2024-03-28', amount: 'R$ 999',   status: 'active'   },
]

const statusLabel: Record<string, string> = {
  active: 'Ativo', pending: 'Pendente', draft: 'Rascunho',
}
const statusVariant: Record<string, 'default' | 'green' | 'yellow'> = {
  active: 'green', pending: 'yellow', draft: 'default',
}

const statusOptions = [
  { label: 'Todos', value: '' },
  { label: 'Ativo', value: 'active' },
  { label: 'Pendente', value: 'pending' },
]

const meta: Meta<typeof VeoTableSection> = {
  title: 'Patterns/TableSection',
  component: VeoTableSection,
  args: {
    title: 'Histórico de cobranças',
    subtitle: 'Cada linha é um lote processado pelo worker.',
    gap: 'md',
  },
  argTypes: {
    gap: { control: 'select', options: ['sm', 'md', 'lg'] },
    titleTag: { control: 'select', options: ['h2', 'h3', 'h4'] },
  },
  decorators: [
    () => ({ template: '<div style="padding:1.5rem;max-width:820px"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoTableSection>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoTableSection, VeoTable, VeoBadge },
    setup() { return { args, columns, rows, statusLabel, statusVariant } },
    template: `
      <VeoTableSection v-bind="args">
        <VeoTable :columns="columns" :rows="rows">
          <template #cell-status="{ value }">
            <VeoBadge :variant="statusVariant[value]" :label="statusLabel[value]" />
          </template>
        </VeoTable>
      </VeoTableSection>
    `,
  }),
}

export const Full: Story = {
  render: () => ({
    components: { VeoTableSection, VeoTable, VeoBadge, VeoButton, VeoSelect, VeoPagination },
    setup() {
      const status = ref('')
      const page = ref(1)
      return { columns, rows, statusLabel, statusVariant, statusOptions, status, page }
    },
    template: `
      <VeoTableSection
        title="Histórico de cobranças"
        subtitle="Filtros, ações e paginação com espaçamento padronizado."
      >
        <template #actions>
          <VeoButton label="Exportar" variant="ghost" />
          <VeoButton label="Nova cobrança" variant="primary" />
        </template>

        <template #filters>
          <VeoSelect v-model="status" label="Status" :options="statusOptions" style="min-width:160px" />
        </template>
        <template #filter-actions>
          <VeoButton label="Atualizar" variant="secondary" />
        </template>

        <VeoTable :columns="columns" :rows="rows">
          <template #cell-status="{ value }">
            <VeoBadge :variant="statusVariant[value]" :label="statusLabel[value]" />
          </template>
        </VeoTable>

        <template #footer>
          <span style="font-size:var(--veo-font-size-sm);color:var(--veo-text-muted)">4 de 128 resultados</span>
          <VeoPagination v-model="page" :total="128" :per-page="4" />
        </template>
      </VeoTableSection>
    `,
  }),
}

export const TitleOnly: Story = {
  render: () => ({
    components: { VeoTableSection, VeoTable, VeoBadge },
    setup() { return { columns, rows, statusLabel, statusVariant } },
    template: `
      <VeoTableSection title="Cobranças recentes">
        <VeoTable :columns="columns" :rows="rows">
          <template #cell-status="{ value }">
            <VeoBadge :variant="statusVariant[value]" :label="statusLabel[value]" />
          </template>
        </VeoTable>
      </VeoTableSection>
    `,
  }),
}

export const WithBulkActions: Story = {
  render: () => ({
    components: { VeoTableSection, VeoTable, VeoBadge, VeoButton, VeoSelect },
    setup() {
      const selected = ref<unknown[]>([rows[0], rows[1]])
      const status = ref('')
      const selectedCount = computed(() => selected.value.length)
      return { columns, rows, statusLabel, statusVariant, statusOptions, selected, status, selectedCount }
    },
    template: `
      <VeoTableSection title="Cobranças" subtitle="Selecione linhas para ações em massa." :selected-count="selectedCount">
        <template #filters>
          <VeoSelect v-model="status" label="Status" :options="statusOptions" style="min-width:160px" />
        </template>
        <template #bulk-actions>
          <VeoButton label="Arquivar" variant="secondary" />
          <VeoButton label="Excluir" variant="danger" />
        </template>

        <VeoTable v-model:selected-rows="selected" :columns="columns" :rows="rows" selectable>
          <template #cell-status="{ value }">
            <VeoBadge :variant="statusVariant[value]" :label="statusLabel[value]" />
          </template>
        </VeoTable>
      </VeoTableSection>
    `,
  }),
}

export const FooterOnly: Story = {
  render: () => ({
    components: { VeoTableSection, VeoTable, VeoBadge, VeoPagination },
    setup() {
      const page = ref(1)
      return { columns, rows, statusLabel, statusVariant, page }
    },
    template: `
      <VeoTableSection>
        <VeoTable :columns="columns" :rows="rows">
          <template #cell-status="{ value }">
            <VeoBadge :variant="statusVariant[value]" :label="statusLabel[value]" />
          </template>
        </VeoTable>
        <template #footer>
          <span style="font-size:var(--veo-font-size-sm);color:var(--veo-text-muted)">Página {{ page }}</span>
          <VeoPagination v-model="page" :total="40" :per-page="4" />
        </template>
      </VeoTableSection>
    `,
  }),
}
