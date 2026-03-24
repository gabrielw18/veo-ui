export type TextareaState = 'default' | 'error' | 'success'

export interface TextareaProps {
  modelValue?: string
  label?: string
  placeholder?: string
  id?: string
  disabled?: boolean
  readonly?: boolean
  rows?: number
  maxlength?: number
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
  state?: TextareaState
  helperText?: string
  showHelperText?: boolean
  showCount?: boolean
}

export interface TextareaEmits {
  (e: 'update:modelValue', value: string): void
}
