export interface SelectOption {
  label: string
  value: unknown
  disabled?: boolean
}

export type SelectState = 'default' | 'error' | 'success'
export type SelectSize = 'sm' | 'md'

export interface SelectProps {
  modelValue?: unknown
  options?: SelectOption[]
  label?: string
  placeholder?: string
  id?: string
  disabled?: boolean
  state?: SelectState
  /** `md` (padrão, 44px) · `sm` (32px, topbar/compacto) */
  size?: SelectSize
  helperText?: string
  showHelperText?: boolean
  /**
   * Teleporta a lista para `body` (padrão). Evita clip por overflow
   * e garante skin custom em qualquer container.
   */
  teleport?: boolean
}

export interface SelectEmits {
  (e: 'update:modelValue', value: unknown): void
  (e: 'change', value: unknown): void
}
