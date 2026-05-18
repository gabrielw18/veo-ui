import type { FactoryOpts } from 'imask'

export type InputState = 'default' | 'error' | 'success'

/** Which IMask value is exposed via `v-model` when `mask` is set. */
export type InputMaskModel = 'masked' | 'unmasked' | 'typed'

export interface InputProps {
  modelValue?: string | number | null
  label?: string
  placeholder?: string
  helperText?: string
  state?: InputState
  disabled?: boolean
  type?: string
  id?: string
  trailingIcon?: string
  showHelperText?: boolean
  /** IMask factory options (`mask`, `lazy`, `blocks`, …). When set, the field uses vue-imask. */
  mask?: FactoryOpts
  /** Controls what IMask exposes through `modelValue` when `mask` is set. Default `masked`. */
  maskModel?: InputMaskModel
}

export interface InputEmits {
  (e: 'update:modelValue', value: string | number): void
}
