export interface RadioOption {
  value: string | number
  label: string
  description?: string
  disabled?: boolean
}

export type RadioGroupOrientation = 'vertical' | 'horizontal'

export type RadioGroupState = 'default' | 'error' | 'success'

export interface RadioGroupProps {
  modelValue?: string | number
  options: RadioOption[]
  label?: string
  helperText?: string
  showHelperText?: boolean
  state?: RadioGroupState
  orientation?: RadioGroupOrientation
  disabled?: boolean
}

export interface RadioGroupEmits {
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}
