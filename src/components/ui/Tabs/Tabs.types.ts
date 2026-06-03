import type { Size } from '@/types'

export type TabsVariant = 'underline' | 'pills' | 'segmented'

export interface TabItem {
  id: string
  label: string
  badge?: string
  disabled?: boolean
}

export interface TabsProps {
  modelValue: string
  tabs: TabItem[]
  variant?: TabsVariant
  size?: Extract<Size, 'sm' | 'md'>
}

export interface TabsEmits {
  (e: 'update:modelValue', value: string): void
}
