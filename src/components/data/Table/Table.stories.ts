import { ref } from 'vue'

import { VeoPagination } from '@/components/data/Pagination'
import { VeoBadge } from '@/components/primitives/Badge'

import { VeoTable } from '.'

import type { TableColumn } from './Table.types'
import type { Meta } from '@storybook/vue3-vite'

const columns: TableColumn[] = [
  { key: 'name',   label: 'Modelo',  sortable: true },
  { key: 'year',   label: 'Ano',     sortable: true, width: '80px',  align: 'center' },
  { key: 'price',  label: 'Preço',   sortable: true, width: '140px', align: 'right'  },
  { key: 'status', label: 'Status',  width: '140px' },
]

const rows: Record<string, unknown>[] = [
  { id: '1', name: 'Toyota Corolla XEi 2.0',    year: 2022, price: 148900, status: 'published' },
  { id: '2', name: 'Honda Civic Touring',        year: 2021, price: 129900, status: 'pending'   },
  { id: '3', name: 'Hyundai HB20 Comfort',       year: 2023, price: 79900,  status: 'draft'     },
  { id: '4', name: 'Chevrolet Onix Plus LT',     year: 2020, price: 69900,  status: 'sold'      },
  { id: '5', name: 'Volkswagen Polo Highline',   year: 2022, price: 99900,  status: 'published' },
]

const statusLabel: Record<string, string> = {
  published: 'Publicado', pending: 'Ag. publicação', draft: 'Rascunho', sold: 'Vendido',
}
const statusVariant: Record<string, 'default' | 'green' | 'yellow' | 'red' | 'purple'> = {
  published: 'green', pending: 'yellow', draft: 'default', sold: 'purple',
}

const meta: Meta = {
  title: 'Data/Table',
  decorators: [
    () => ({ template: '<div style="padding:1.5rem"><story /></div>' }),
  ],
}

export default meta

export const Playground = {
  render: () => ({
    components: { VeoTable, VeoBadge },
    setup() { return { columns, rows, statusLabel, statusVariant } },
    template: `
      <VeoTable :columns="columns" :rows="rows">
        <template #cell-price="{ value }">
          <span style="font-family:var(--veo-font-mono);color:var(--veo-brand-default)">
            {{ new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL',maximumFractionDigits:0}).format(value) }}
          </span>
        </template>
        <template #cell-status="{ value }">
          <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
        </template>
      </VeoTable>
    `,
  }),
}

export const WithSelection = {
  render: () => ({
    components: { VeoTable, VeoBadge },
    setup() {
      const selected = ref<Record<string, unknown>[]>([])
      return { columns, rows, statusLabel, statusVariant, selected }
    },
    template: `
      <div>
        <p style="font-size:13px;color:#5A6A8A;margin:0 0 12px">{{ selected.length }} selecionados</p>
        <VeoTable :columns="columns" :rows="rows" selectable v-model:selected-rows="selected">
          <template #cell-status="{ value }">
            <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
          </template>
        </VeoTable>
      </div>
    `,
  }),
}

export const Loading = {
  render: () => ({
    components: { VeoTable },
    setup() { return { columns, rows } },
    template: `<VeoTable :columns="columns" :rows="rows" loading />`,
  }),
}

export const Empty = {
  render: () => ({
    components: { VeoTable },
    setup() { return { columns } },
    template: `<VeoTable :columns="columns" :rows="[]" />`,
  }),
}

export const WithPagination = {
  render: () => ({
    components: { VeoTable, VeoBadge, VeoPagination },
    setup() {
      const page = ref(1)
      return { columns, rows, statusLabel, statusVariant, page }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:1rem">
        <VeoTable :columns="columns" :rows="rows">
          <template #cell-status="{ value }">
            <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
          </template>
        </VeoTable>
        <VeoPagination v-model="page" :total="47" :per-page="5" />
      </div>
    `,
  }),
}
