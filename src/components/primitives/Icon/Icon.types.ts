export type IconVariant = 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'muted' | 'default'
export type IconWeight  = 'Linear' | 'Bold' | 'BoldDuotone' | 'Outline' | 'LineDuotone' | 'Broken'

export interface IconProps {
  variant?: IconVariant
  icon?:    string
  weight?:  IconWeight
  size?:    number
}
