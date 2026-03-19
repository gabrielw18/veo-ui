/**
 * Input.types.ts
 */
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps {
  modelValue?: string | number
  type?:        string
  placeholder?: string
  label?:       string
  hint?:        string
  error?:       string
  size?:        InputSize
  disabled?:    boolean
  readonly?:    boolean
  required?:    boolean
  iconLeft?:    string  // nome Solar
  iconRight?:   string
  /** Remove borda, usa bg-surface3 */
  filled?:      boolean
}

export interface InputEmits {
  'update:modelValue': [value: string]
  focus:  [event: FocusEvent]
  blur:   [event: FocusEvent]
  change: [event: Event]
}
