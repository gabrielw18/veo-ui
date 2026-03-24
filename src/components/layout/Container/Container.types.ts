export type ContainerMaxWidth = 'full' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export type ContainerPadding = 'none' | 'sm' | 'md' | 'lg'

export interface ContainerProps {
  fluid?: boolean
  maxWidth?: ContainerMaxWidth
  padding?: ContainerPadding
}
