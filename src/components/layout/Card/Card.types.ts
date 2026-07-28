export type CardAccent = 'primary' | 'secondary' | 'tertiary' | 'quaternary'

export type CardVariant = 'default' | 'elevated' | 'glass' | 'outlined'

export interface CardProps {
  title?: string
  caption?: string
  loading?: boolean
  noPadding?: boolean
  transparent?: boolean
  flat?: boolean
  accent?: CardAccent
  variant?: CardVariant
  glowOnHover?: boolean
  /**
   * Card inteiro é um alvo de clique: cursor pointer e ativação por teclado
   * (Enter/Espaço). O handler continua sendo o `@click` de quem usa — a prop
   * só declara a affordance.
   */
  clickable?: boolean
}

export interface CardEmits {
  (e: 'click'): void
}
