export interface SelectOption {
  label: string
  value: unknown
  disabled?: boolean
}

export type SelectState = 'default' | 'error' | 'success'

export interface SelectProps {
  modelValue?: unknown
  options?: SelectOption[]
  label?: string
  placeholder?: string
  id?: string
  disabled?: boolean
  state?: SelectState
  helperText?: string
  showHelperText?: boolean
}

export interface SelectEmits {
  (e: 'update:modelValue', value: unknown): void
  (e: 'change', value: unknown): void
}
