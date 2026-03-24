export type ToggleState = 'default' | 'error' | 'success'

export interface ToggleProps {
  modelValue?: boolean
  label?: string
  id?: string
  disabled?: boolean
  helperText?: string
  showHelperText?: boolean
  state?: ToggleState
}

export interface ToggleEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}
