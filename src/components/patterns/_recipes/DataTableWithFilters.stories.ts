import { computed, ref } from 'vue'

import { VeoPagination } from '@/components/data/Pagination'
import { VeoTable } from '@/components/data/Table'
import { VeoDatePicker } from '@/components/forms/DatePicker'
import { VeoInput } from '@/components/forms/Input'
import { VeoSelect } from '@/components/forms/Select'
import { VeoTableToolbar } from '@/components/patterns/TableToolbar'
import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'
import { useTableState } from '@/composables/useTableState'

import type { TableColumn } from '@/components/data/Table/Table.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

interface InvoiceRow extends Record<string, unknown> {
  id: string
  name: string
  dueDate: string
  amount: number
  status: string
}

interface InvoiceFilters extends Record<string, unknown> {
  search: string
  status: string
  dueRange: Date[] | null
}

const columns: TableColumn<InvoiceRow>[] = [
  { key: 'name',    label: 'Invoice',  sortable: true },
  { key: 'dueDate', label: 'Due date', sortable: true, width: '120px' },
  { key: 'amount',  label: 'Amount',   sortable: true, width: '140px', align: 'right' },
  { key: 'status',  label: 'Status',   width: '120px' },
]

const allRows = ref<InvoiceRow[]>([
  { id: '1', name: 'INV-1042', dueDate: '2024-03-15', amount: 148900, status: 'paid'    },
  { id: '2', name: 'INV-1043', dueDate: '2024-04-02', amount: 129900, status: 'pending' },
  { id: '3', name: 'INV-1044', dueDate: '2024-04-18', amount: 79900,  status: 'draft'   },
  { id: '4', name: 'INV-1045', dueDate: '2024-05-01', amount: 69900,  status: 'overdue' },
  { id: '5', name: 'INV-1046', dueDate: '2024-05-12', amount: 99900,  status: 'paid'    },
  { id: '6', name: 'INV-1047', dueDate: '2024-05-20', amount: 45900,  status: 'pending' },
  { id: '7', name: 'INV-1048', dueDate: '2024-06-03', amount: 32000,  status: 'draft'   },
])

const statusLabel: Record<string, string> = {
  paid: 'Paid', pending: 'Pending', draft: 'Draft', overdue: 'Overdue',
}
const statusVariant: Record<string, 'default' | 'green' | 'yellow' | 'red' | 'purple'> = {
  paid: 'green', pending: 'yellow', draft: 'default', overdue: 'red',
}

const statusOptions = [
  { value: '', label: 'All statuses' },
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'draft', label: 'Draft' },
  { value: 'overdue', label: 'Overdue' },
]

function filterInvoices(row: InvoiceRow, filters: InvoiceFilters): boolean {
  const search = filters.search.trim().toLowerCase()
  if (search && !row.name.toLowerCase().includes(search)) return false
  if (filters.status && row.status !== filters.status) return false

  const range = filters.dueRange
  if (range?.length === 2 && range[0] && range[1]) {
    const due = new Date(row.dueDate)
    const start = new Date(range[0].getFullYear(), range[0].getMonth(), range[0].getDate())
    const end = new Date(range[1].getFullYear(), range[1].getMonth(), range[1].getDate(), 23, 59, 59)
    if (due < start || due > end) return false
  }

  return true
}

const meta: Meta = {
  title: 'Recipes/DataTableWithFilters',
  parameters: {
    docs: {
      description: {
        story: 'Composable recipe: VeoTableToolbar + useTableState + VeoTable + VeoPagination for sort, filter and pagination.',
      },
    },
  },
  decorators: [
    () => ({ template: '<div style="padding:1.5rem;max-width:960px"><story /></div>' }),
  ],
}

export default meta

type Story = StoryObj

export const Invoices: Story = {
  render: () => ({
    components: {
      VeoTable,
      VeoPagination,
      VeoTableToolbar,
      VeoInput,
      VeoSelect,
      VeoDatePicker,
      VeoBadge,
      VeoButton,
    },
    setup() {
      const table = useTableState<InvoiceRow, InvoiceFilters>({
        rows: allRows,
        perPage: 3,
        initialFilters: { search: '', status: '', dueRange: null },
        filterFn: filterInvoices,
      })

      const dueRange = computed({
        get: () => table.filters.value.dueRange,
        set: (value: Date[] | null) => table.setFilter('dueRange', value),
      })

      return {
        columns,
        table,
        statusLabel,
        statusVariant,
        statusOptions,
        dueRange,
      }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:1rem">
        <VeoTableToolbar :selected-count="table.selectedRows.length">
          <template #leading>
            <strong style="font-size:14px;color:var(--veo-text-primary)">Invoices</strong>
          </template>
          <template #filters>
            <VeoInput
              :model-value="table.filters.search"
              placeholder="Search invoices…"
              leading-icon="Magnifer"
              style="min-width:180px"
              @update:model-value="table.setFilter('search', $event)"
            />
            <VeoSelect
              :model-value="table.filters.status"
              :options="statusOptions"
              placeholder="Status"
              style="min-width:140px"
              @update:model-value="table.setFilter('status', $event)"
            />
            <VeoDatePicker
              v-model="dueRange"
              placeholder="Due date range"
              :range="true"
              :show-helper-text="false"
              style="min-width:220px"
            />
          </template>
          <template #actions>
            <VeoButton variant="secondary" leading-icon="Export" label="Export" size="sm" />
          </template>
          <template #bulk-actions>
            <VeoButton variant="ghost" label="Archive" size="sm" />
          </template>
        </VeoTableToolbar>

        <VeoTable
          :columns="columns"
          :rows="table.paginatedRows"
          selectable
          v-model:selected-rows="table.selectedRows"
          :sort-key="table.sortKey"
          :sort-direction="table.sortDirection"
          @sort="table.onSort"
        >
          <template #cell-amount="{ value }">
            <span style="font-family:var(--veo-font-mono);color:var(--veo-brand-default)">
              {{ new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value) }}
            </span>
          </template>
          <template #cell-status="{ value }">
            <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
          </template>
        </VeoTable>

        <VeoPagination
          v-model="table.page"
          :total="table.total"
          :per-page="table.perPage"
        />
      </div>
    `,
  }),
}
