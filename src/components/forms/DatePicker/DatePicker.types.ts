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
  /** When `true`, shows time selection (date + time). Default is date-only. */
  enableTime?: boolean
  /** When `true`, shows only time selection (no calendar). */
  timeOnly?: boolean
  range?: boolean
  minDate?: Date
  maxDate?: Date
  showHelperText?: boolean
}

export interface DatePickerEmits {
  (e: 'update:modelValue', value: Date | Date[] | null): void
}
