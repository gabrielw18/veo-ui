export type CheckboxState = 'default' | 'error' | 'success'

export interface CheckboxProps {
  modelValue?: boolean | unknown[]
  value?: unknown
  label?: string
  id?: string
  disabled?: boolean
  indeterminate?: boolean
  helperText?: string
  showHelperText?: boolean
  state?: CheckboxState
}

export interface CheckboxEmits {
  (e: 'update:modelValue', value: boolean | unknown[]): void
  (e: 'change', value: boolean | unknown[]): void
}
