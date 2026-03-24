export type InputState = 'default' | 'error' | 'success'

export interface InputProps {
  modelValue?: string
  label?: string
  placeholder?: string
  helperText?: string
  state?: InputState
  disabled?: boolean
  type?: string
  id?: string
  trailingIcon?: string
  showHelperText?: boolean
}

export interface InputEmits {
  (e: 'update:modelValue', value: string): void
}
