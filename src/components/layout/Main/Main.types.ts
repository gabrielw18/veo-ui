export type MainBackground = 'none' | 'base' | 'surface'

export interface MainProps {
  background?: MainBackground
  labelledBy?: string
  scrollable?: boolean
}
