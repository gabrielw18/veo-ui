export type GridGap = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'

export interface GridProps {
  /** Tag renderizada — preserva semântica (ex.: 'ul', 'dl'). */
  as?: string
  gap?: GridGap
  /** Colunas fixas: repeat(cols, minmax(0, 1fr)). Ignorado quando `min` é definido. */
  cols?: number
  /** Largura mínima de coluna para grade auto-ajustável (ex.: '240px', 'var(--x)'). */
  min?: string
  /** true → auto-fit (colunas esticam para preencher a linha); false → auto-fill. */
  fit?: boolean
}
