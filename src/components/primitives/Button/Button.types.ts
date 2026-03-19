/**
 * Button.types.ts
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'
export type ButtonSize    = 'xs' | 'sm' | 'md' | 'lg'

export interface ButtonProps {
  variant?:   ButtonVariant
  size?:      ButtonSize
  disabled?:  boolean
  loading?:   boolean
  iconLeft?:  string   // nome Solar (direto) ou semântico (ICON_MAP)
  iconRight?: string
  iconOnly?:  boolean  // botão quadrado só com ícone
  type?:      'button' | 'submit' | 'reset'
  as?:        'button' | 'a'
  href?:      string
  fullWidth?: boolean
}

export interface ButtonEmits {
  click: [event: MouseEvent]
}
