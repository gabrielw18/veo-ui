export type RowAlign = 'start' | 'center' | 'end' | 'stretch'

export type RowGap = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'

export interface RowProps {
  align?: RowAlign
  gap?: RowGap
}
