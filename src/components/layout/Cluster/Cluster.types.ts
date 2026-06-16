export type ClusterGap = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'

export type ClusterAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline'

export type ClusterJustify = 'start' | 'center' | 'end' | 'between'

export interface ClusterProps {
  /** Tag renderizada — preserva semântica (ex.: 'ul', 'nav'). */
  as?: string
  gap?: ClusterGap
  align?: ClusterAlign
  justify?: ClusterJustify
  /** Desliga o wrap (padrão é quebrar linha). */
  nowrap?: boolean
}
