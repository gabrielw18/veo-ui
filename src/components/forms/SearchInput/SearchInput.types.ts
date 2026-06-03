import type { InputProps } from '../Input/Input.types'

export interface SearchInputProps extends Omit<InputProps, 'leadingIcon' | 'type'> {
  kbd?: string
}

export type SearchInputEmits = {
  (e: 'update:modelValue', value: string | number | null | undefined): void
}
