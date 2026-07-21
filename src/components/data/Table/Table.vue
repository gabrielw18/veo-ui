<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed } from 'vue'

import { VeoEmptyState } from '@/components/data/EmptyState'
import { VeoSkeleton } from '@/components/data/Skeleton'
import { VeoCheckbox } from '@/components/forms/Checkbox'
import { VeoIcon } from '@/components/primitives/Icon'
import { useVeoLocale } from '@/locale'

import type { TableColumn, TableEmits, TableProps, TableSortDirection } from './Table.types'

const props = withDefaults(defineProps<TableProps<T>>(), {
  rowKey:          'id',
  emptyTitle:      'Nenhum resultado',
  selectedRows:    () => [],
  interactiveRows: false,
})

const emit = defineEmits<TableEmits<T>>()

const { t } = useVeoLocale()

const emptyDescription = computed(() => props.emptyDescription ?? t('table.emptyDescription'))

function getCellValue(row: T, col: TableColumn<T>) {
  if (col.render) return col.render(row, col)
  return row[col.key]
}

function onSort(col: TableColumn<T>) {
  if (!col.sortable) return
  let next: TableSortDirection = 'asc'
  if (props.sortKey === col.key) {
    next = props.sortDirection === 'asc' ? 'desc' : props.sortDirection === 'desc' ? null : 'asc'
  }
  emit('sort', col.key, next)
}

function sortIcon(col: TableColumn<T>) {
  if (props.sortKey !== col.key) return 'SortVertical'
  if (props.sortDirection === 'asc')  return 'AltArrowUp'
  if (props.sortDirection === 'desc') return 'AltArrowDown'
  return 'SortVertical'
}

const allSelected = computed(() =>
  props.rows.length > 0 && props.selectedRows!.length === props.rows.length,
)

function getRowId(row: T): unknown {
  return row[props.rowKey as keyof T]
}

function findSelectedIndex(row: T): number {
  const id = getRowId(row)
  return (props.selectedRows ?? []).findIndex(
    (selected) => getRowId(selected as T) === id,
  )
}

function toggleAll(val: boolean | unknown[]) {
  emit('update:selectedRows', val === true ? [...props.rows] : [])
}

function toggleRow(row: T) {
  const current = [...(props.selectedRows ?? [])]
  const idx = findSelectedIndex(row)
  if (idx === -1) current.push(row)
  else current.splice(idx, 1)
  emit('update:selectedRows', current)
}

function isSelected(row: T) {
  return findSelectedIndex(row) !== -1
}

function onRowKeydown(e: KeyboardEvent, row: T) {
  if (!props.interactiveRows) return
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
    e.preventDefault()
    emit('row-click', row)
  }
}
</script>

<template>
  <div class="veo-table-wrapper">
    <table class="veo-table">
      <thead class="veo-table__head">
        <tr>
          <th v-if="selectable" class="veo-table__th -check">
            <VeoCheckbox
              :model-value="allSelected"
              :indeterminate="(selectedRows?.length ?? 0) > 0 && !allSelected"
              aria-label="Selecionar todos"
              @change="toggleAll"
            />
          </th>
          <th
            v-for="col in columns"
            :key="col.key"
            class="veo-table__th"
            :class="[
              col.sortable && '-sortable',
              col.align && `-align-${col.align}`,
            ]"
            :style="col.width ? { width: col.width } : undefined"
            :aria-sort="sortKey === col.key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : undefined"
            @click="onSort(col)"
          >
            <span class="veo-table__th-content">
              <slot :name="`header-${col.key}`" :column="col">{{ col.label }}</slot>
              <VeoIcon
                v-if="col.sortable"
                :icon="sortIcon(col)"
                :size="12"
                class="veo-table__sort-icon"
                aria-hidden="true"
              />
            </span>
          </th>
        </tr>
      </thead>

      <tbody class="veo-table__body">
        <!-- Loading rows -->
        <template v-if="loading">
          <tr v-for="i in 5" :key="`sk-${i}`" class="veo-table__row">
            <td v-if="selectable" class="veo-table__td -check">
              <VeoSkeleton variant="rect" width="16" height="16" />
            </td>
            <td v-for="col in columns" :key="col.key" class="veo-table__td">
              <VeoSkeleton variant="text" :width="col.width ?? '80%'" height="14" />
            </td>
          </tr>
        </template>

        <!-- Empty state -->
        <template v-else-if="!rows.length">
          <tr>
            <td :colspan="columns.length + (selectable ? 1 : 0)" class="veo-table__empty">
              <slot name="empty">
                <VeoEmptyState
                  icon="Document"
                  :title="emptyTitle"
                  :description="emptyDescription"
                />
              </slot>
            </td>
          </tr>
        </template>

        <!-- Data rows -->
        <template v-else>
          <tr
            v-for="row in rows"
            :key="String(row[rowKey] ?? Math.random())"
            class="veo-table__row"
            :class="[isSelected(row) && '-selected', interactiveRows && '-interactive']"
            :tabindex="interactiveRows ? 0 : undefined"
            @click="emit('row-click', row)"
            @keydown="onRowKeydown($event, row)"
          >
            <td v-if="selectable" class="veo-table__td -check" @click.stop>
              <VeoCheckbox
                :model-value="isSelected(row)"
                :aria-label="`Selecionar linha`"
                @change="toggleRow(row)"
              />
            </td>
            <td
              v-for="col in columns"
              :key="col.key"
              class="veo-table__td"
              :class="col.align && `-align-${col.align}`"
            >
              <slot :name="`cell-${col.key}`" :row="row" :column="col" :value="getCellValue(row, col)">
                {{ getCellValue(row, col) }}
              </slot>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<style lang="scss">
.veo-table-wrapper {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
}

.veo-table {
  width: 100%;
  border-collapse: collapse;
  @include text-body-small;

  &__head {
    background-color: var(--veo-bg-surface-2);
    border-bottom: 1px solid var(--veo-border-default);
  }

  &__th {
    padding: var(--veo-space-3) var(--veo-space-4);
    text-align: left;
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-muted);
    white-space: nowrap;

    &.-sortable {
      cursor: pointer;
      user-select: none;

      &:hover { color: var(--veo-text-primary); }
    }

    &.-check       { width: 44px; }
    &.-align-center { text-align: center; }
    &.-align-right  { text-align: right; }
  }

  &__th-content {
    display: inline-flex;
    align-items: center;
    gap: var(--veo-space-1);
  }

  &__sort-icon {
    color: var(--veo-text-muted);
    flex-shrink: 0;
  }

  &__body {
    background-color: var(--veo-bg-surface);
  }

  &__row {
    border-bottom: 1px solid var(--veo-border-default);
    transition: background-color var(--veo-transition-fast);
    cursor: pointer;

    &:last-child { border-bottom: none; }

    &:hover {
      background-color: var(--veo-bg-surface-2);
    }

    &.-selected {
      background-color: var(--veo-brand-subtle);
    }

    &.-interactive {
      @include focus-visible-ring;
    }
  }

  &__td {
    padding: var(--veo-space-3) var(--veo-space-4);
    color: var(--veo-text-primary);
    vertical-align: middle;

    &.-check       { width: 44px; }
    &.-align-center { text-align: center; }
    &.-align-right  { text-align: right; }
  }

  &__empty {
    padding: 0;
    border: none;
  }
}
</style>
