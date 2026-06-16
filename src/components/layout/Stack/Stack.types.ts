export type StackGap = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'

export type StackAlign = 'start' | 'center' | 'end' | 'stretch'

export interface StackProps {
  /** Tag renderizada — preserva semântica (ex.: 'ul', 'nav'). */
  as?: string
  gap?: StackGap
  align?: StackAlign
}
