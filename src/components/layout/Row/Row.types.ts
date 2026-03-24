export type RowAlign = 'start' | 'center' | 'end' | 'stretch'

export type RowGap = 'none' | 'xs' | 'sm' | 'md' | 'lg'

export interface RowProps {
  align?: RowAlign
  gap?: RowGap
}
