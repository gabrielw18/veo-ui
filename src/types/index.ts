// =============================================================================
// TIPOS GLOBAIS — @veo/ui
// Tipos compartilhados entre componentes.
// Tipos específicos de componente ficam em Component.types.ts local.
// =============================================================================

export type Size = 'sm' | 'md' | 'lg'

export type Variant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning'

export type Target = '_blank' | '_self' | '_parent' | '_top'

export type Align = 'left' | 'center' | 'right'

export type Placement = 'top' | 'bottom' | 'left' | 'right'

export type FormFieldState = 'default' | 'error' | 'success'

/** Props comuns a componentes de formulário */
export interface FormFieldProps {
  label?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  helperText?: string
  showHelperText?: boolean
  state?: FormFieldState
}
