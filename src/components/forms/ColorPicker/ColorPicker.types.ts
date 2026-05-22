import type { InputState } from '../Input/Input.types'

export type { InputState as ColorPickerState }

export interface ColorPickerProps {
  modelValue?: string
  label?: string
  helperText?: string
  state?: InputState
  disabled?: boolean
  id?: string
  presets?: string[]
  showHelperText?: boolean
}

export interface ColorPickerEmits {
  (e: 'update:modelValue', value: string): void
}
