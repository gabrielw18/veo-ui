import { computed, ref, type Ref } from 'vue'

import type { TableSortDirection } from '@/components/data/Table/Table.types'

export interface UseTableStateOptions<T extends Record<string, unknown>, F extends Record<string, unknown>> {
  rows: Ref<T[]>
  rowKey?: keyof T
  perPage?: number
  initialSort?: { key: string; direction: Exclude<TableSortDirection, null> }
  initialFilters?: F
  filterFn?: (row: T, filters: F) => boolean
}

export function useTableState<
  T extends Record<string, unknown>,
  F extends Record<string, unknown> = Record<string, unknown>,
>(options: UseTableStateOptions<T, F>) {
  const sortKey = ref<string | undefined>(options.initialSort?.key)
  const sortDirection = ref<TableSortDirection>(options.initialSort?.direction ?? null)
  const page = ref(1)
  const perPage = options.perPage ?? 10
  const filters = ref({ ...(options.initialFilters ?? {}) }) as Ref<F>
  const selectedRows = ref<T[]>([]) as Ref<T[]>

  const filteredRows = computed(() => {
    const rows = options.rows.value
    if (!options.filterFn) return rows
    return rows.filter((row) => options.filterFn!(row, filters.value))
  })

  const sortedRows = computed(() => {
    const rows = filteredRows.value
    const key = sortKey.value
    const direction = sortDirection.value
    if (!key || !direction) return rows

    return [...rows].sort((a, b) => {
      const av = a[key as keyof T]
      const bv = b[key as keyof T]
      if (av == null && bv == null) return 0
      if (av == null) return 1
      if (bv == null) return -1
      if (typeof av === 'number' && typeof bv === 'number') {
        return direction === 'asc' ? av - bv : bv - av
      }
      const cmp = String(av).localeCompare(String(bv))
      return direction === 'asc' ? cmp : -cmp
    })
  })

  const total = computed(() => sortedRows.value.length)

  const paginatedRows = computed(() => {
    const start = (page.value - 1) * perPage
    return sortedRows.value.slice(start, start + perPage)
  })

  function onSort(key: string, direction: TableSortDirection) {
    sortKey.value = direction ? key : undefined
    sortDirection.value = direction
    page.value = 1
  }

  function setFilter<K extends keyof F>(key: K, value: F[K]) {
    filters.value = { ...filters.value, [key]: value }
    page.value = 1
  }

  function setFilters(next: Partial<F>) {
    filters.value = { ...filters.value, ...next }
    page.value = 1
  }

  function resetFilters() {
    filters.value = { ...(options.initialFilters ?? {}) } as F
    page.value = 1
  }

  return {
    sortKey,
    sortDirection,
    onSort,
    page,
    perPage,
    total,
    paginatedRows,
    filteredRows,
    sortedRows,
    filters,
    setFilter,
    setFilters,
    resetFilters,
    selectedRows,
  }
}
