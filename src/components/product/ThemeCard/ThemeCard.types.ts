export interface ThemeCardProps {
  id: string
  name: string
  description?: string
  primaryColor: string   // hex — for display only
  accentColor?: string   // hex — optional second color
  selected?: boolean
  locked?: boolean       // premium/unavailable theme
}

export interface ThemeCardEmits {
  (e: 'select', id: string): void
}
