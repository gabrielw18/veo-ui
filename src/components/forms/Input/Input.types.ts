export type InputState = 'default' | 'error' | 'success'

export interface InputProps {
  modelValue?: string | number | null
  label?: string
  placeholder?: string
  helperText?: string
  state?: InputState
  disabled?: boolean
  type?: string
  id?: string
  leadingIcon?: string
  trailingIcon?: string
  showHelperText?: boolean
  /**
   * Maska pattern string or array of patterns.
   * Tokens: `#` = digit · `@` = letter · `*` = alphanumeric.
   * Literals (dots, dashes, slashes…) are inserted automatically.
   *
   * Examples:
   * - CPF: `'###.###.###-##'`
   * - CNPJ: `'##.###.###/####-##'`
   * - Phone: `['(##) ####-####', '(##) #####-####']`
   * - CEP: `'#####-###'`
   */
  mask?: string | string[]
  /**
   * When `true` (requires `mask`), v-model stores the **unmasked** value
   * (only the characters matching the mask tokens, e.g. raw digits for `#`).
   * Default `false` → v-model stores the fully masked string.
   */
  unmasked?: boolean
  /**
   * ATM-style BRL currency input. Digits fill right-to-left automatically:
   * typing `9999` shows `99,99`.
   * v-model emits centavos as a **number** (e.g. `9999` = R$ 99,99).
   */
  currency?: boolean
}

export interface InputEmits {
  (e: 'update:modelValue', value: string | number): void
}
