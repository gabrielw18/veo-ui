import { computed, ref } from 'vue'

import { VeoPagination } from '@/components/data/Pagination'
import { VeoBadge } from '@/components/primitives/Badge'

import { VeoTable } from '.'

import type { TableColumn, TableSortDirection } from './Table.types'
import type { Meta } from '@storybook/vue3-vite'

const columns: TableColumn[] = [
  { key: 'name',   label: 'Name',   sortable: true },
  { key: 'date',   label: 'Date',   sortable: true, width: '100px', align: 'center' },
  { key: 'amount', label: 'Amount', sortable: true, width: '140px', align: 'right'  },
  { key: 'status', label: 'Status', width: '140px' },
]

const allRows: Record<string, unknown>[] = [
  { id: '1', name: 'Enterprise plan',  date: '2024-03-15', amount: 148900, status: 'active'    },
  { id: '2', name: 'Professional plan', date: '2024-02-20', amount: 129900, status: 'pending'   },
  { id: '3', name: 'Starter plan',     date: '2024-04-01', amount: 79900,  status: 'draft'     },
  { id: '4', name: 'Add-on bundle',    date: '2024-01-10', amount: 69900,  status: 'archived'  },
  { id: '5', name: 'Annual renewal',   date: '2024-03-28', amount: 99900,  status: 'active'    },
  { id: '6', name: 'Team seats',       date: '2024-05-02', amount: 45900,  status: 'active'    },
  { id: '7', name: 'API usage',        date: '2024-04-18', amount: 32000,  status: 'pending'   },
]

const statusLabel: Record<string, string> = {
  active: 'Active', pending: 'Pending', draft: 'Draft', archived: 'Archived',
}
const statusVariant: Record<string, 'default' | 'green' | 'yellow' | 'red' | 'purple'> = {
  active: 'green', pending: 'yellow', draft: 'default', archived: 'purple',
}

function sortRows(
  rows: Record<string, unknown>[],
  key: string | undefined,
  direction: TableSortDirection,
): Record<string, unknown>[] {
  if (!key || !direction) return rows
  return [...rows].sort((a, b) => {
    const av = a[key]
    const bv = b[key]
    if (av == null && bv == null) return 0
    if (av == null) return 1
    if (bv == null) return -1
    if (typeof av === 'number' && typeof bv === 'number') {
      return direction === 'asc' ? av - bv : bv - av
    }
    const cmp = String(av).localeCompare(String(bv))
    return direction === 'asc' ? cmp : -cmp
  })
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
    setup() { return { columns, rows: allRows, statusLabel, statusVariant } },
    template: `
      <VeoTable :columns="columns" :rows="rows">
        <template #cell-amount="{ value }">
          <span style="font-family:var(--veo-font-mono);color:var(--veo-brand-default)">
            {{ new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(value) }}
          </span>
        </template>
        <template #cell-status="{ value }">
          <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
        </template>
      </VeoTable>
    `,
  }),
}

export const WithSorting = {
  render: () => ({
    components: { VeoTable, VeoBadge },
    setup() {
      const sortKey = ref<string | undefined>(undefined)
      const sortDirection = ref<TableSortDirection>(null)
      const sortedRows = computed(() =>
        sortRows(allRows, sortKey.value, sortDirection.value),
      )

      function onSort(key: string, direction: TableSortDirection) {
        sortKey.value = direction ? key : undefined
        sortDirection.value = direction
      }

      return { columns, sortedRows, statusLabel, statusVariant, sortKey, sortDirection, onSort }
    },
    template: `
      <VeoTable
        :columns="columns"
        :rows="sortedRows"
        :sort-key="sortKey"
        :sort-direction="sortDirection"
        @sort="onSort"
      >
        <template #cell-amount="{ value }">
          <span style="font-family:var(--veo-font-mono);color:var(--veo-brand-default)">
            {{ new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(value) }}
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
      return { columns, rows: allRows, statusLabel, statusVariant, selected }
    },
    template: `
      <div>
        <p style="font-size:13px;color:var(--veo-text-muted);margin:0 0 12px">{{ selected.length }} selected</p>
        <VeoTable :columns="columns" :rows="rows" selectable v-model:selected-rows="selected">
          <template #cell-status="{ value }">
            <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
          </template>
        </VeoTable>
      </div>
    `,
  }),
}

export const InteractiveRows = {
  render: () => ({
    components: { VeoTable, VeoBadge },
    setup() {
      const lastClicked = ref<string | null>(null)
      function onRowClick(row: Record<string, unknown>) {
        lastClicked.value = String(row.name)
      }
      return { columns, rows: allRows, statusLabel, statusVariant, lastClicked, onRowClick }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:1rem">
        <p style="font-size:13px;color:var(--veo-text-muted);margin:0">
          Linhas focáveis via Tab; Enter/Espaço disparam o clique. Último clicado: {{ lastClicked ?? '—' }}
        </p>
        <VeoTable :columns="columns" :rows="rows" interactive-rows @row-click="onRowClick">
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
    setup() { return { columns, rows: allRows } },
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
      const perPage = 3
      const paginatedRows = computed(() => {
        const start = (page.value - 1) * perPage
        return allRows.slice(start, start + perPage)
      })
      return { columns, paginatedRows, statusLabel, statusVariant, page, perPage, total: allRows.length }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:1rem">
        <VeoTable :columns="columns" :rows="paginatedRows">
          <template #cell-amount="{ value }">
            <span style="font-family:var(--veo-font-mono);color:var(--veo-brand-default)">
              {{ new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(value) }}
            </span>
          </template>
          <template #cell-status="{ value }">
            <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
          </template>
        </VeoTable>
        <VeoPagination v-model="page" :total="total" :per-page="perPage" />
      </div>
    `,
  }),
}
