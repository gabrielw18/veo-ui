import type { InputState } from '../Input/Input.types'

export type { InputState as DatePickerState }

export interface DatePickerProps {
  modelValue?: Date | Date[] | null
  label?: string
  placeholder?: string
  helperText?: string
  state?: InputState
  disabled?: boolean
  id?: string
  format?: string
  range?: boolean
  minDate?: Date
  maxDate?: Date
  showHelperText?: boolean
}

export interface DatePickerEmits {
  (e: 'update:modelValue', value: Date | Date[] | null): void
}
